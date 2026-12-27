# Rodolfo Morelos — Portfolio

Static personal portfolio for **Rodolfo Morelos** hosted on GitHub Pages at <https://roddomr.github.io>.

Built with pure vanilla HTML, CSS, and JavaScript in a **Manga puro (tankōbon)** printed-comic design — white printed-manga pages, bold 3px black ink panels, decorative screentone accents, a red obi band on the Volume 01 cover, black chapter banners with Japanese prefixes, and vertical Japanese gutter labels. Zero frameworks, bundlers, build steps, analytics, trackers, cookies, or third-party CDNs. Includes an English/Spanish (EN/ES) language toggle persisted in `localStorage` and a static interactive preview for Quick Currency Converter.

## Pages

- `/` (`index.html`) — Volume 01 cover panel (with red obi band) and three chapters:
  - **Ch. 01 — Quick Currency Converter**: Chrome extension spotlight with framed screenshot and interactive static-rate demo
  - **Ch. 02 — Up Next**: Upcoming projects (`Personal Finance Dashboard`, `WhatsApp Seller Catalog`) and idea submission link
  - **Ch. 03 — Character Profile — Experience & Stack**: Experience timeline, education, technical stack table, off-the-clock interests, and links
- `/privacy/quick-currency-converter/` (`privacy/quick-currency-converter/index.html`) — Quick Currency Converter privacy policy (EN/ES)
- `/support/` (`support/index.html`) — Support links and bug-report guidance (EN/ES)

## Shared Assets

- `assets/styles.css` — Shared Manga puro stylesheet
- `assets/i18n.js` — EN/ES dictionaries and language toggle logic
- `assets/demo.js` — Interactive static-rate mini-demo for Quick Currency Converter (no network calls)
- `assets/motion.js` — Optional subtle manga panel reveal on scroll (progressive enhancement; disabled for reduced motion and without JS)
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
