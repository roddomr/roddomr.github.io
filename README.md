# Rodolfo Morelos — Portfolio

Static personal portfolio for **Rodolfo Morelos** showcasing browser extensions and small web tools, hosted on GitHub Pages at <https://roddomr.github.io>.

Built with pure vanilla HTML, CSS, and JavaScript — no frameworks, bundlers, build steps, analytics, trackers, cookies, or third-party CDNs. Includes an English/Spanish (EN/ES) language toggle persisted in `localStorage`.

## Pages

- `/` (`index.html`) — Home page with intro, featured project card (Quick Currency Converter), and links
- `/privacy/quick-currency-converter/` (`privacy/quick-currency-converter/index.html`) — Quick Currency Converter privacy policy (EN/ES)
- `/support/` (`support/index.html`) — Support links and bug-report guidance (EN/ES)

## Shared Assets

- `assets/styles.css` — Shared stylesheet
- `assets/i18n.js` — EN/ES dictionaries and language toggle logic
- `assets/qcc-icon.png` — Quick Currency Converter icon
- `assets/favicon.png` — Site favicon
- `.nojekyll` — Disables Jekyll processing on GitHub Pages

## Preview Locally

Serve the repository root with any static HTTP server so root-relative paths (`/assets/...`, `/support/`, etc.) resolve properly:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

## Adding a Project Later

1. Add the project icon under `assets/`.
2. Duplicate the `<article class="card">` block in `index.html` with your new project's title, status/store link, description, and links, giving each translatable element a unique `data-i18n` key (and `data-i18n-alt` for the icon).
3. Add matching `en` and `es` strings for every new key in `assets/i18n.js`.
4. If the project needs its own privacy policy, add `privacy/<project-slug>/index.html` and link to it from the card.
5. Once Quick Currency Converter is live on the Chrome Web Store, replace `<span class="status" data-i18n="qccStatus">...</span>` in `index.html` with a store link (`target="_blank" rel="noopener noreferrer"`).
