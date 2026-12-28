# Ahmed Khater — Portfolio

A responsive bilingual data science and software portfolio with six selected projects, real interface screenshots, reproducible evaluation notes, source links and a downloadable public-facing CV.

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
- `portfolio-source.zip`: complete portable source snapshot, including the original asset folder structure, regression tests and locally runnable compiled MediTrack Flutter demo. Extract it into its own folder and serve it with the same command. The maintained Dart source is available separately in [meditrack-flutter](https://github.com/Ahmed-Mohamed-610/meditrack-flutter).

## Contact

[Gmail](mailto:ahmedkhater610@gmail.com) · [WhatsApp](https://wa.me/201069056813) · [LinkedIn](https://www.linkedin.com/in/ahmed-mohamed-ahmed-khater/)

## Verify

```bash
node --check app.js
node --test portfolio-selection.test.cjs
```

The included demos are educational. No private datasets, account tokens, Firebase credentials or unpublished coursework are included. Individual case studies identify original project work, team attribution, portfolio revisions and test limitations. Third-party assets retain their included notices.

