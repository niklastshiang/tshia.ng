# Spec: Hugo-Theme säksiboii

Status: **Entwurf** vom 2026-12-01, noch nicht freigegeben. Die offenen
Fragen am Ende entscheidet Niklas; danach folgen Plan und Tasks.
Grundlagen: [SPEC.md](SPEC.md) (die Seite, aus der das Theme kommt),
[ADR 0001](docs/adr/0001-hugo-als-static-site-generator.md) bis
[ADR 0006](docs/adr/0006-space-mono-fuer-kleinkram.md), Anforderungen von
themes.gohugo.io (README von `gohugoio/hugoThemesSiteBuilder`, gelesen am
2026-12-01).

## Annahmen

1. Das Theme ist das Design von tshia.ng, nicht ein neues. Was heute in
   `layouts/`, `assets/`, `i18n/`, `data/` und `static/fonts/` liegt, wandert
   ins Theme, soweit es nicht Niklas' Inhalt ist.
2. Das Theme bekommt ein eigenes öffentliches Repo auf GitHub:
   `niklastshiang/saeksiboii`. Anzeigename „säksiboii“, im Pfad ohne Umlaut.
3. tshia.ng nutzt danach selbst das Theme und sieht danach exakt so aus wie
   vorher. Das ist der wichtigste Test.
4. Die Regeln der Seite gelten auch fürs Theme: kein JavaScript für Besucher,
   keine externen Ressourcen, Schriften selbst gehostet, Hell und Dunkel nach
   Systemeinstellung, WCAG AA.
5. Gebaut wird weiter mit dem gepinnten Hugo aus `scripts/hugo`. Das Theme
   gibt eine Mindestversion an und wird mit ihr und mit der gepinnten geprüft.

## Objective

Andere sollen eine laute, schnelle Seite ohne JavaScript für Person, Projekte
und Blog bekommen, ohne tshia.ng forken und Niklas' Inhalte herausschneiden
zu müssen. Niklas bekommt einen Eintrag auf themes.gohugo.io, der auf seine
Arbeit zeigt, und eine saubere Trennung von Design und Inhalt in tshia.ng.

### User Stories

- Als **Theme-Nutzerin** binde ich säksiboii ein, trage Name, Beschreibung,
  Profile und Farben in `hugo.toml` ein und habe eine fertige Seite mit
  Startfoto, Projekten und Blog, ohne eine Zeile Template anzufassen.
- Als **Theme-Nutzerin** schalte ich Extras wie den Besucherzähler oder die
  Kaomojis ab oder ein.
- Als **Theme-Nutzerin** mit nur einer Sprache brauche ich keine zweite.
- Als **Niklas** ändere ich auf tshia.ng nur noch Inhalte; Design-Änderungen
  passieren im Theme und kommen per Update an.
- Als **Besucher von themes.gohugo.io** sehe ich Screenshot, Beschreibung und
  eine Demo-Seite.

## Was ins Theme gehört und was bleibt

| Ins Theme | Bleibt in tshia.ng |
|---|---|
| `layouts/` (alle Templates, Partials, Shortcode `figure`) | `content/` (Texte, Startfoto, Projektbilder) |
| `assets/css/` | `hugo.toml` der Seite (Name, Profile, Sprachen, Werte) |
| `i18n/de.yaml`, `i18n/en.yaml` (Oberflächentexte als Voreinstellung) | eigene Abweichungen von Oberflächentexten, falls gewünscht |
| `data/icons.yaml` (Simple Icons, CC0), `data/kaomoji.yaml` | Favicon, `static/.well-known/` (security.txt, später Flathub) |
| `static/fonts/` mit OFL-Texten | `scripts/check` und seine Prüfungen für die Seite |
| Ausgabeformate (Terminal, Atom) als Theme-Konfiguration | Deploy, Server-Regeln (`infra`), `docs/redirects.md` |
| Beispielseite `exampleSite/` | ADRs, SPEC.md, tasks/ der Seite |

## Konfiguration

Alles, was heute fest auf tshia.ng zeigt, wird einstellbar. Ohne Angabe
gilt eine Voreinstellung, mit der die Beispielseite läuft.

