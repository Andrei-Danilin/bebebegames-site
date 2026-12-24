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
  email: "support@bebebegames.com",
  // the Android closed test of BeBeBe Atrapar (Google Play): the testers' group, the opt-in page, the store page
  androidGroup: "https://groups.google.com/g/bebebe-atrapar-testers",
  androidOptIn: "https://play.google.com/apps/testing/com.bebebegames.atrapar",
  androidStore: "https://play.google.com/store/apps/details?id=com.bebebegames.atrapar"
};
const ANDROID = "android/";
const LANGS = Object.keys(TEXTS);
const YEAR = new Date().getUTCFullYear();

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const prefix = lang => (lang === "en" ? "/" : `/${lang}/`);

// page = "" for the home page of a language, ANDROID for its Android test page; title overrides the site's title
function head(t, lang, page = "", title = t.title) {
  const alternates = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${prefix(l)}${page}">`).join("\n  ");
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(t.description)}">
  <meta name="color-scheme" content="light dark">
  <link rel="canonical" href="${SITE}${prefix(lang)}${page}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${SITE}/${page}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
</head>`;
}

function header(t, lang, page = "") {
  const langs = LANGS.map(l => (l === lang
    ? `<span aria-current="true">${l.toUpperCase()}</span>`
    : `<a href="${prefix(l)}${page}" hreflang="${l}" lang="${l}" title="${esc(TEXTS[l].langName)}">${l.toUpperCase()}</a>`)).join("");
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
  return `${head(t, lang)}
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
              <a class="btn alt" href="${prefix(lang)}${ANDROID}">${esc(t.atraparStore)}</a>
            </p>
          </div>
        </article>
        <article class="card c-roomies">
          <div class="art"><img class="logo" src="/roomies.webp" width="640" height="278" alt=""></div>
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

// the Android test page of a language: what the test is, three steps with their links, what to do, where to write
function androidPage(lang) {
  const t = TEXTS[lang];
  const step = (text, href, label, note = "") => `<li>${esc(text)}<br><a class="go" href="${href}">${esc(label)} →</a>${note && `<p class="note">${esc(note)}</p>`}</li>`;
  return `${head(t, lang, ANDROID, `${t.andTitle} — BeBeBe Atrapar`)}
<body>
  ${header(t, lang, ANDROID)}
  <main class="wrap page c-atrapar">
    <section class="hero">
      <p class="kicker">BeBeBe Atrapar · Android</p>
      <h1>${esc(t.andTitle)}</h1>
      <p class="lead">${esc(t.andLead)}</p>
    </section>
    <section>
      <h2>${esc(t.andHow)}</h2>
      <ol class="steps">
        ${step(t.andStep1, LINKS.androidGroup, t.andLink1, t.andWait)}
        ${step(t.andStep2, LINKS.androidOptIn, t.andLink2)}
        ${step(t.andStep3, LINKS.androidStore, t.andLink3)}
      </ol>
    </section>
    <section>
      <h2>${esc(t.andWhat)}</h2>
      <ul class="todo">${t.andTodo.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    </section>
    <section>
      <h2>${esc(t.andTell)}</h2>
      <p>${esc(t.andTellText)}<br><a class="mail" href="mailto:${LINKS.email}">${LINKS.email}</a></p>
      <p><a class="btn" href="${prefix(lang)}">${esc(t.andBack)}</a></p>
    </section>
  </main>
  ${footer(t)}
</body>
</html>
`;
}

function notFound() {
  const t = TEXTS.en;
  return `${head(t, "en")}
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
    fs.mkdirSync(path.join(dir, ANDROID), { recursive: true });
    fs.writeFileSync(path.join(dir, ANDROID, "index.html"), androidPage(lang));
  }
  fs.writeFileSync(path.join(OUT, "404.html"), notFound());
  fs.cpSync(path.join(ROOT, "static"), OUT, { recursive: true });
  console.log(`site: ${LANGS.join(", ")} (home + android) + 404 → public/`);
}

build();
