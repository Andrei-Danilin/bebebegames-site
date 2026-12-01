// Builds the static site into public/: node src/build.js
// One page per language (en at /, es /es/, pt /pt/, ru /ru/), a 404 page, and the files of static/ copied as they are.
// No dependencies, no external hosts: the page loads only its own files.
const fs = require("fs");
const path = require("path");
const TEXTS = require("./texts.js");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "public");
const SITE = "https://bebebegames.com";
const LINKS = {
  atrapar: "https://atrapar.bebebegames.com/",
  roomies: "https://chaoshappens.com/",
  email: "support@bebebegames.com"
};
const LANGS = Object.keys(TEXTS);
const YEAR = new Date().getUTCFullYear();

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const prefix = lang => (lang === "en" ? "/" : `/${lang}/`);

function head(t, lang, canonicalPath) {
  const alternates = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${prefix(l)}">`).join("\n  ");
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.title)}</title>
  <meta name="description" content="${esc(t.description)}">
  <meta name="color-scheme" content="light dark">
  <link rel="canonical" href="${SITE}${canonicalPath}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${SITE}/">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
</head>`;
}

function header(t, lang) {
  const langs = LANGS.map(l => (l === lang
    ? `<span aria-current="true">${l.toUpperCase()}</span>`
    : `<a href="${prefix(l)}" hreflang="${l}" lang="${l}" title="${esc(TEXTS[l].langName)}">${l.toUpperCase()}</a>`)).join("");
  return `<header class="top wrap">
    <a class="brand" href="${prefix(lang)}" aria-label="BeBeBe Games">
      <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="word">BeBeBe <b>Games</b></span>
    </a>
    <nav class="langs" aria-label="Language">${langs}</nav>
  </header>`;
}

const footer = t => `<footer class="foot wrap">
    <p>© ${YEAR} BeBeBe Games. ${esc(t.rights)}</p>
  </footer>`;

function page(lang) {
  const t = TEXTS[lang];
  return `${head(t, lang, prefix(lang))}
<body>
  ${header(t, lang)}
  <main>
    <section class="hero wrap">
      <p class="kicker">${esc(t.tagline)}</p>
      <h1>${esc(t.heroTitle)}</h1>
      <p class="lead">${esc(t.heroText)}</p>
    </section>

    <section class="wrap" aria-labelledby="games">
      <h2 id="games">${esc(t.gamesTitle)}</h2>
      <div class="games">
        <article class="card c-atrapar">
          <div class="art"><img src="/atrapar.png" width="160" height="160" alt=""></div>
          <div class="body">
            <p class="kind">${esc(t.atraparKind)}</p>
            <h3>BeBeBe Atrapar</h3>
            <p>${esc(t.atraparText)}</p>
            <p class="actions">
              <a class="btn" href="${LINKS.atrapar}">${esc(t.atraparPlay)}</a>
              <span class="soon">${esc(t.atraparStore)}</span>
            </p>
          </div>
        </article>
        <article class="card c-roomies">
          <div class="art" aria-hidden="true">
            <div class="flat"><i></i><i></i><i></i><i></i></div>
          </div>
          <div class="body">
            <p class="kind">${esc(t.roomiesKind)}</p>
            <h3>Roomies: Chaos Happens</h3>
            <p>${esc(t.roomiesText)}</p>
            <p class="actions">
              <a class="btn" href="${LINKS.roomies}">${esc(t.roomiesMore)}</a>
              <span class="soon">${esc(t.roomiesSoon)}</span>
            </p>
          </div>
        </article>
      </div>
    </section>

    <section class="wrap two">
      <div>
        <h2>${esc(t.parentsTitle)}</h2>
        <p>${esc(t.parentsText)}</p>
      </div>
      <div>
        <h2>${esc(t.contactTitle)}</h2>
        <p>${esc(t.contactText)}<br><a class="mail" href="mailto:${LINKS.email}">${LINKS.email}</a></p>
      </div>
    </section>
  </main>
  ${footer(t)}
</body>
</html>
`;
}

function notFound() {
  const t = TEXTS.en;
  return `${head(t, "en", "/")}
<body>
  ${header(t, "en")}
  <main class="wrap hero">
    <h1>${esc(t.notFoundTitle)}</h1>
    <p class="lead">${esc(t.notFoundText)}</p>
    <p><a class="btn" href="/">${esc(t.home)}</a></p>
  </main>
  ${footer(t)}
</body>
</html>
`;
}

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  for (const lang of LANGS) {
    const dir = lang === "en" ? OUT : path.join(OUT, lang);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), page(lang));
  }
  fs.writeFileSync(path.join(OUT, "404.html"), notFound());
  fs.cpSync(path.join(ROOT, "static"), OUT, { recursive: true });
  console.log(`site: ${LANGS.join(", ")} + 404 → public/`);
}

build();
