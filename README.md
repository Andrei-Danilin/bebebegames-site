# bebebegames.com

The studio site of BeBeBe Games: one static page per language (en at `/`, es, pt, ru) with the games, a note for grown-ups and the contact address. No framework, no dependencies, no cookies, no analytics, no external hosts.

- Texts: `src/texts.js` (all four languages). Page markup: `src/build.js`. Styles and images: `static/`.
- Build: `node src/build.js` → `public/` (gitignored). Look at it locally: `npx serve public` or any static server.
- Deploy: push to `main` (`.github/workflows/deploy.yml`), or by hand `npx wrangler deploy` after the build.
- A new game: one more `<article class="card c-<name>">` in `src/build.js` with its own `--accent` / `--wash` in `static/styles.css`, and its texts in `src/texts.js`.

Each game keeps its own privacy policy next to the game (BeBeBe Atrapar: `https://atrapar.bebebegames.com/privacy`, SPEC-056).

© BeBeBe Games. All rights reserved (`LICENSE`).
