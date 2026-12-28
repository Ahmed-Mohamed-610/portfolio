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

Open `http://localhost:8000/`. The featured interactive demos are the updated fictional-data MediTrack Flutter edition and AI Puzzle Studio (local graph search/CSP). The DEPI documentation-only report explorer provides five original screenshot views and bilingual accessible transcriptions, without simulating a live Power BI report. The portable ZIP contains all three. QuizArena runs locally with the Flask/Socket.IO source linked from its card.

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

GitHub Pages regenerates the archive automatically before deployment. For a fresh local snapshot after modifying site files or project data, run `python scripts/sync_portfolio_zip.py`. The archive retains the compiled fictional-data MediTrack demo and copies the approved canonical CV byte-for-byte.

The included demos are educational. No private datasets, account tokens, Firebase credentials or unpublished coursework are included. Individual case studies identify original project work, team attribution, portfolio revisions and test limitations. Third-party assets retain their included notices.


The original portfolio experience and credential entries were restored at the owner’s request. Unsupported numeric achievement claims are not repeated. The approved current CV replaces the preceding PDF at the same canonical path; previous repository history remains intact.

Local review verification: desktop (1366 × 900) and mobile (390 × 844) Chromium visitor-flow tests passed in English and Arabic against the extracted deployable archive. This verifies the staging build locally; it is not evidence of a completed remote deployment. The browser suite supports an optional PORTFOLIO_ROOT environment variable for testing an extracted archive and PORTFOLIO_SCREENSHOTS_DIR for genuine verification screenshots.

The application case-study cards use genuine browser captures. The previous screenshots and historical evaluation figures remain separately available; current synthetic demonstration labels are distinct from real-data results. UI images were losslessly optimized to WebP (pixel equality verified).

Fresh screenshots and verification counts document the local review build. Linked source repositories are independent from the local portfolio verification, and deployment state is checked separately. Historical evaluations and current synthetic demos are identified independently; no local test result is presented as proof of a new remote deployment.


## Featured project selection

Eight distinct featured projects: QuizArena, AI Puzzle Studio, CinemaScope, DocumentLens, MediTrack, Ghar, FIFA Player Modeling and the original DEPI emergency-department dashboard. QuizArena and Puzzle Studio replace the Mail Lab and Student Performance Studio *gallery cards*; those existing repositories remain intact. Additional source links lead to MLflow Model Selection, Explainable AI with SHAP, and Smart Habit Tracker. The portfolio is not a runtime host for the Socket.IO multiplayer backend.

## Additional case studies

FIFA player modeling has its own public source repository and the aggregate
game-metadata evaluation chart. Raw data with unverified redistribution rights
is excluded; this is not scouting or actual player valuation.

Emergency Department Optimization in Egypt is the original DEPI team Power BI
dashboard project. The [team post](https://lnkd.in/p/e2RbPT2v) verifies attribution
and report workflow. The gallery links to the team's source post and dashboard
report, not a clinical diagnostic application. No personal patient data is
included and no patient-outcome or clinical accuracy claim is made.

Project portfolio links represent distinct work. AWS face detection is removed
from the featured gallery as requested; the original project repository and
history are not deleted. The original experience and credential entries have
been restored as supplied, without adding unsupported numeric achievements.

The five DEPI dashboard screenshots are the published team report images, preserved byte-for-byte from the original public images. They depict a constructed dataset, not real patient records or verified operational outcomes. All seven experience and seven credential entries match the owner’s LinkedIn profile, including the Huawei course completion (not professional HCIA certification). Additional coursework is listed separately.

The original Power BI share link was unavailable at verification; the live dashboard button is replaced with a local, working gallery of all five published team screenshots.

The public DEPI dashboard case study (documentation only) is also available at https://github.com/Ahmed-Mohamed-610/Smart-Triage-Egypt/tree/main/docs/depi-dashboard.

## Second engineering verification pass

The eight featured projects were reviewed again; their case-study panels link the corresponding GitHub Actions records. The Flutter demo is rebuilt and the Puzzle Studio demo updated. The DEPI report explorer is a static, accessible reproduction guide based on published screenshots, not a clinical workflow or a newly calculated dashboard. The five original screenshots are preserved. The current CV keeps its two-page layout, five experience entries, five projects, three courses and five skill groups, with QuizArena and MLflow replacing two older CV highlights. Other projects remain available.
