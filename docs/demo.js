// Interactive demo. All data is made up and lives only in this page's memory: no storage, no requests.
// The labels are the extension's own UI texts (public/_locales in the extension's repository).
const de = document.documentElement.lang === 'de';
const t = (en, german) => (de ? german : en);
const locale = de ? 'de-DE' : 'en-GB';
const SITE = 'gartenblatt.example';
const DAY = 864e5;

const CATS = [
  ['necessary', t('Necessary', 'Notwendig')],
  ['functional', t('Functional', 'Funktional')],
  ['statistics', t('Statistics', 'Statistik')],
  ['marketing', t('Marketing', 'Marketing')],
];
const STATUS = {
  all: t('Everything allowed', 'Alles erlaubt'),
  part: t('Partial', 'Teilweise'),
  none: t('Everything rejected', 'Alles abgelehnt'),
  reset: t('Reset locally – the banner appears on the next visit', 'Lokal zurückgesetzt, Banner erscheint beim nächsten Besuch'),
};
const FILTERS = [
  ['any', t('All consents', 'Alle Einwilligungen'), () => true],
  ['all', STATUS.all, (r) => status(r) === 'all'],
  ['part', STATUS.part, (r) => status(r) === 'part'],
  ['none', STATUS.none, (r) => status(r) === 'none'],
  ['auto', t('Rejected automatically', 'Automatisch abgelehnt'), (r) => r.auto && !r.reset],
  ['old', t('Older than 12 months', 'Älter als 12 Monate'), (r) => Date.now() - r.date > 365 * DAY],
  ['reset', t('Reset locally', 'Lokal zurückgesetzt'), (r) => r.reset],
];
const RESET = t('Reset…', 'Zurücksetzen…');
const CONSENTS = t('Consents', 'Einwilligungen');
const COOKIES = [
  ['CookieConsent', t('consent', 'Einwilligung')],
  ['_ga', CATS[2][1]],
  ['session', CATS[0][1]],
];

const sample = (site, cmp, icon, allowed, seen, given, auto = false) => {
  const date = Date.now() - given * DAY;
  return { site, cmp, icon, allowed, auto, seen: Date.now() - seen * DAY, date, history: [{ at: date, event: 'detected', allowed, auto }] };
};
const start = () => ({
  tab: 'site',
  popup: false,
  banner: 'ask', // 'ask', 'settings' or null
  step: 0,
  mode: 'observe',
  filter: 'any',
  query: '',
  message: '',
  dialog: null,
  level: 'consent',
  cookies: [],
  records: [
    sample('rezepte.example', 'Usercentrics', 'r', [1, 1, 0, 0], 1, 1),
    sample('schuhladen.example', 'OneTrust', 's', [1, 1, 1, 1], 1, 203),
    sample('wetter.example', 'Didomi', 'w', [1, 0, 0, 0], 1, 40, true),
    sample('tageblatt.example', 'Sourcepoint', 't', [1, 1, 1, 1], 2, 431),
    sample('musik.example', 'Borlabs Cookie', 'm', [1, 0, 0, 0], 2, 88),
  ],
});

let s = start();
const win = document.getElementById('win');
const steps = [...document.querySelectorAll('.steps li')];
const live = document.getElementById('live');

const esc = (v) => v.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const record = (site = SITE) => s.records.find((r) => r.site === site);
const kind = (a) => (a.every(Boolean) ? 'all' : a.slice(1).some(Boolean) ? 'part' : 'none');
const status = (r) => (r.reset ? 'reset' : kind(r.allowed));
const fmt = (time, opts) => new Intl.DateTimeFormat(locale, opts).format(time);
const date = (time) => fmt(time, { dateStyle: 'medium' });
const chips = (a) =>
  `<div class="chips">${CATS.map(([, n], i) => `<span class="${a[i] ? 'y' : ''}" aria-label="${n}: ${a[i] ? t('allowed', 'erlaubt') : t('rejected', 'abgelehnt')}">${a[i] ? '✓' : '✗'} ${n}</span>`).join('')}</div>`;
