# Tasks: tshia.ng V1

Plan: [tasks/plan.md](plan.md) · Spec: [SPEC.md](../SPEC.md)

Für jede Task gilt zusätzlich: `scripts/check` läuft grün (sobald es existiert),
die Änderung ist committet und alle sichtbaren Texte kommen aus `i18n/`.

## Phase 1: Fundament

- [x] **Task 1: Gepinnter Hugo-Build mit zweisprachigem Grundgerüst**
  - Was: `scripts/hugo` lädt Hugo 0.170.1 nach `.bin/`, prüft die SHA-256 und
    ruft es auf. `hugo.toml` legt DE unter `/` und EN unter `/en/` an. Es gibt
    ein minimales `baseof`/`home`, das auf beiden Startseiten den Titel zeigt.
    Hier wird auch geprüft, ob die Standardvariante WebP erzeugt.
  - Fertig, wenn: `scripts/hugo build` auf frischem Klon ohne installiertes
    Hugo funktioniert. `public/index.html` und `public/en/index.html`
    existieren. Die Entscheidung Standard oder Extended steht im ADR 0001.
  - Prüfen: `rm -rf .bin public && scripts/hugo build`, falsche Prüfsumme
    eintragen und Abbruch erwarten.
  - Dateien: `scripts/hugo`, `hugo.toml`, `.gitignore`, `layouts/baseof.html`,
    `layouts/home.html`, `content/_index.de.md`, `content/_index.en.md`
  - Größe: M · Abhängig von: –

- [x] **Task 2: `scripts/check` mit den Prüfungen 1 bis 3**
  - Was: baut mit `--panicOnWarning --printI18nWarnings --printPathWarnings`.
    Danach prüft es `public/` auf `<script` (außer `ld+json`), `.js`-Dateien,
    `on*=`-Attribute und externe Ressourcen-URLs.
  - Fertig, wenn: das Skript grün ist und bei einem testweise eingefügten
    `<script>` bzw. externem Stylesheet mit verständlicher Meldung rot wird.
  - Prüfen: Gegenprobe mit absichtlich kaputtem Template, danach zurücknehmen.
  - Dateien: `scripts/check`
  - Größe: S · Abhängig von: 1

- [x] **Task 3: GitHub Actions mit Check und deaktiviertem Deploy**
  - Was: Workflow `site.yml` führt `scripts/check` bei jedem Push und PR aus.
    Der Job `deploy` (rsync über SSH, Ziel aus Secrets) läuft nur auf `main` und
    nur, wenn die Variable `DEPLOY_ENABLED` gesetzt ist.
  - Fertig, wenn: der Push auf `main` einen grünen Check-Lauf hat und der
    Deploy-Job als übersprungen erscheint.
  - Prüfen: `gh run watch`
  - Dateien: `.github/workflows/site.yml`
  - Größe: S · Abhängig von: 2

### Checkpoint A
- [x] Frischer Klon baut ohne lokale Installation
- [x] CI ist grün
- [x] Kurze Rückmeldung an Niklas

## Phase 2: Gerüst und Design-Entscheidung

- [x] **Task 4: Seitenrahmen mit Head, Navigation, Sprachumschalter und Footer**
  - Was: Partials für `head` (Title, Description, Canonical, `hreflang` +
    `x-default`, OG/Twitter), `header` mit Navigation, Sprachumschalter auf die
    übersetzte Seite, `footer` mit Profilen (Signal, Telegram, Codeberg,
    GitHub) und JS-Badge. Dazu `i18n/de.yaml` und `i18n/en.yaml` und minimales
    Basis-CSS über Hugo Pipes.
  - Fertig, wenn: beide Startseiten den vollständigen Head haben, der
    Umschalter zwischen `/` und `/en/` wechselt und der Footer alle vier
    Profile und das Badge zeigt.
  - Prüfen: `scripts/check`, Head von Hand im Quelltext prüfen.
  - Dateien: `layouts/_partials/head.html`, `header.html`, `footer.html`,
    `i18n/de.yaml`, `i18n/en.yaml`, `assets/css/base.css`
  - Größe: M · Abhängig von: 1

