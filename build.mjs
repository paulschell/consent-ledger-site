// Builds the site into docs/ (served by GitHub Pages). No dependencies: node build.mjs
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { privacy } from './src/privacy.mjs';

const BASE = 'https://paulschell.github.io/consent-ledger-site/';
const AMO = 'https://addons.mozilla.org/firefox/addon/consent-ledger/';
const ISSUES = 'https://github.com/paulschell/consent-ledger-site/issues';
const CSP =
  "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'";

/** Page frame. `path` is the page's path without the language part, e.g. '' or 'privacy/'. */
function frame({ lang, path, title, description, body, head = '' }) {
  const root = '../'.repeat((lang === 'de' ? 1 : 0) + (path ? 1 : 0)) || './';
  const url = (l) => `${BASE}${l === 'de' ? 'de/' : ''}${path}`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="no-referrer">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url(lang)}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="alternate" hreflang="de" href="${url('de')}">
<link rel="alternate" hreflang="x-default" href="${url('en')}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url(lang)}">
<meta property="og:image" content="${BASE}og-${lang}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}style.css">
${head.replaceAll('%root%', root)}</head>
<body>
${body.replaceAll('%root%', root)}
</body>
</html>
`;
}

const other = (lang, path) =>
  lang === 'de'
    ? `<a class="lang" hreflang="en" lang="en" href="%root%${path}">English</a>`
    : `<a class="lang" hreflang="de" lang="de" href="%root%de/${path}">Deutsch</a>`;

const footer = (t, home) => `<footer class="foot"><span>Consent Ledger</span>
<a href="${home}privacy/">${t('Privacy', 'Datenschutz')}</a>
<a href="${ISSUES}">${t('Report a problem', 'Problem melden')}</a>
<a href="mailto:kontakt@paulschell.com">${t('Contact', 'Kontakt')}</a></footer>`;

function home(lang) {
  const t = (en, de) => (lang === 'de' ? de : en);
  const row = ([day, site, cls, choice]) =>
    `<tr><td>${day}</td><td class="${cls === 'gone' ? 'gone' : ''}">${site}</td><td class="${cls === 'gone' ? 'part' : cls}">${choice}</td></tr>`;
  const all = t('✓ Allowed', '✓ Erlaubt');
  const none = t('✗ Rejected', '✗ Abgelehnt');
  const part = t('Partial', 'Teilweise');
  const leaf = (rows) =>
    `<div class="leaf"><table><thead><tr><th>${t('Date', 'Datum')}</th><th>${t('Site', 'Seite')}</th><th>${t('Choice', 'Wahl')}</th></tr></thead><tbody>${rows.map(row).join('')}</tbody></table></div>`;
  const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  const here = '%root%' + (lang === 'de' ? 'de/' : '');

  const body = `<a class="skip" href="#main">${t('Skip to content', 'Zum Inhalt')}</a>
<header class="hero">
<nav class="top" aria-label="${t('Main', 'Hauptnavigation')}">
<a class="brand" href="${here}"><img src="%root%icon.svg" alt="" width="36" height="36">Consent Ledger</a>
<a href="#demo">${t('Try it', 'Ausprobieren')}</a>
<a href="#trust">${t('Can I trust it?', 'Kann ich ihr trauen?')}</a>
<a href="${here}privacy/">${t('Privacy', 'Datenschutz')}</a>
${other(lang, '')}
</nav>
<div class="intro">
<h1>${t('Which cookies did you agree to?', 'Welchen Cookies hast du zugestimmt?')}</h1>
<div>
<p>${t(
    'Your browser remembers the pages you visit, but not the consents you give. Consent Ledger is a browser extension that keeps that list: see it, search it, reset it. Everything stays on your device.',
    'Dein Browser merkt sich, welche Seiten du besuchst, aber nicht, wozu du Ja sagst. Consent Ledger ist eine Browser-Erweiterung, die diese Liste führt: ansehen, durchsuchen, zurücksetzen. Alles bleibt auf deinem Gerät.',
  )}</p>