const statusText = (r) => `<span class="st ${status(r)}">${STATUS[status(r)]}</span>`;
const autoBadge = `<span class="badge">${FILTERS[4][1]}</span>`;
const icon = (r) => `<span class="ic ${r.icon}" aria-hidden="true">${r.site[0].toUpperCase()}</span>`;
const button = (act, label, cls = 'btn', arg = '') =>
  `<button type="button" id="d-${act}${arg && `-${arg.split('.')[0]}`}" class="${cls}" data-act="${act}" data-arg="${arg}">${label}</button>`;

function siteView() {
  const current = record();
  const allowed = current && !current.reset ? current.allowed : [1, 0, 0, 0];
  return `<div class="site">
    <div class="name">Das Gartenblatt</div>
    <div class="story">
      <div><h3>${t('The tomatoes are late this year', 'Die Tomaten kommen dieses Jahr spät')}</h3>
      <p>${t('A cool spring held everything back. Our readers report green fruit well into August, and one of them has a trick with a brick wall.', 'Ein kühles Frühjahr hat alles gebremst. Unsere Leser melden grüne Früchte bis weit in den August. Einer von ihnen hat einen Trick mit einer Ziegelmauer.')}</p></div>
      <svg viewBox="0 0 320 190" aria-hidden="true"><path fill="#c9dca0" d="M0 0h320v190H0z"/><path fill="#b4664a" d="M0 70h320v120H0z"/><path stroke="#d39377" stroke-width="3" d="M0 100h320M0 130h320M0 160h320M50 70v30M130 70v30M210 70v30M290 70v30M90 100v30M170 100v30M250 100v30M50 130v30M130 130v30M210 130v30M290 130v30"/><path fill="none" stroke="#33542a" stroke-width="7" stroke-linecap="round" d="M160 190C150 130 172 90 158 22M158 120C120 118 104 96 92 70M162 92c38-2 52-20 66-44"/><g fill="#4c7a38"><ellipse cx="88" cy="58" rx="30" ry="15" transform="rotate(30 88 58)"/><ellipse cx="236" cy="40" rx="32" ry="15" transform="rotate(-35 236 40)"/><ellipse cx="156" cy="20" rx="17" ry="27"/></g><g><circle cx="118" cy="134" r="24" fill="#c8372b"/><circle cx="206" cy="110" r="22" fill="#e07a2f"/><circle cx="192" cy="160" r="18" fill="#8fae4a"/><path fill="#33542a" d="m118 106 5 9 11-3-7 9-9 4-9-4-7-9 11 3zM206 85l5 9 10-3-7 9-8 3-8-3-7-9 10 3z"/></g></svg>
    </div>
  </div>${
    s.banner
      ? `<div class="banner" role="region" aria-label="${t('Cookie banner of the made-up site', 'Cookie-Banner der erfundenen Seite')}">
    <strong>${t('We value your privacy', 'Ihre Privatsphäre ist uns wichtig')}</strong>
    <p>${t('We use cookies for statistics and advertising.', 'Wir nutzen Cookies für Statistik und Werbung.')}</p>
    <div class="cats">${CATS.map(([k, n], i) => `<label><input type="checkbox" id="c-${k}" ${i === 0 ? 'checked disabled' : allowed[i] ? 'checked' : ''}>${n}</label>`).join('')}</div>
    <div class="ask">${button('choose', t('Allow all', 'Alle erlauben'), '', 'all')}${button('choose', t('Allow selection', 'Auswahl erlauben'), '', 'part')}${button('choose', t('Reject all', 'Alle ablehnen'), '', 'none')}</div></div>`
      : ''
  }`;
}

function popupView() {
  if (!s.popup) return '';
  const r = record();
  const onSite = s.tab === 'site';
  const body = !onSite
    ? `<p>${t('Consents can only be read on web pages.', 'Einwilligungen lassen sich nur auf Webseiten auslesen.')}</p>`
    : `<div class="phead"><span class="ic" aria-hidden="true">G</span><div><strong>${SITE}</strong>${r ? `<div class="sub">${r.cmp}</div>` : ''}</div></div>${
        r
          ? `<p class="st">${statusText(r)}</p>${r.auto && !r.reset ? `<p>${autoBadge}</p>` : ''}${chips(r.allowed)}
             <p class="sub">${t('Consent from', 'Einwilligung vom')} ${date(r.date)}</p>`
          : `<p>${t('No consent detected for this site yet.', 'Für diese Seite wurde noch keine Einwilligung erkannt.')}</p>`
      }<div class="acts">${button('settings', t('Open settings', 'Einstellungen öffnen'), 'btn pri')}${r ? button('reset', RESET, 'btn', SITE) : ''}</div>`;
  return `<div class="popup ext" id="popup" role="dialog" aria-label="Consent Ledger" tabindex="-1">${body}<div class="end">${button('list', t('Show all consents', 'Alle Einwilligungen anzeigen'), 'linkb')}</div></div>`;
}