- [x] **Task 5: Container-Prüfungen für Links, HTML und Barrierefreiheit**
  - Was: `scripts/check` startet `htmltest`, `vnu` und `pa11y-ci` (axe) als
    gepinnte Container: podman lokal, docker in CI.
  - Fertig, wenn: alle drei auf dem aktuellen Stand grün sind und ein toter
    interner Link, ungültiges HTML und ein fehlender Alt-Text jeweils rot
    werden.
  - Prüfen: Gegenproben wie oben, CI-Lauf grün.
  - Dateien: `scripts/check`, `.htmltest.yml`, `.pa11yci.json`,
    `.github/workflows/site.yml`
  - Größe: M · Abhängig von: 2, 3

- [x] **Task 6: `scripts/check-translations`**
  - Was: Für jede `*.de.md` muss eine `*.en.md` existieren, deren
    `source_hash` dem SHA-256 der deutschen Datei entspricht. Das Skript
    meldet fehlende und veraltete Übersetzungen. `scripts/check` ruft es auf.
  - Fertig, wenn: eine fehlende EN-Datei und ein geändertes DE-Original jeweils
    gemeldet werden und der saubere Stand grün ist.
  - Prüfen: Gegenproben mit `content/_index.*`.
  - Dateien: `scripts/check-translations`, `scripts/check`,
    `content/_index.en.md`
  - Größe: S · Abhängig von: 2

- [x] **Task 7: Design-Entwurf zur Entscheidung**
  - Was: zwei bis drei klar unterschiedliche Richtungen für „positive
    Aggressivität mit Pixel-Akzent“, als Mockup von Startseite und
    Projektkarte. Jede Richtung umfasst Farben (hell/dunkel), Schriften (mit
    Lizenz und Größe) und Layout-Idee. Niklas wählt eine Richtung, die als ADR
    0002 festgehalten wird.
  - Fertig, wenn: Niklas sich entschieden hat und ADR 0002 committet ist.
  - Prüfen: Kontraste der gewählten Palette nach WCAG AA nachgerechnet.
  - Dateien: `docs/adr/0002-design.md` (Mockups als Artifact, nicht im Repo)
  - Größe: M · Abhängig von: –

### Checkpoint B
- [x] `scripts/check` mit allen sieben Prüfungen grün, lokal und in CI
- [x] Designrichtung entschieden
- [x] Review mit Niklas

## Phase 3: Inhalte

- [x] **Task 8: Einfache Seiten übernehmen und übersetzen (Werkzeuge zuerst)**
  - Was: Template für Einzelseiten. Werkzeuge, Jetzt, Impressum und
    Datenschutz werden aus dem Zola-Repo übernommen und ins Englische
    übersetzt (Rechtstexte mit Hinweis auf die verbindliche deutsche Fassung).
    **Die Werkzeuge-Übersetzung zeige ich Niklas zuerst**, die übrigen erst
    nach seinem Okay zum Ton.
  - Fertig, wenn: alle vier Seiten in beiden Sprachen unter den URLs aus der
    Spec liegen, Niklas den Ton abgenickt hat und `check-translations` grün ist.
  - Prüfen: `scripts/check`, Seiten im Browser.
  - Dateien: `layouts/page.html`, `content/{werkzeuge,jetzt,impressum,datenschutz}/index.{de,en}.md`
  - Größe: M · Abhängig von: 4, 6

- [x] **Task 9: Projekte: Übersicht, Projektseite, Bild-Partial, Stickler**
  - Was: Templates für `/projekte/`, gruppiert nach `kind` und sortiert nach
    `weight`, und für die Projektseite. Dazu das Partial `image` (WebP,
    `srcset`, Breite und Höhe, Nearest-Neighbor für Pixel-Grafiken) und das
    Projekt Stickler in DE und EN.
  - Fertig, wenn: Stickler in der Übersicht und als eigene Seite erscheint,
    eine neue Art nur einen i18n-Eintrag braucht und Bilder mit `srcset`
    ausgeliefert werden.
  - Prüfen: `scripts/check`, Testprojekt anlegen und wieder löschen, ohne
    `layouts/` anzufassen.
  - Dateien: `layouts/projekte/section.html`, `page.html`,
    `layouts/_partials/project-card.html`, `image.html`,
    `content/projekte/stickler/index.{de,en}.md`
  - Größe: M · Abhängig von: 4 · Braucht von Niklas: Stickler-Texte, Links, Icon
  - Abgenommen 2026-11-19. Dazu kamen
    `_partials/projects.html` (Reihenfolge, Abbruch bei zwei `highlight`) und
    `project-meta.html`.

