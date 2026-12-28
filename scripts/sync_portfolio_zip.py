"""Refresh the portable/deployable archive from tracked site source.

The current compiled MediTrack demo is retained from the committed archive,
while the current puzzle demo, report explorer and CV are copied from source. No network or build needed.
The compiled dart2js CanvasKit build needs regular and Chromium CanvasKit;
unused alternate WASM renderers and debugging symbols are omitted.
"""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import os

root = Path(__file__).resolve().parents[1]
archive = root / "portfolio-source.zip"
temp = archive.with_suffix(".zip.tmp")
files = {name: root / name for name in (
    ".nojekyll", "index.html", "style.css", "app.js", "globe.js", "land.js",
    "projects.js", "release-data.js", "mark.svg", "README.md", "Ahmed_Khater_CV.pdf"
)}
files.update({"tests/"+name: root / name for name in (
    "portfolio-selection.test.cjs", "portfolio-browser.test.cjs",
)})
for f in (root / "assets").rglob("*"):
    if f.is_file():
        files[f.relative_to(root).as_posix()] = f
for subdir in ("ai-puzzle-studio", "depi-report"):
    for f in (root / "demos" / subdir).rglob("*"):
        if f.is_file():
            files[f.relative_to(root).as_posix()] = f

def obsolete(name):
    if name == "assets/aws-local-tests.txt" or name.startswith("assets/projects/"):
        return True
    if name.startswith("demos/meditrack/canvaskit/"):
        tail = name.removeprefix("demos/meditrack/canvaskit/")
        return tail.endswith(".symbols") or tail.startswith(("skwasm", "wimp", "webparagraph/"))
    return False

with ZipFile(archive) as original, ZipFile(temp,"w",compression=ZIP_DEFLATED,compresslevel=6) as output:
    for info in original.infolist():
        if info.filename not in files and not obsolete(info.filename):
            output.writestr(info,original.read(info))
    for name, file in sorted(files.items()):
        output.write(file,name)
with ZipFile(temp) as result:
    assert result.testzip() is None, "archive integrity check failed"
    assert result.read("Ahmed_Khater_CV.pdf") == files["Ahmed_Khater_CV.pdf"].read_bytes()
    assert result.read("assets/profile.jpg") == files["assets/profile.jpg"].read_bytes()
    assert "demos/meditrack/index.html" in result.namelist()
    assert "demos/ai-puzzle-studio/index.html" in result.namelist()
    assert "demos/depi-report/index.html" in result.namelist()
os.replace(temp,archive)
print("Portable archive refreshed; compiled MediTrack, Puzzle Studio and DEPI report retained.")