function entriesView() {
  const q = s.query.trim().toLowerCase();
  const match = FILTERS.find(([id]) => id === s.filter)[2];
  const shown = s.records.filter(
    (r) => match(r) && (!q || `${r.site} ${r.cmp} ${CATS.filter((_, i) => r.allowed[i]).map((c) => c[1]).join(' ')}`.toLowerCase().includes(q)),
  );
  if (!shown.length) return `<p class="msg">${t('No consents match your search or filter.', 'Keine Einwilligungen passen zu Suche oder Filter.')}</p>`;
  const days = Map.groupBy ? Map.groupBy(shown, (r) => new Date(r.seen).toDateString()) : new Map([['', shown]]);
  return [...days.values()]
    .map((rs) => {
      const ago = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(rs[0].seen).setHours(0, 0, 0, 0)) / DAY);
      const prefix = [t('Today – ', 'Heute – '), t('Yesterday – ', 'Gestern – ')][ago] ?? '';
      return `<section class="day"><h3>${prefix}${fmt(rs[0].seen, { dateStyle: 'full' })}</h3>${rs
        .map(
          (r) => `<div class="entry">${icon(r)}<div><b>${r.site}</b> <span class="sub">${r.cmp}</span><br>${statusText(r)} ${r.auto && !r.reset ? autoBadge : ''} <span class="sub">${t('Consent from', 'Einwilligung vom')} ${date(r.date)}</span></div>${chips(r.allowed)}<div class="btns">${button('reset', RESET, 'linkb', r.site)}${button('history', t('History', 'Verlauf'), 'linkb', r.site)}</div></div>`,
        )
        .join('')}</section>`;
    })
    .join('');
}

function listView() {
  return `<div class="list ext"><div class="side"><div class="filters">${FILTERS.map(
    ([id, label, f]) =>
      `<button type="button" id="f-${id}" data-act="filter" data-arg="${id}" aria-pressed="${s.filter === id}"><span>${label}</span><span class="sub">${s.records.filter(f).length}</span></button>`,
  ).join('')}</div>
  <fieldset class="mode"><legend>${t('On cookie banners', 'Bei Cookie-Bannern')}</legend>${[
    ['observe', t('Only observe', 'Nur beobachten')],
    ['reject', t('Always reject', 'Immer ablehnen')],
  ]
    .map(([id, l]) => `<label><input type="radio" name="mode" id="m-${id}" value="${id}" ${s.mode === id ? 'checked' : ''}>${l}</label>`)
    .join('')}</fieldset></div>
  <div class="main"><input type="search" id="q" value="${esc(s.query)}" aria-label="${t('Search consents', 'Einwilligungen durchsuchen')}" placeholder="${t('Search by domain, CMP or category', 'Nach Domain, CMP oder Kategorie suchen')}">
  ${s.message ? `<p class="msg">${s.message}</p>` : ''}<div id="entries">${entriesView()}</div></div></div>`;
}