<div class="buttons"><a class="cta" href="${AMO}">${t('Add to Firefox', 'Zu Firefox hinzufügen')}</a><span class="soon">${t('Free. Chrome version in preparation.', 'Kostenlos. Version für Chrome in Vorbereitung.')}</span></div>
</div>
</div>
<div class="book" role="img" aria-label="${t('An open ledger that lists sites with the date and the cookie choice, with a bitten cookie on top', 'Ein aufgeschlagenes Kassenbuch, das Seiten mit Datum und Cookie-Wahl auflistet, darauf ein angebissener Keks')}">
${leaf([
    ['3.11.', 'rezepte.example', 'part', part],
    ['5.11.', 'schuhladen.example', 'yes', all],
    ['5.11.', 'wetter.example', 'no', none],
    ['9.11.', 'tageblatt.example', 'yes', all],
    ['14.11.', 'musik.example', 'no', none],
  ].map(([d, ...r]) => [t(d.replace('.11.', ' Nov'), d), ...r]))}
${leaf([
    ['17.11.', 'gartenblatt.example', 'no', none],
    ['21.11.', 'reisen.example', 'gone', t('Reset', 'Zurückgesetzt')],
    ['22.11.', 'reisen.example', 'no', none],
    ['', '', '', ''],
    ['', '', '', ''],
  ].map(([d, ...r]) => [t(d.replace('.11.', ' Nov'), d), ...r]))}
<svg class="cookie" viewBox="26 38 100 80" aria-hidden="true"><path d="M60 46A28 28 0 1 0 92 70 8 8 0 0 1 84 60 8 8 0 0 1 76 50 8 8 0 0 1 72 44 28 28 0 0 0 60 46Z" fill="#e8853d" stroke="#1b2a4a" stroke-width="3" stroke-linejoin="round"/><path d="M37 80a26 26 0 0 0 48 8 30 30 0 0 1-48-8Z" fill="#c9672a"/><g fill="#1b2a4a"><circle cx="54" cy="62" r="4.5"/><circle cx="70" cy="70" r="4"/><circle cx="52" cy="82" r="4"/><circle cx="66" cy="88" r="3.5"/></g><path d="M78 96 90 108 118 76" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 96 90 108 118 76" fill="none" stroke="#10a06a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>
</div>
</header>

<main id="main">
<section class="band" id="demo">
<div class="demo-head"><h2>${t('Try it on a made-up site', 'Probier es auf einer erfundenen Seite aus')}</h2>
<p>${t('The window below is a small copy of the extension. Answer the banner and follow your choice into the list and back.', 'Das Fenster unten ist ein kleiner Nachbau der Erweiterung. Antworte auf das Banner und verfolge deine Wahl in die Liste und zurück.')}</p></div>
<ol class="steps">
<li>${t('Answer the cookie banner.', 'Antworte auf das Cookie-Banner.')}</li>
<li>${t('Click the ledger icon at the top right.', 'Klicke oben rechts auf das Buch-Symbol.')}</li>
<li>${t('Choose “Show all consents”.', 'Wähle „Alle Einwilligungen anzeigen“.')}</li>
<li>${t('Reset gartenblatt.example.', 'Setze gartenblatt.example zurück.')}</li>
<li>${t('Go back to the first tab: the banner asks again.', 'Geh zurück zum ersten Tab: Das Banner fragt wieder.')}</li>
</ol>
<div class="win" id="win" data-icon="%root%icon.svg"><noscript><img src="%root%consents.png" alt="${t('The Consents page of the extension: consents grouped by day, with filters', 'Die Seite „Einwilligungen“ der Erweiterung (englische Oberfläche): nach Tagen gruppiert, mit Filtern')}"></noscript></div>
<div class="note"><p>${t('All sites and entries in the demo are made up. Nothing is stored or sent. Tip: choose “Always reject” in the list, reset the site and visit it again.', 'Alle Seiten und Einträge der Demo sind erfunden. Nichts wird gespeichert oder gesendet. Tipp: Wähle in der Liste „Immer ablehnen“, setze die Seite zurück und besuche sie noch einmal.')}</p><button type="button" id="restart" class="linkbtn">${t('Start again', 'Von vorn beginnen')}</button></div>
<p id="live" class="sr" role="status"></p>
</section>

