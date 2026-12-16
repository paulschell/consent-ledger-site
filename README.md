# Consent Ledger: website

Source of <https://paulschell.github.io/consent-ledger-site/>, the website of the browser extension Consent Ledger ([Firefox Add-ons](https://addons.mozilla.org/firefox/addon/consent-ledger/)). Report problems with the extension or the website in the [issues](https://github.com/paulschell/consent-ledger-site/issues).

- `build.mjs`: page templates in English and German. `node build.mjs` writes the site to `docs/`, which GitHub Pages serves from `main`. No dependencies; commit `docs/` together with the source.
- `src/privacy.mjs`: privacy policy of the extension in both languages. Keep it in step with `PRIVACY.md` of the extension.
- `static/`: styles, demo (`demo.js`, `demo.css`), icon, fonts and images, copied as they are.

Rules: no requests to other servers, no cookies, no storage. UI texts say “reset locally”, never “withdrawn”.

Fonts: Besley and Libre Franklin, SIL Open Font License 1.1 (`static/fonts/*-OFL.txt`).