- [x] **Task 10: Buch als Projekt mit Platzhalter**
  - Was: „Menschen halten für Anfänger“ wird mit Cover aus dem Zola-Repo,
    Platzhaltertext und Status `in-arbeit` angelegt. Links sind ausgeblendet,
    solange keine existieren.
  - Fertig, wenn: das Buch in der Übersicht unter „Bücher“ steht und keine
    `example.org`-Links mehr vorkommen.
  - Prüfen: `scripts/check`, `grep -r example.org public/` ist leer.
  - Dateien: `content/projekte/menschen-halten-fuer-anfaenger/{index.de.md,index.en.md,cover.webp}`
  - Stand 2026-11-19: angelegt ohne Cover (Niklas hat noch keins) und ohne
    Links. Einzeiler aus dem README des Buch-Repos, Text ist `[DEIN TEXT]`.
  - Größe: S · Abhängig von: 9

- [x] **Task 11: Blog mit Liste, Post, RSS und Kaomojis**
  - Was: Blogliste, Post mit Datum und Lesezeit, RSS je Sprache. Das Partial
    `kaomoji` wählt deterministisch pro Seite aus `data/kaomoji.yaml` und
    erscheint am Ende jedes Posts. Der Intro-Text der alten Blogseite wird
    übernommen. Es gibt einen echten ersten Post oder, falls keiner da ist,
    einen leeren Zustand mit Kaomoji.
  - Fertig, wenn: RSS unter `/blog/index.xml` und `/en/blog/index.xml` valide
    ist und dieselbe Seite bei jedem Build dasselbe Kaomoji zeigt.
  - Prüfen: `scripts/check`, zwei Builds vergleichen, Feed validieren.
  - Dateien: `layouts/blog/list.html`, `single.html`,
    `layouts/_partials/kaomoji.html`, `data/kaomoji.yaml`,
    `content/blog/_index.{de,en}.md`
  - Abgenommen 2026-11-19. Gebaut als `layouts/blog/section.html`, `page.html`,
    eigenes `section.rss.xml`). Teaser und Tags aus SPEC-design-r3 (6, 7) sind
    gleich mit drin, Tag-Seiten über `layouts/term.html`. Es gibt noch keinen
    Post, die Liste zeigt den leeren Zustand. Mit einem Testpost geprüft und
    ihn wieder gelöscht.
  - Größe: M · Abhängig von: 4, 6

- [x] **Task 12: Startseite, 404 und Metadaten für Suchmaschinen**
  - Was: Die Startseite bekommt Foto-Platzhalter, Kurzvorstellung (aus dem
    alten Aloha-Text), Projekte mit `featured` und die neuesten Posts. Dazu
    JSON-LD `Person` mit `sameAs`, 404 in beiden Sprachen mit Kaomoji,
    `robots.txt` und `sitemap.xml` mit beiden Sprachen.
  - Fertig, wenn: das JSON-LD im Rich-Results-Test fehlerfrei ist, die 404
    unter `/404.html` und `/en/404.html` liegt und die Sitemap alle Seiten
    beider Sprachen enthält.
  - Prüfen: `scripts/check`, JSON-LD manuell im Validator.
  - Dateien: `layouts/home.html`, `layouts/404.html`,
    `layouts/_partials/jsonld.html`, `content/_index.{de,en}.md`,
    `layouts/robots.txt`
  - Größe: M · Abhängig von: 9, 11
  - Abgenommen 2026-11-19. Statt Platzhalter
    gibt es schon das echte Startfoto (srcset bis 2400 px, größte Stufe
    114 KB). Kurzvorstellung aus dem Aloha-Text; „Mein neuestes Buch“ und
    „Was bei mir abgeht“ ersetzen die Projekt-Karten und der Jetzt-Link im
    Foto. Der Rich-Results-Test entfällt (Niklas, 2026-12-01): Er prüft nur
    Typen mit besonderen Suchergebnissen, `Person` gehört nicht dazu.