function dialogView() {
  if (!s.dialog) return '';
  const { type, site } = s.dialog;
  const r = record(site);
  let title;
  let body;
  if (type === 'history') {
    const names = { detected: t('Detected', 'Erkannt'), changed: t('Changed', 'Geändert'), reset: t('Reset locally', 'Lokal zurückgesetzt') };
    title = t(`History of ${site}`, `Verlauf von ${site}`);
    body = `<ol class="hist">${r.history
      .map(
        (h) =>
          `<li><span class="sub">${fmt(h.at, { dateStyle: 'medium', timeStyle: 'short' })}</span> <strong>${names[h.event]}</strong> ${h.auto ? `<span class="sub">${t('by the extension', 'von der Erweiterung')}</span>` : ''}${h.allowed ? chips(h.allowed) : ''}</li>`,
      )
      .reverse()
      .join('')}</ol><div class="acts">${button('close', t('Close', 'Schließen'))}</div>`;
  } else {
    title = t(`Reset ${site}`, `${site} zurücksetzen`);
    const levels = [
      ['consent', t('Reset consent only', 'Nur Einwilligung zurücksetzen'), t('Deletes what the consent platform stored. You stay logged in.', 'Löscht, was die Consent-Plattform gespeichert hat. Du bleibst angemeldet.')],
      ['cookies', t('Choose cookies', 'Cookies auswählen'), t('Lists all cookies of the site; you choose which ones to delete.', 'Zeigt alle Cookies der Seite; du wählst, welche gelöscht werden.')],
      ['all', t('Delete all data of the site', 'Alle Daten der Seite löschen'), t('Cookies, stored entries, databases and service workers.', 'Cookies, gespeicherte Einträge, Datenbanken und Service Worker.')],
    ];
    const confirm = {
      consent: t('Reset', 'Zurücksetzen'),
      cookies: t(`Delete selected (${s.cookies.length})`, `Ausgewählte löschen (${s.cookies.length})`),
      all: t('Delete all data', 'Alle Daten löschen'),
    }[s.level];
    body = `<p>${t('This only affects your browser. The site is not informed; its banner asks again on the next visit.', 'Das betrifft nur deinen Browser. Die Seite erfährt davon nichts; ihr Banner fragt beim nächsten Besuch erneut.')}</p>${levels
      .map(
        ([id, l, hint]) =>
          `<label class="lvl"><input type="radio" name="level" id="l-${id}" value="${id}" ${s.level === id ? 'checked' : ''}><span><strong>${l}</strong><span class="sub">${hint}</span></span></label>${
            id === 'cookies' && s.level === id
              ? `<div class="cks">${COOKIES.map(([n, c]) => `<label><input type="checkbox" name="ck" id="k-${n}" value="${n}" ${s.cookies.includes(n) ? 'checked' : ''}><code>${n}</code><span class="sub">${c}</span></label>`).join('')}</div>`
              : ''
          }`,
      )
      .join('')}${s.level === 'all' ? `<p class="alert">${t('You will be logged out of this site.', 'Du wirst auf dieser Seite abgemeldet.')}</p>` : ''}
      <div class="acts">${button('close', t('Cancel', 'Abbrechen'))}<button type="button" id="d-confirm" class="btn ${s.level === 'all' ? 'dng' : 'pri'}" data-act="confirm" ${s.level === 'cookies' && !s.cookies.length ? 'disabled' : ''}>${confirm}</button></div>`;
  }
  return `<div class="shade ext"><div class="dlg" id="dlg" role="dialog" aria-label="${title}" tabindex="-1"><h3>${title}</h3>${body}</div></div>`;
}