<section class="band reset-band">
<h2>${t('Reset as much as you want', 'Setze so viel zurück, wie du willst')}</h2>
<p class="lead">${t('A reset deletes data in your browser only. The site is not informed. Its banner asks again on your next visit, and you can choose differently.', 'Zurücksetzen löscht nur Daten in deinem Browser. Die Seite erfährt davon nichts. Ihr Banner fragt beim nächsten Besuch erneut, und du kannst neu wählen.')}</p>
<div class="rows">
<div><h3>${t('Only the consent', 'Nur die Einwilligung')}</h3><p>${t('Deletes what the consent platform stored.', 'Löscht, was die Consent-Plattform gespeichert hat.')}</p><p class="out ok">${t('You stay logged in', 'Du bleibst angemeldet')}</p></div>
<div><h3>${t('Chosen cookies', 'Ausgewählte Cookies')}</h3><p>${t('Lists all cookies of the site with a guessed category. You tick what has to go.', 'Zeigt alle Cookies der Seite mit einer vermuteten Kategorie. Du wählst aus, was gelöscht wird.')}</p><p class="out">${t('Depends on your selection', 'Hängt von deiner Auswahl ab')}</p></div>
<div><h3>${t('All data of the site', 'Alle Daten der Seite')}</h3><p>${t('Cookies, stored entries, databases and service workers. In Chrome also caches; Firefox cannot clear them for a single site.', 'Cookies, gespeicherte Einträge, Datenbanken und Service Worker. In Chrome auch Caches; Firefox kann sie nicht für eine einzelne Seite leeren.')}</p><p class="out warn">${t('You are logged out', 'Du wirst abgemeldet')}</p></div>
</div>
</section>

<section class="band auto">
<h2>${t('Tired of clicking “Reject all”?', 'Keine Lust mehr auf „Alle ablehnen“?')}</h2>
<div><p>${t('By default the extension only observes. If you switch on “Always reject”, it rejects all optional categories when a site asks, and marks the entry as “Rejected automatically”.', 'Standardmäßig beobachtet die Erweiterung nur. Schaltest du „Immer ablehnen“ ein, lehnt sie alle optionalen Kategorien ab, wenn eine Seite fragt, und markiert den Eintrag mit „Automatisch abgelehnt“.')}</p>
<p>${t('It never changes a choice the site already knows. You can exclude single sites. It does not work everywhere: after three failed attempts it pauses on that site.', 'Eine Wahl, die die Seite schon kennt, ändert sie nie. Einzelne Seiten kannst du ausnehmen. Es klappt nicht überall: Nach drei Fehlversuchen pausiert sie auf dieser Seite.')}</p></div>
</section>

<section class="band" id="trust">
<h2>${t('Can I trust it?', 'Kann ich ihr trauen?')}</h2>
<p class="lead">${t('The extension needs access to all sites, because a cookie banner can be on any of them. So you should know exactly what it does with that access.', 'Die Erweiterung braucht Zugriff auf alle Seiten, weil es auf jeder ein Cookie-Banner geben kann. Darum sollst du genau wissen, was sie mit diesem Zugriff macht.')}</p>
<div class="trust">
<div><h3>${t('What it does', 'Was sie tut')}</h3>${list([
    t('Stores the site, the date, the consent platform and your choice per category.', 'Speichert Seite, Datum, Consent-Plattform und deine Wahl je Kategorie.'),
    t('Keeps a history of changes per site.', 'Führt einen Änderungsverlauf je Seite.'),
    t('Imports consents that were already stored as cookies when you installed it.', 'Übernimmt Einwilligungen, die bei der Installation schon als Cookies gespeichert waren.'),
    t('Exports your list as JSON if you want it.', 'Exportiert deine Liste als JSON, wenn du willst.'),
  ])}</div>
<div><h3>${t('What it does not do', 'Was sie nicht tut')}</h3>${list([
    t('It makes no network requests: no telemetry, no account, no server.', 'Sie stellt keine Netzwerkanfragen: keine Telemetrie, kein Konto, kein Server.'),
    t('It stores no cookie values, no consent IDs and not which pages you open on a site.', 'Sie speichert keine Cookie-Werte, keine Consent-IDs und nicht, welche Seiten einer Website du öffnest.'),
    t('It does not tell a site that you reset your choice.', 'Sie teilt einer Seite nicht mit, dass du deine Wahl zurückgesetzt hast.'),
    t('It does not block cookies or trackers.', 'Sie blockiert keine Cookies und keine Tracker.'),
  ])}</div>