### Checkpoint C
- [x] Alle Seiten aus der Spec existieren in beiden Sprachen
- [x] Neues Projekt und neuer Post ohne Änderung an `layouts/` möglich
- [x] Review mit Niklas (2026-11-19)

## Phase 4: Design umsetzen

- [x] **Task 13: Design-Tokens, Typografie und Dark Mode**
  - Was: Farben, Abstände und Schriften aus ADR 0002 werden als Custom
    Properties angelegt. Die Schriften sind selbst gehostet und gesubsettet.
    Dark Mode über `prefers-color-scheme`, Fokus-Stile, `prefers-reduced-motion`.
  - Fertig, wenn: Hell und Dunkel WCAG AA bestehen (pa11y grün) und keine
    externe Ressource geladen wird.
  - Prüfen: `scripts/check`, Sichtprüfung in beiden Modi.
  - Dateien: `assets/css/tokens.css`, `base.css`, `static/fonts/*`
  - Größe: M · Abhängig von: 7, 8
  - Stand 2026-11-19: zusammen mit Task 14 gebaut. Schriften von Fontsource
    (Latin-Subset, OFL), `assets/css/fonts.css`.

- [x] **Task 14: Layout und Komponenten im neuen Stil**
  - Was: Header, Startseite, Projektkarten, Projektseite, Blogliste und Post im
    gewählten Stil, mobil zuerst.
  - Fertig, wenn: alle Seitentypen bei 360 px und bei 1440 px dem Entwurf
    entsprechen und es keinen horizontalen Scroll gibt.
  - Prüfen: `scripts/check`, Screenshots mobil und Desktop für Niklas.
  - Dateien: `assets/css/layout.css`, `components.css`, gegebenenfalls kleine
    Markup-Anpassungen in `layouts/`
  - Größe: M · Abhängig von: 13, 12
  - Abgenommen 2026-11-19. Mobil füllt das
    Foto den Bildschirm (Niklas' Änderung). Neuer Prüfschritt 8 in
    `scripts/check` für den Kontrast auf dem Foto.
  - Nach Niklas' erster Durchsicht (2026-11-19): Figtree für Fließtext
    (ADR 0004), Abstände um Überschriften, Fuß aufgeräumt (Unterstrich in
    Textfarbe), Pfeil an Links nach außen. Der Pfeil ist nur in Chromium geprüft, nicht in Firefox.

- [x] **Task 15: Pixel-Akzente** (entfällt, SPEC-design-r3.md Punkt 5: keine Pixel-Icons und kein Pixel-Avatar)
  - Was: Pixel-Icons für Projektarten, Navigation und Profile (als SVG oder
    PNG mit `image-rendering: pixelated`) und ein Platz für das Avatar mit
    Platzhalter.
  - Fertig, wenn: die Icons scharf in 1x und 2x erscheinen und das Avatar
    später nur durch Austausch einer Datei kommt.
  - Prüfen: `scripts/check`, Sichtprüfung auf HiDPI.
  - Dateien: `assets/img/pixel/*`, `layouts/_partials/icon.html`,
    `assets/css/components.css`
  - Größe: M · Abhängig von: 14

### Checkpoint D
- [x] Die Seite sieht aus wie entschieden, in Hell und Dunkel
- [x] Review mit Niklas (2026-11-19)

## Phase 5: Abnahme

- [x] **Task 16: Größenbudget, Lighthouse und Weiterleitungsliste**
  - Was: `scripts/check` prüft, dass die Startseite einschließlich Ressourcen
    unter 200 KB bleibt. Lighthouse läuft mobil auf Start, Projekte und einem
    Post. Die Weiterleitungen alter URLs (`/now/`, `/tools/`, `/book/`)
    kommen als Liste nach `docs/redirects.md`, als Eingabe für die
    Server-Spec.
  - Fertig, wenn: alle Erfolgskriterien der Spec abgehakt sind, außer dem
    Deployment.
  - Prüfen: Lighthouse-Berichte (4×100), `scripts/check`.
  - Dateien: `scripts/check`, `docs/redirects.md`
  - Größe: S · Abhängig von: 15
  - Stand 2026-11-19: gebaut. Budget nach SPEC-design-r3 als Prüfung 9
    (`scripts/lib/page_weight.js`): Start mobil 190 KB mit Foto, 110 KB ohne.
    `scripts/lighthouse` (Lighthouse 13.6.0 im Container): 4×100 auf Start,
    Projekte und einem Testpost. Dabei gefunden und behoben: Favicon fehlte
    (vorläufiges „N“ auf Orange), Vorschaubild fehlte auf den meisten Seiten
    (jetzt Startfoto als Rückfall, JPEG). Tastaturbedienung hat Niklas von
    Hand geprüft (2026-11-19). Offen in SPEC.md: alte URLs leiten erst mit
    dem Server weiter.

- [x] **Task 17: Sicherheit im Repo nach SPEC.md, „Sicherheit“**
  - Was: Actions auf Commit-SHAs pinnen, minimale `permissions`, Dependabot
    für Actions und npm, `security.txt` (Kontakt von Niklas), und
    `docs/security-headers.md` mit den Headern aus der Spec als Eingabe für
    die Server-Spec. `scripts/check` prüft, dass keine Action per Tag
    eingebunden ist.
  - Fertig, wenn: alle Punkte unter „Im Repo“ erfüllt sind und die Header
    für die Server-Spec feststehen.
  - Prüfen: `scripts/check`, Durchsicht der Workflows.
  - Dateien: `.github/workflows/site.yml`, `.github/dependabot.yml`,
    `static/.well-known/security.txt`, `docs/security-headers.md`
  - Größe: S · Abhängig von: 3 · Braucht von Niklas: Kontakt für security.txt
  - Stand 2026-11-19: gebaut. Actions waren schon gepinnt und `permissions`
    gesetzt, neu ist die Prüfung 10 dafür (`scripts/lib/check_workflows.py`)
    und für `security.txt` (Kontakt `spam@tshia.ng`, läuft am 2027-11-01 ab,
    die Prüfung wird 30 Tage vorher rot). Dazu Dependabot (Actions, npm in
    `tools/pa11y` und `tools/lighthouse`, eine Woche Wartezeit),
    `docs/security-headers.md`, und Prüfung 2 lehnt jetzt auch Inline-Styles
    und `target="_blank"` ohne `rel="noopener"` ab.

### Checkpoint E
- [x] Alle Success Criteria aus SPEC.md erfüllt (Deployment folgt mit der Server-Spec).
      Offen bleibt nur „Die alten URLs leiten weiter“, das geht erst mit dem Server.
- [x] Freigabe durch Niklas (2026-11-19)

## Nach V1

- [ ] **Theme säksiboii herauslösen und bei themes.gohugo.io einreichen**
      (entschieden: Niklas, 2026-12-01)
  - Was: `layouts/`, `assets/`, `i18n/`, `data/` und die Schriften als
    eigenständiges Theme im Repo `niklastshiang/saeksiboii` (GPL, ADR 0007),
    mit Beispielseite auf GitHub Pages; tshia.ng bindet es als Submodul ein.
  - Spec: [SPEC-theme.md](../SPEC-theme.md). Name `saeksiboii` ist in der
    Liste von themes.gohugo.io frei (geprüft 2026-12-01).
  - Plan: [theme-plan.md](theme-plan.md), Tasks:
    [theme-todo.md](theme-todo.md) (13 Tasks in fünf Phasen).

- [ ] **Demo von säksiboii auf den eigenen Server, wie Stickler**
      (gewünscht: Niklas, 2026-12-01)
  - Was: Die Demo zieht von GitHub Pages nach
    `https://saeksiboii.tshia.ng`, so wie `stickler.tshia.ng`.
  - Im Repo `infra` (andere Session, Niklas informieren): DNS-Eintrag,
    Caddy-Site mit TLS und denselben Sicherheits-Headern, Deploy-Zugang
    für das Theme-Repo.
  - Im Theme-Repo: `baseURL` in `exampleSite/hugo.toml`, Deploy per rsync
    statt Pages im Workflow (wie `site.yml` hier), `demosite` in
    `theme.toml`, Links in README und Kolophon, `scripts/check` baut die
    Demo dann ohne Unterpfad (`public/saeksiboii/` → `public/`). Danach
    Pages abschalten und ein neues Release, damit themes.gohugo.io die
    neue Adresse liest.
  - Offen: vor oder nach der Einreichung bei themes.gohugo.io (Task 13)?
    Davor spart ein Release mit Adresswechsel.