- **Person:** `params.author`, `params.description` (wie heute).
- **Profile:** `params.profiles` mit `name`, `icon`, `url` (wie heute). Ein
  Icon fehlt in `data/icons.yaml`: Das Profil steht ohne Icon da, kein
  Abbruch.
- **Bereiche:** Heute stehen `/projekte`, `/blog` und `/jetzt` fest in
  `home.html`, `home.terminal.txt` und `footer.html`. Neu:
  `params.sections.projects` (Voreinstellung `projects`), `.blog`
  (`blog`), `.now` (leer = kein Jetzt-Link). Die Templates für Projekte
  hängen dann nicht mehr am Ordnernamen `layouts/projekte/`, sondern am
  Inhaltstyp (`type: projects` per Cascade).
- **Startfoto:** `hero`, `hero_alt`, `hero_text` im Front Matter der
  Startseite (wie heute). Ohne Foto zeigt die Startseite Name und
  Kurzvorstellung auf Farbe statt des Vollbilds.
- **Farben:** Die Tokens bleiben CSS-Variablen in `assets/css/tokens.css`.
  Wer andere Farben will, legt in der eigenen Seite
  `assets/css/custom.css` an; das Theme hängt sie nach den Tokens an.
  `scripts/check` bzw. die Prüfung im Theme misst den Kontrast trotzdem.
- **Schriften:** fest (Unbounded, Figtree, Space Mono). Austausch nur über
  `custom.css` mit eigenen `@font-face`.
- **Projektarten:** wie heute über i18n-Einträge `kind_<art>`. Das Theme
  liefert `app`, `book`, `website`; tshia.ng behält `buch` als eigenen
  Eintrag oder stellt auf `book` um (Frage 6).

## Extras

Alle Extras sind einzeln schaltbar über `params.extras.<name>`.

| Extra | Heute | Voreinstellung im Theme |
|---|---|---|
| Besucherzähler im Fuß (erfundene Zahl) | an, Zahl aus `params.counter` | aus |
| Kaomojis (Postende, leere Listen, 404) | an | an |
| „Ohne JavaScript“-Badge mit Link auf disable-javascript.org | an | an |
| Terminal-Fassung (`/terminal.txt`) | an | aus; braucht eine Server-Regel nach User-Agent, das steht im README |
| Druck-Hinweis („Du druckst Websites aus? …“) | an | an |
| Pfeil an Links nach außen | an | an |
| Atom-Feed neben RSS, gestylte Feed-Seite | an | an |

Die Texte der Extras stehen in i18n und lassen sich überschreiben.

## Sprachen

- Das Theme bringt Oberflächentexte auf Deutsch und Englisch mit. Weitere
  Sprachen kommen über eine i18n-Datei der Nutzerin oder per PR.
- Eine Seite mit nur einer Sprache funktioniert: kein Sprachumschalter, kein
  `hreflang`, keine Warnung im Build.
- Die englischen Abschnitts-URLs (`/en/projects/`) sind Sache der Seite,
  nicht des Themes.

## Beispielseite (`exampleSite/`)

- Zweisprachig (Englisch zuerst, Deutsch daneben), damit beide Wege
  geprüft sind.
- Inhalt: Startseite mit frei lizenziertem Foto, drei Projekte (eins
  hervorgehoben, eins mit Galerie, eins ohne Bild), drei Blogposts mit Tags,
  eine Jetzt-Seite, eine einfache Seite.
- Kein Foto von Niklas, keine Bilder von Stickler, keine Texte von tshia.ng.
- Aus ihr entstehen `images/screenshot.png` (1500×1000) und
  `images/tn.png` (900×600) per Skript, wie heute `scripts/showcase-website`.

## Einbindung in tshia.ng

- Das Theme liegt als **Git-Submodul** unter `themes/saeksiboii`, gepinnt
  auf einen Release-Tag. `hugo.toml` der Seite: `theme = "saeksiboii"`.
- Ein Hugo-Modul ginge auch, bräuchte aber Go im Build. Das Submodul passt
  zum gepinnten Build ohne weitere Werkzeuge.
