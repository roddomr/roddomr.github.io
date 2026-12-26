# Rodolfo Morelos — Portfolio

Static personal portfolio for **Rodolfo Morelos** hosted on GitHub Pages at <https://roddomr.github.io>.

Built with pure vanilla HTML, CSS, and JavaScript in a light Japanese manga-editorial minimalist design — warm paper, crisp ink panel borders, subtle decorative screentone strips, a red hanko seal accent, and discreet vertical Japanese chapter labels. Zero frameworks, bundlers, build steps, analytics, trackers, cookies, or third-party CDNs. Includes an English/Spanish (EN/ES) language toggle persisted in `localStorage` and a static interactive preview for Quick Currency Converter.

## Pages

- `/` (`index.html`) — Cover panel ("Volume 01") and four chapters:
  - **Ch. 01 — Quick Currency Converter**: Chrome extension spotlight with framed screenshot and interactive static-rate demo
  - **Ch. 02 — Autonomous Minecraft Cloud Engine (AMCE)**: Cloud architecture and automation case study
  - **Ch. 03 — Up Next**: Upcoming projects (`Personal Finance Dashboard`, `WhatsApp Seller Catalog`) and idea submission link
  - **Ch. 04 — Character Profile — Experience & Stack**: Experience timeline, education, technical stack, off-the-clock interests, and links
- `/privacy/quick-currency-converter/` (`privacy/quick-currency-converter/index.html`) — Quick Currency Converter privacy policy (EN/ES)
- `/support/` (`support/index.html`) — Support links and bug-report guidance (EN/ES)

## Shared Assets

- `assets/styles.css` — Shared light manga-editorial stylesheet
- `assets/i18n.js` — EN/ES dictionaries and language toggle logic
- `assets/demo.js` — Interactive static-rate mini-demo for Quick Currency Converter (no network calls)
- `assets/qcc-icon.png` — Quick Currency Converter icon
- `assets/qcc-screenshot.png` — Quick Currency Converter Chrome Web Store screenshot (1280×800)
- `assets/favicon.png` — Site favicon
- `.nojekyll` — Disables Jekyll processing on GitHub Pages

## Preview Locally

Serve the repository root with any static HTTP server so root-relative paths (`/assets/...`, `/support/`, etc.) resolve properly:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

## Adding a Project Later

1. Add any project icon or screenshot under `assets/`.
2. Add a new chapter section or panel in `index.html`, giving each translatable element a unique `data-i18n` key (and `data-i18n-alt` for images).
3. Add matching `en` and `es` strings for every new key in `assets/i18n.js`.
4. If the project needs its own privacy policy, add `privacy/<project-slug>/index.html` and link to it from the project panel.
5. Once Quick Currency Converter is live on the Chrome Web Store, replace `<span class="status" data-i18n="qccStatus">...</span>` in `index.html` with a store link (`target="_blank" rel="noopener noreferrer"`).
