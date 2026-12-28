# Ahmed Khater — Portfolio

A responsive bilingual intelligent systems, applied AI, data and software portfolio with eight selected projects, real interface screenshots, reproducible evaluation notes, source links and a downloadable public-facing CV.

[Portfolio website](https://ahmed-mohamed-610.github.io/portfolio/) · [GitHub profile](https://github.com/Ahmed-Mohamed-610) · [LinkedIn](https://www.linkedin.com/in/ahmed-mohamed-ahmed-khater/)

## Run locally

The repository's HTML, CSS and JavaScript are directly browsable and runnable. No build step or private credentials are needed.

```bash
git clone https://github.com/Ahmed-Mohamed-610/portfolio.git
cd portfolio
python -m http.server 8000
```

Open `http://localhost:8000/`. The linked MediTrack demo opens its public fictional-data deployment. The full portable ZIP also includes the compiled local demo.

## Structure

- `index.html` and `style.css`: responsive site design.
- `app.js`, `globe.js`, `land.js`: navigation, interactive globe and bilingual controls.
- `projects.js`, `release-data.js`: curated case studies and GitHub links.
- `assets/`: authentic screenshots, the original profile photo, fonts and library notices.
- `portfolio-selection.test.cjs`: regression checks for project selection and navigation.
- `portfolio-source.zip`: portable base snapshot containing the compiled MediTrack Flutter demo. GitHub Pages regenerates the current portfolio snapshot from checked-out source on every deployment. The fresh archive will be available at [portfolio-source.zip](https://ahmed-mohamed-610.github.io/portfolio/portfolio-source.zip) after deployment; extract it into its own folder and serve it with the same command. The maintained Dart source is available separately in [meditrack-flutter](https://github.com/Ahmed-Mohamed-610/meditrack-flutter).

## Contact

[Gmail](mailto:ahmedkhater610@gmail.com) · [WhatsApp](https://wa.me/201069056813) · [LinkedIn](https://www.linkedin.com/in/ahmed-mohamed-ahmed-khater/)

## Verify

```bash
node --check app.js
node --test portfolio-selection.test.cjs
```

The browser regression suite checks the actual English/Arabic visitor flows on desktop and mobile. To run it, install Playwright and Chromium locally (no runtime build is required for the website):

```bash
npm install --no-save playwright
npx playwright install chromium
node --test portfolio-browser.test.cjs
```

GitHub Pages regenerates the archive automatically before deployment. For a fresh local snapshot after modifying site files or project data, run `python scripts/sync_portfolio_zip.py`. The archive retains the compiled fictional-data MediTrack demo and copies the original canonical CV without editing it.

The included demos are educational. No private datasets, account tokens, Firebase credentials or unpublished coursework are included. Individual case studies identify original project work, team attribution, portfolio revisions and test limitations. Third-party assets retain their included notices.


The portfolio lists confirmed training and coursework in neutral terms; unsupported dates, job titles, numeric achievement claims and credential names are omitted until independently confirmed. This does not change the CV or the previous repository history.

Local review verification: desktop (1366 × 900) and mobile (390 × 844) Chromium visitor-flow tests passed in English and Arabic against the extracted deployable archive. This verifies the staging build locally; it is not evidence of a completed remote deployment. The browser suite supports an optional PORTFOLIO_ROOT environment variable for testing an extracted archive and PORTFOLIO_SCREENSHOTS_DIR for genuine verification screenshots.

All six existing case-study cards now use actual fresh local browser capture files. The previous screenshots and historical evaluation figures remain separately available; current synthetic demonstration labels are distinct from real-data results. UI images were losslessly optimized to WebP (pixel equality verified).

Fresh screenshots and verification counts document the local review build. Linked source repositories are independent from the local portfolio verification, and deployment state is checked separately. Historical evaluations and current synthetic demos are identified independently; no local test result is presented as proof of a new remote deployment.


## Source-only additional projects

Two distinct, publicly available source repositories are now included:
[AWS S3/Lambda face detection workflow](https://github.com/Ahmed-Mohamed-610/aws-lambda-face-detection)
and [FIFA player model evaluation](https://github.com/Ahmed-Mohamed-610/fifa-player-modeling).
The AWS card provides its actual six-test local log, not a fabricated UI screenshot;
no live AWS deployment or detection-accuracy claim is made. The FIFA card presents
a chart of tested aggregate game-metadata evaluation results, not actual scouting or
transfer valuation. The public FIFA source excludes the unverified-license raw data,
row-level predictions, and original coursework report. Reproduction requires an
authorized dataset. Neither project advertises a fake live demo. All eight cards link
to real distinct public source repositories.