- CI checkt das Submodul mit aus. Dependabot meldet neue Theme-Releases
  (`gitsubmodule`).
- `scripts/check` bleibt in tshia.ng und prüft die fertige Seite wie heute.
  Prüfung 6 (Übersetzungen) betrifft nur Inhalte und bleibt unverändert.
- Die Umstellung gilt als fertig, wenn `public/` vor und nach der Umstellung
  bis auf Pfade von Hashes gleich ist (Diff der Builds) und `scripts/check`
  grün ist.

## Repo des Themes

```
saeksiboii/
├── archetypes/          default.md, projects.md, blog.md
├── assets/css/
├── data/                icons.yaml, kaomoji.yaml
├── exampleSite/         eigene hugo.toml, content/, Foto mit Lizenz
├── i18n/                de.yaml, en.yaml
├── images/              screenshot.png, tn.png
├── layouts/
├── static/fonts/        WOFF2 und OFL-Texte
├── scripts/             hugo (gepinnt), check, shots
├── .github/workflows/   Prüfungen und Releases
├── hugo.toml            Mindestversion, Ausgabeformate
├── theme.toml
├── LICENSE
└── README.md            Englisch
```

## Prüfungen im Theme-Repo

`scripts/check` im Theme baut die Beispielseite und übernimmt die passenden
Prüfungen von tshia.ng:

1. Build ohne Warnungen (`--panicOnWarning`), mit der Mindestversion und mit
   der gepinnten Version.
2. Kein JavaScript, keine Inline-Styles, keine externen Ressourcen.
3. Links (htmltest), gültiges HTML (vnu), Barrierefreiheit (pa11y, axe) in
   Hell und Dunkel.
4. Kontrast der Schrift auf dem Startfoto.
5. Größenbudget der Startseite (ohne Foto unter 200 KB).
6. Ein Build mit einer Sprache und einer mit allen Extras aus.
7. Workflows gepinnt, minimale Rechte.

Dieselben Container-Versionen wie in tshia.ng.

## Releases und Pflege

- Versionen nach SemVer als Git-Tags (`v1.0.0`). themes.gohugo.io liest
  Metadaten und Bilder aus dem neuesten Release.
- Ein Bruch in der Konfiguration ist eine neue Hauptversion und steht im
  `CHANGELOG.md`.
- themes.gohugo.io entfernt Themes ohne Update in 18 Monaten. Dependabot
  und das Anheben der Hugo-Version sorgen ohnehin für Releases; trotzdem
  steht im Kalender: mindestens ein Release pro Jahr.

## Einreichung bei themes.gohugo.io

- `theme.toml`: `name = "säksiboii"`, `license`, `licenselink`,
  `description`, `homepage` (Repo), `demosite`, `tags`, `features`,
  `[author]` mit Niklas und tshia.ng.
- `hugo.toml` des Themes mit `[module.hugoVersion]` (`min`, `extended =
  false`). Die Mindestversion bestimmt ein Test; das neue Template-System
  (`layouts/_partials/`, `home.html`) braucht mindestens 0.146.
- README auf Englisch, Bilder darin mit absoluten URLs.
- PR an `gohugoio/hugoThemesSiteBuilder`: Repo-URL alphabetisch in
  `themes.txt`, Commit „Add theme saeksiboii“. Die Netlify-Vorschau muss
  grün sein. Der PR geht erst raus, wenn Niklas ihn freigibt.

## Lizenz

Siehe Frage 2. Fremdes behält seine Bedingungen: Schriften OFL, Icons CC0,
das Foto der Beispielseite nach seiner Lizenz (im README genannt).

## Success Criteria

- [ ] Das Repo `saeksiboii` ist öffentlich, `scripts/check` dort ist grün,
      lokal und in CI.
- [ ] Die Beispielseite baut mit der Mindestversion und der gepinnten
      Version ohne Warnung.
- [ ] Eine neue Seite bekommt mit `theme = "saeksiboii"`, `author`,
      `description` und einem Projekt eine vollständige Startseite, ohne
      Template-Änderung.
- [ ] Jedes Extra lässt sich abschalten, und die Seite baut dann ohne
      Rest (kein leeres Element, keine tote Datei).