<div><h3>${t('What it cannot see', 'Was sie nicht sehen kann')}</h3>${list([
    t('Banners of platforms it does not know, for example self-made ones.', 'Banner von Plattformen, die sie nicht kennt, zum Beispiel selbst gebaute.'),
    t('Whether a site really respects your choice.', 'Ob eine Seite deine Wahl wirklich beachtet.'),
    t('Consents from before the installation that are not stored as cookies. They appear on your next visit.', 'Einwilligungen von vor der Installation, die nicht als Cookies gespeichert sind. Sie erscheinen beim nächsten Besuch der Seite.'),
  ])}</div>
</div>
<div class="facts">
<div><h3>${t('Recognized platforms', 'Erkannte Plattformen')}</h3><p>${t('Cookiebot, OneTrust, Usercentrics, Sourcepoint, Didomi, consentmanager, Borlabs Cookie and banners that use the IAB TCF.', 'Cookiebot, OneTrust, Usercentrics, Sourcepoint, Didomi, consentmanager, Borlabs Cookie und Banner mit IAB TCF.')}</p></div>
<div><h3>${t('Still a prototype', 'Noch ein Prototyp')}</h3><p>${t('Version 0.2.0 is an early version, and its source code is not public yet. We plan to publish it when the project is more mature.', 'Version 0.2.0 ist eine frühe Version. Der Quellcode ist noch nicht öffentlich. Wir wollen ihn veröffentlichen, wenn das Projekt weiter ist.')} <a href="${here}privacy/#permissions">${t('Why it needs each permission', 'Wofür sie jede Berechtigung braucht')}</a></p></div>
</div>
</section>

<section class="band get">
<h2>${t('Start your list', 'Beginne deine Liste')}</h2>
<div><p>${t('Install the extension and browse as usual. The list fills as you answer banners. Requires Firefox 140 or newer.', 'Installiere die Erweiterung und surfe wie gewohnt. Die Liste füllt sich, während du auf Banner antwortest. Du brauchst Firefox 140 oder neuer.')}</p>
<div class="buttons"><a class="cta" href="${AMO}">${t('Add to Firefox', 'Zu Firefox hinzufügen')}</a><span class="soon">${t('Chrome version in preparation.', 'Version für Chrome in Vorbereitung.')}</span></div></div>
</section>
</main>
${footer(t, here)}`;

  return frame({
    lang,
    path: '',
    title: t('Consent Ledger: your cookie consent history', 'Consent Ledger: deine Cookie-Einwilligungen im Überblick'),
    description: t(
      'Browser extension that lists your cookie consents like the browser history. See, search and reset them. Everything stays on your device.',
      'Browser-Erweiterung, die deine Cookie-Einwilligungen wie den Browser-Verlauf auflistet. Ansehen, durchsuchen, zurücksetzen. Alles bleibt auf deinem Gerät.',
    ),
    head: '<link rel="stylesheet" href="%root%demo.css">\n<script type="module" src="%root%demo.js"></script>\n',
    body,
  });
}

function privacyPage(lang) {
  const t = (en, de) => (lang === 'de' ? de : en);
  const here = '%root%' + (lang === 'de' ? 'de/' : '');
  return frame({
    lang,
    path: 'privacy/',
    title: t('Privacy – Consent Ledger', 'Datenschutz – Consent Ledger'),
    description: t('What the Consent Ledger extension stores, reads and changes, and why it needs each permission.', 'Was die Erweiterung Consent Ledger speichert, liest und ändert und wofür sie jede Berechtigung braucht.'),
    body: `<header class="hero"><nav class="top" aria-label="${t('Main', 'Hauptnavigation')}"><a class="brand" href="${here}"><img src="%root%icon.svg" alt="" width="36" height="36">Consent Ledger</a>${other(lang, 'privacy/')}</nav></header>
<main class="prose">${privacy[lang]}</main>
${footer(t, here)}`,
  });
}

const write = (file, text) => {
  mkdirSync(dirname(`docs/${file}`), { recursive: true });
  writeFileSync(`docs/${file}`, text);
};

process.chdir(import.meta.dirname);
rmSync('docs', { recursive: true, force: true });
cpSync('static', 'docs', { recursive: true });
write('.nojekyll', '');
write('index.html', home('en'));
write('de/index.html', home('de'));
write('privacy/index.html', privacyPage('en'));
write('de/privacy/index.html', privacyPage('de'));
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'de/', 'privacy/', 'de/privacy/'].map((p) => `<url><loc>${BASE}${p}</loc></url>`).join('')}</urlset>
`,
);
console.log('Built docs/');
