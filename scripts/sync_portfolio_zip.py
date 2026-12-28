"""Create matching, portable and deployable portfolio-source.zip.

The exact compiled MediTrack application is preserved from the current approved
archive; all other public files and both updated tests are copied from source.
"""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZipInfo
import os

root = Path(__file__).resolve().parents[1]
archive = root / "portfolio-source.zip"
temp = archive.with_suffix(".zip.tmp")
files = {name: root / name for name in (
    ".nojekyll", ".gitignore", "index.html", "styles.css", "signature.css", "final.css", "verified.css",
    "app.js", "content.js", "projects.js", "release-data.js", "signature.js", "sculpture.js",
    "kinetic.js", "field.js", "globe.js", "land.js", "neighbors.js", "clusters.js", "verified.js",
    "mark.svg", "README.md", "Ahmed_Khater_CV.pdf",
)}
files.update({"tests/" + name: root / name for name in (
    "portfolio-selection.test.cjs", "portfolio-browser.test.cjs",
)})
for subdirectory in ("assets", "demos/ai-puzzle-studio", "demos/depi-report"):
    for file in (root / subdirectory).rglob("*"):
        if file.is_file():
            files[file.relative_to(root).as_posix()] = file

def add(output, filename, data):
    info = ZipInfo(filename, (2026,12,28,0,0,0))
    info.compress_type = ZIP_DEFLATED
    info.external_attr = 0o644 << 16
    output.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=6)

with ZipFile(archive) as original:
    meditrack = {name: original.read(name) for name in original.namelist()
                 if name.startswith("demos/meditrack/") and not name.endswith("/")}
    assert meditrack and "demos/meditrack/index.html" in meditrack
    with ZipFile(temp, "w", compression=ZIP_DEFLATED, compresslevel=6) as output:
        for name in sorted(set(files) | set(meditrack)):
            add(output,name,files[name].read_bytes() if name in files else meditrack[name])
with ZipFile(temp) as result:
    assert result.testzip() is None, "archive integrity check failed"
    assert set(result.namelist()) == set(files)|set(meditrack)
    for name, file in files.items():
        assert result.read(name) == file.read_bytes(), name
    for name, data in meditrack.items():
        assert result.read(name) == data, name
    assert "demos/ai-puzzle-studio/index.html" in result.namelist()
    assert "demos/depi-report/index.html" in result.namelist()
os.replace(temp, archive)
print("Portable archive matches approved site, tests, CV, and all three demos.")