- [ ] Eine einsprachige Seite baut ohne Warnung und ohne Sprachumschalter.
- [ ] tshia.ng nutzt das Theme als Submodul; `public/` ist bis auf
      Hash-Pfade gleich wie vorher, `scripts/check` ist grün, die Seite ist
      deployt.
- [ ] `layouts/`, `assets/`, `i18n/` (außer Abweichungen) und
      `static/fonts/` gibt es in tshia.ng nicht mehr.
- [ ] Screenshot und Thumbnail im richtigen Format, README auf Englisch,
      `theme.toml` vollständig, Release `v1.0.0` getaggt.
- [ ] Der PR an themes.gohugo.io ist angenommen und die Seite dort zeigt
      säksiboii.

## Boundaries

- **Immer:** `scripts/check` in beiden Repos vor jedem Commit. Änderungen am
  Design im Theme, nicht in tshia.ng. Jede Option mit Voreinstellung und im
  README beschrieben.
- **Vorher fragen:** neue Extras, eine neue Abhängigkeit, Anheben der
  Mindestversion von Hugo, ein Release mit Bruch (Hauptversion), der PR an
  themes.gohugo.io, jede Veröffentlichung auf dem Server (Demo).
- **Nie:** JavaScript für Besucher, externe Ressourcen, Niklas' Fotos oder
  Texte im Theme oder in der Beispielseite, ein Release, dessen Prüfungen
  rot sind.

## Out of Scope (Deferred)

- Theme-Umschalter, Suche, Kommentare: aus denselben Gründen wie in SPEC.md.
- Farbschemata zur Auswahl („Presets“): erst, wenn jemand danach fragt;
  `custom.css` reicht.
- Hugo-Modul neben dem Submodul: geht später ohne Änderung am Theme.
- Weitere Sprachen als Deutsch und Englisch: per PR von Nutzern.
- Der Tab-Scherz von disable-javascript.org: Er wäre JavaScript und gehört,
  wenn überhaupt, nur in tshia.ng.

## Open Questions

1. **Name:** Anzeigename „säksiboii“, Repo und Pfad `saeksiboii`? Oder
   `saksiboii`? Empfehlung: `saeksiboii`, weil „ae“ die übliche Umschrift ist.
2. **Lizenz:** GPL-3.0-or-later wie tshia.ng oder MIT? GPL ist auf
   themes.gohugo.io erlaubt, verlangt aber, dass weitergegebene Änderungen am
   Theme offen bleiben. MIT ist unter Hugo-Themes üblicher und einfacher für
   Nutzer. Empfehlung: MIT, wenn möglichst viele es nutzen sollen; GPL, wenn
   Änderungen offen bleiben sollen. Das wird ein ADR.
3. **Extras:** Stimmen die Voreinstellungen in der Tabelle? Besonders: Zähler
   aus, Druck-Hinweis an, Terminal-Fassung aus.
4. **Demo-Seite:** unter `saeksiboii.tshia.ng` auf deinem Server (braucht
   einen Eintrag in `infra`) oder über GitHub Pages (kein Server, aber eine
   Ausnahme von „nur eigener Server“)? Empfehlung: dein Server, die Regeln
   für eine statische Seite gibt es dort schon.
5. **Texte der Beispielseite:** Es sind Demo-Texte, nicht deine Seite. Darf
   Claude sie schreiben (neutral, englisch und deutsch), oder schreibst du
   sie?
6. **Projektart „Buch“:** Das Theme nennt die Art `book`. tshia.ng behält
   `buch` mit eigenem i18n-Eintrag oder stellt auf `book` um? Empfehlung:
   umstellen, ein Feld im Front Matter.
7. **Foto der Beispielseite:** ein Foto unter CC0 oder CC BY (z. B. von
   Wikimedia Commons, Lizenz im README) oder ein eigenes von dir, das du
   unter eine freie Lizenz stellst? Unsplash-Fotos haben eine eigene Lizenz,
   die das Weitergeben als Teil eines Themes nicht klar erlaubt.
8. **Pflege:** Bist du einverstanden mit mindestens einem Release im Jahr,
   damit das Theme auf themes.gohugo.io bleibt?
