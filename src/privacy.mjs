// Privacy policy of the extension. Source: PRIVACY.md in the extension's repository (version 0.2.0).
// If that file changes, change both languages here.

const CONTACT = `<a href="mailto:kontakt@paulschell.com">kontakt@paulschell.com</a>`;
const ISSUES = 'https://github.com/paulschell/consent-ledger-site/issues';

export const privacy = {
  en: `
<h1>Privacy</h1>
<p>Consent Ledger keeps a history of your cookie consents. This page lists exactly what the extension stores, where, and why it needs each permission. It applies to version 0.2.0.</p>

<h2>In short</h2>
<ul>
<li>All data stays in your browser, in the extension's local storage (<code>browser.storage.local</code>).</li>
<li>The extension makes <strong>no network requests</strong>: no telemetry, no analytics, no update checks of its own, no external fonts or scripts, no favicons fetched from sites.</li>
<li>Nothing is shared with the sites you visit, with the developer or with anyone else.</li>
</ul>

<h2>What is stored</h2>
<p>For each site (registrable domain, e.g. <code>example.com</code>) where a consent was detected:</p>
<ul>
<li>Domain, and the scheme and host of the page where the consent was last seen, no path (e.g. <code>https://www.example.com</code>)</li>
<li>Consent platform and version (e.g. Cookiebot, IAB TCF v2)</li>
<li>The four categories with granted, denied or unknown (e.g. Marketing: denied)</li>
<li>Overall choice (e.g. Everything rejected)</li>
<li>Original category labels of the platform (e.g. <code>C0002: false</code>)</li>
<li>Names of the platform's own categories, as the page shows them, for OneTrust (e.g. <code>C0002: Performance</code>)</li>
<li>For IAB TCF: the TC string, the purposes and vendors with consent, the CMP ID</li>
<li>Dates: first and last seen, the consent date of the platform, a local reset</li>
<li>After a local reset: the origins of the site whose local storage entries were already deleted, up to 20, until the next detection or 30 days</li>
<li>History of changes, up to 50 entries per site</li>
<li>Where the consent was read from (e.g. cookie <code>CookieConsent</code>)</li>
<li>Whether the consent was already there when the extension was installed</li>
<li>Whether the extension made the choice with “Always reject”</li>
</ul>
<p>Settings, also in local storage: “Only observe” or “Always reject”, the sites excluded with “Only observe here”, and for “Always reject” per site the number of failed attempts, the time of the last attempt, the function or button used and a pause (up to 500 sites).</p>
<p><strong>Not stored:</strong> cookie values, consent IDs and other identifiers that platforms keep (e.g. <code>consentId</code>, <code>consentUUID</code>, <code>stamp</code>, Didomi <code>user_id</code>, Borlabs <code>uid</code>), the pages you visit, sites without a recognized banner, any data of forms or logins.</p>
<p>The TC string of the IAB TCF is stored as is. It encodes the purposes and vendors of your choice and the time of the choice, but no ID of you.</p>

<h2>What the extension reads</h2>
<p>On sites you visit, it reads only what is needed to detect the consent: the consent cookies of the site, a few known entries in the site's local storage (e.g. <code>ucData</code>, <code>_sp_user_consent_…</code>, <code>didomi_token</code>, <code>__cmpconsentx…</code>) and the consent platform's JavaScript interface (e.g. <code>__tcfapi</code>). The raw data is checked in the extension and reduced to the fields above.</p>

<h2>What the extension changes</h2>
<p>Only when you ask for it:</p>
<ul>
<li><strong>Always reject</strong> (off by default): when a site asks for your consent and no choice is stored, the extension calls the platform's reject function or clicks the “reject all” button of its banner (only inside the banner, only elements that stay on the page). It never changes a choice the site already knows. This is the only change on a page that happens without a click of yours, and only after you switched it on.</li>
<li><strong>Open settings</strong> calls the consent platform's dialog on the page, or clicks the site's own link for its privacy settings (only links that stay on the page).</li>
<li><strong>Reset</strong> deletes data in your browser. Level 1: the consent cookies and local storage entries of the platform (on other origins of the site: on their next visit). Level 2: the cookies you choose and, if the box stays checked, the platform's local storage entries. Level 3: all cookies, local storage, IndexedDB, caches and service workers of the site (Firefox: without caches, which it cannot clear for a single site). It does not contact the site. Level 3 may log you out.</li>
<li><strong>Remove from list</strong> and <strong>Delete all data stored by the extension</strong> delete the extension's own records; the cookies on the sites stay.</li>
</ul>

<h2 id="permissions">Permissions</h2>
<dl>
<dt><code>storage</code></dt><dd>Keeps your consent history in the extension's local storage.</dd>
<dt><code>cookies</code></dt><dd>Reads the consent cookies of a site; deletes cookies when you reset. Also imports consents that exist at installation.</dd>
<dt><code>scripting</code></dt><dd>Reads the consent entries in a site's local storage and the consent platform's interface; opens the platform's dialog; with “Always reject”, calls the platform's reject function or clicks its banner button; deletes entries when you reset.</dd>
<dt><code>browsingData</code></dt><dd>Level 3 of the reset: deletes all data of one site.</dd>
<dt>Host access to all sites (<code>&lt;all_urls&gt;</code>)</dt><dd>Consent banners can be on any site. Without this access, the extension could not read consents, show the current site in the popup or reset a site.</dd>
</dl>
<p>The extension does not request <code>tabs</code>, <code>history</code>, <code>webRequest</code> or any permission to access the network.</p>

<h2>Deleting your data</h2>
<ul>
<li>On the Consents page, under Settings: “Delete all data stored by the extension”.</li>
<li>Or remove the extension; the browser deletes its storage with it.</li>
<li>“Export as JSON” saves a copy of your records as a file on your device.</li>
</ul>

<h2>This website</h2>
<p>This website sets no cookies, stores nothing in your browser and loads nothing from other servers. The demo runs only in your browser. GitHub Pages hosts the site; GitHub logs the IP addresses of visitors for security purposes, see the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>.</p>

<h2>Questions</h2>
<p>Write to ${CONTACT} or <a href="${ISSUES}">open an issue</a>. Issues are public.</p>`,

  de: `
<h1>Datenschutz</h1>
<p>Consent Ledger führt einen Verlauf deiner Cookie-Einwilligungen. Diese Seite zeigt genau, was die Erweiterung speichert, wo sie es speichert und wofür sie jede Berechtigung braucht. Sie gilt für Version 0.2.0.</p>

<h2>Kurz gesagt</h2>
<ul>
<li>Alle Daten bleiben in deinem Browser, im lokalen Speicher der Erweiterung (<code>browser.storage.local</code>).</li>
<li>Die Erweiterung stellt <strong>keine Netzwerkanfragen</strong>: keine Telemetrie, keine Analyse, keine eigene Suche nach Updates, keine externen Fonts oder Skripte, keine von Seiten geladenen Favicons.</li>
<li>Die besuchten Seiten, der Entwickler und Dritte bekommen keine Daten.</li>
</ul>

<h2>Was gespeichert wird</h2>
<p>Für jede Seite (registrierbare Domain, z. B. <code>example.com</code>), auf der eine Einwilligung erkannt wurde:</p>
<ul>
<li>Domain sowie Schema und Host der Seite, auf der die Einwilligung zuletzt gesehen wurde, ohne Pfad (z. B. <code>https://www.example.com</code>)</li>
<li>Consent-Plattform und Version (z. B. Cookiebot, IAB TCF v2)</li>
<li>Die vier Kategorien mit erlaubt, abgelehnt oder unbekannt (z. B. Marketing: abgelehnt)</li>
<li>Wahl insgesamt (z. B. Alles abgelehnt)</li>
<li>Originale Kategorie-Kennungen der Plattform (z. B. <code>C0002: false</code>)</li>
<li>Bei OneTrust: Namen der Kategorien, wie die Seite sie zeigt (z. B. <code>C0002: Performance</code>)</li>
<li>Bei IAB TCF: der TC-String, die Zwecke und Anbieter mit Einwilligung, die CMP-ID</li>
<li>Daten: zuerst und zuletzt gesehen, Datum der Einwilligung laut Plattform, lokales Zurücksetzen</li>
<li>Nach einem lokalen Zurücksetzen: die Origins der Seite, deren Einträge im Local Storage schon gelöscht sind, höchstens 20, bis zur nächsten Erkennung oder 30 Tage lang</li>
<li>Verlauf der Änderungen, höchstens 50 Einträge pro Seite</li>
<li>Woher die Einwilligung gelesen wurde (z. B. Cookie <code>CookieConsent</code>)</li>
<li>Ob die Einwilligung bei der Installation schon vorhanden war</li>
<li>Ob die Erweiterung die Wahl mit „Immer ablehnen“ getroffen hat</li>
</ul>
<p>Einstellungen, ebenfalls im lokalen Speicher: „Nur beobachten“ oder „Immer ablehnen“, die mit „Hier nur beobachten“ ausgenommenen Seiten und für „Immer ablehnen“ pro Seite die Zahl der Fehlversuche, die Zeit des letzten Versuchs, die verwendete Funktion oder der Knopf und eine Pause (höchstens 500 Seiten).</p>
<p><strong>Nicht gespeichert:</strong> Cookie-Werte, Consent-IDs und andere Kennungen der Plattformen (z. B. <code>consentId</code>, <code>consentUUID</code>, <code>stamp</code>, Didomi <code>user_id</code>, Borlabs <code>uid</code>), die einzelnen Seiten, die du aufrufst, Seiten ohne erkanntes Banner, Daten aus Formularen oder Anmeldungen.</p>
<p>Der TC-String des IAB TCF wird unverändert gespeichert. Er enthält die Zwecke und Anbieter deiner Wahl und ihren Zeitpunkt, aber keine Kennung von dir.</p>

<h2>Was die Erweiterung liest</h2>
<p>Auf besuchten Seiten liest sie nur, was sie zum Erkennen der Einwilligung braucht: die Consent-Cookies der Seite, einige bekannte Einträge im Local Storage der Seite (z. B. <code>ucData</code>, <code>_sp_user_consent_…</code>, <code>didomi_token</code>, <code>__cmpconsentx…</code>) und die JavaScript-Schnittstelle der Consent-Plattform (z. B. <code>__tcfapi</code>). Die Erweiterung prüft die Rohdaten und reduziert sie auf die Felder oben.</p>

<h2>Was die Erweiterung ändert</h2>
<p>Nur, wenn du es willst:</p>
<ul>
<li><strong>Immer ablehnen</strong> (standardmäßig aus): Fragt eine Seite nach deiner Einwilligung und ist keine Wahl gespeichert, ruft die Erweiterung die Ablehn-Funktion der Plattform auf oder klickt im Banner auf „Alle ablehnen“ (nur innerhalb des Banners, nur Elemente, die auf der Seite bleiben). Eine Wahl, die die Seite schon kennt, ändert sie nie. Nur diese Änderung auf einer Seite geschieht ohne deinen Klick, und nur, wenn du sie eingeschaltet hast.</li>
<li><strong>Einstellungen öffnen</strong> ruft den Dialog der Consent-Plattform auf der Seite auf oder klickt auf den Link der Seite zu ihren Datenschutz-Einstellungen (nur Links, die auf der Seite bleiben).</li>
<li><strong>Zurücksetzen</strong> löscht Daten in deinem Browser. Stufe 1: die Consent-Cookies und Local-Storage-Einträge der Plattform (auf anderen Origins der Seite: beim nächsten Besuch dort). Stufe 2: die Cookies, die du auswählst, und die Local-Storage-Einträge der Plattform, wenn das Häkchen gesetzt bleibt. Stufe 3: alle Cookies, Local Storage, IndexedDB, Caches und Service Worker der Seite (Firefox: ohne Caches, die es für eine einzelne Seite nicht leeren kann). Die Seite wird dabei nicht kontaktiert. Stufe 3 kann dich abmelden.</li>
<li><strong>Aus Liste entfernen</strong> und <strong>Alle gespeicherten Daten der Erweiterung löschen</strong> löschen die Einträge der Erweiterung. Die Cookies der Seiten bleiben.</li>
</ul>

<h2 id="permissions">Berechtigungen</h2>
<dl>
<dt><code>storage</code></dt><dd>Speichert den Verlauf deiner Einwilligungen im lokalen Speicher der Erweiterung.</dd>
<dt><code>cookies</code></dt><dd>Liest die Consent-Cookies einer Seite und löscht Cookies beim Zurücksetzen. Übernimmt auch Einwilligungen, die bei der Installation schon vorhanden sind.</dd>
<dt><code>scripting</code></dt><dd>Liest die Consent-Einträge im Local Storage einer Seite und die Schnittstelle der Consent-Plattform; öffnet den Dialog der Plattform; ruft bei „Immer ablehnen“ die Ablehn-Funktion auf oder klickt den Knopf im Banner; löscht Einträge beim Zurücksetzen.</dd>
<dt><code>browsingData</code></dt><dd>Stufe 3 beim Zurücksetzen: löscht alle Daten einer Seite.</dd>
<dt>Zugriff auf alle Seiten (<code>&lt;all_urls&gt;</code>)</dt><dd>Cookie-Banner kann es auf jeder Seite geben. Ohne diesen Zugriff könnte die Erweiterung keine Einwilligungen lesen, die aktuelle Seite nicht im Popup zeigen und keine Seite zurücksetzen.</dd>
</dl>
<p>Die Erweiterung verlangt weder <code>tabs</code> noch <code>history</code>, <code>webRequest</code> oder eine Berechtigung für Netzwerkzugriffe.</p>

<h2>Deine Daten löschen</h2>
<ul>
<li>Auf der Seite „Einwilligungen“ unter Einstellungen: „Alle gespeicherten Daten der Erweiterung löschen“.</li>
<li>Oder entferne die Erweiterung. Der Browser löscht dann auch ihren Speicher.</li>
<li>„Als JSON exportieren“ speichert eine Kopie deiner Einträge als Datei auf deinem Gerät.</li>
</ul>

<h2>Diese Website</h2>
<p>Diese Website setzt keine Cookies, speichert nichts in deinem Browser und lädt nichts von anderen Servern. Die Demo läuft nur in deinem Browser. Die Seite liegt bei GitHub Pages. GitHub protokolliert aus Sicherheitsgründen die IP-Adressen der Besucher, siehe die <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a> (englisch).</p>

<h2>Fragen</h2>
<p>Schreib an ${CONTACT} oder <a href="${ISSUES}">eröffne ein Issue</a>. Issues sind öffentlich.</p>`,
};