/** Redraws the window. Focus goes to `focus`, or back to the element that had it. */
function render(focus) {
  const inWin = win.contains(document.activeElement);
  const id = focus ?? (inWin ? document.activeElement.id : '');
  const scroll = win.querySelector('.view')?.scrollTop ?? 0;
  const sameTab = win.dataset.tab === s.tab;
  win.dataset.tab = s.tab;
  const hint = s.step === 1 && !s.popup ? 'hint' : '';
  win.innerHTML = `<div class="under" ${s.dialog ? 'inert' : ''}>
    <div class="tabs" role="tablist" aria-label="${t('Tabs of the demo browser', 'Tabs des Demo-Browsers')}">
      <button type="button" role="tab" id="t-site" data-act="tab" data-arg="site" aria-selected="${s.tab === 'site'}">Das Gartenblatt</button>
      <button type="button" role="tab" id="t-list" data-act="tab" data-arg="list" aria-selected="${s.tab === 'list'}">${CONSENTS}</button>
    </div>
    <div class="bar"><div class="url">${s.tab === 'site' ? `https://${SITE}` : `Consent Ledger: ${CONSENTS}`}</div>
      <button type="button" id="d-popup" class="${hint}" data-act="popup" aria-expanded="${s.popup}" aria-label="${t('Open Consent Ledger', 'Consent Ledger öffnen')}"><img src="${win.dataset.icon}" alt="" width="30" height="30"></button></div>
    <div class="view">${s.tab === 'site' ? siteView() : listView()}</div></div>
    ${popupView()}${dialogView()}`;
  if (sameTab) win.querySelector('.view').scrollTop = scroll;
  steps.forEach((li, i) => {
    li.classList.toggle('done', i < s.step);
    if (i === s.step) li.setAttribute('aria-current', 'step');
    else li.removeAttribute('aria-current');
  });
  if (id) document.getElementById(id)?.focus({ preventScroll: true });
}

function say(text) {
  live.textContent = text;
}

const advance = (from) => {
  if (s.step === from) s.step++;
};

function decide(allowed, auto = false) {
  let r = record();
  const now = Date.now();
  const known = r && !r.reset;
  if (!r) {
    r = { site: SITE, cmp: 'Cookiebot', icon: 'g', history: [] };
    s.records.unshift(r);
  }
  Object.assign(r, { allowed, auto, seen: now, date: now, reset: false });
  r.history.push({ at: now, event: known ? 'changed' : 'detected', allowed, auto });
  s.banner = null;
  say(`${SITE}: ${STATUS[kind(allowed)]}`);
}

/** What happens when the site's tab is opened: a site without a stored choice asks. */
function visit() {
  s.tab = 'site';
  const r = record();
  if (r && !r.reset) return;
  s.banner = 'ask';
  if (s.mode === 'reject') decide([1, 0, 0, 0], true);
}

const actions = {
  choose(how) {
    const picked = CATS.map(([k], i) => (i === 0 || document.getElementById(`c-${k}`).checked ? 1 : 0));
    decide({ all: [1, 1, 1, 1], none: [1, 0, 0, 0], part: picked }[how]);
    advance(0);
    render('d-popup');
  },
  popup() {
    s.popup = !s.popup;
    if (s.popup && s.tab === 'site') advance(1);
    render(s.popup ? 'popup' : 'd-popup');
  },
  settings() {
    s.popup = false;
    s.banner = 'settings';
    render('c-functional');
  },
  list() {
    s.popup = false;
    s.tab = 'list';
    s.message = '';
    if (s.step < 3 && record()) s.step = 3;
    render('t-list');
  },
  tab(id) {
    s.popup = false;
    if (id === 'list') return actions.list();
    const was = record()?.reset;
    visit();
    if (was) s.step = 5;
    render('t-site');
  },
  filter(id) {
    s.filter = id;
    render();
  },
  reset(site) {
    Object.assign(s, { popup: false, tab: 'list', message: '', level: 'consent', cookies: [], dialog: { type: 'reset', site } });
    if (record()) s.step = Math.max(s.step, 3);
    render('dlg');
  },
  history(site) {
    s.dialog = { type: 'history', site };
    render('dlg');
  },
  close() {
    const back = s.dialog;
    s.dialog = null;
    render(back ? `d-${back.type}-${back.site.split('.')[0]}` : undefined);
  },
  confirm() {
    const { site } = s.dialog;
    const r = record(site);
    s.filter = 'any';
    s.query = '';
    if (s.level === 'cookies' && !s.cookies.includes('CookieConsent')) {
      s.message = t(`${site}: cookies deleted: ${s.cookies.length}`, `${site}: Cookies gelöscht: ${s.cookies.length}`);
    } else {
      r.reset = true;
      r.history.push({ at: Date.now(), event: 'reset' });
      s.message = t(`${site}: reset locally. The banner appears on the next visit.`, `${site}: lokal zurückgesetzt. Das Banner erscheint beim nächsten Besuch.`);
      if (site === SITE) s.step = 4;
    }
    say(s.message);
    actions.close();
  },
};

win.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (b) actions[b.dataset.act](b.dataset.arg);
  else if (s.popup && !e.target.closest('.popup')) {
    s.popup = false;
    render();
  }
});
win.addEventListener('change', (e) => {
  const { name, value, checked } = e.target;
  if (name === 'mode') s.mode = value;
  else if (name === 'level') s.level = value;
  else if (name === 'ck') s.cookies = checked ? [...s.cookies, value] : s.cookies.filter((c) => c !== value);
  else return;
  render();
});
win.addEventListener('input', (e) => {
  if (e.target.id !== 'q') return;
  s.query = e.target.value;
  document.getElementById('entries').innerHTML = entriesView();
});
win.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (s.dialog) actions.close();
  else if (s.popup) actions.popup();
});
document.getElementById('restart').addEventListener('click', () => {
  s = start();
  render();
  say(t('The demo starts again.', 'Die Demo beginnt von vorn.'));
});

render();
