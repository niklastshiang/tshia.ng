# Spec: tshia.ng — V1

Status: freigegeben am 2026-11-18. Am 2026-11-19 ist das Design R3
eingearbeitet ([ADR 0002](docs/adr/0002-design-r3.md),
[ADR 0003](docs/adr/0003-hell-und-dunkel.md),
[ADR 0004](docs/adr/0004-figtree-fuer-fliesstext.md)); die Änderungs-Spec
dazu liegt als Archiv in [SPEC-design-r3.md](SPEC-design-r3.md). Es gilt
diese Datei.
Grundlagen: [docs/intent/website.md](docs/intent/website.md),
[ADR 0001](docs/adr/0001-hugo-als-static-site-generator.md).

## Annahmen

1. Gehostet wird auf einem eigenen Webserver, den Niklas noch anlegt. Er
   liefert nur statische Dateien aus `public/` aus. Deployt wird automatisch
   von GitHub aus. Das Aufsetzen des Servers bekommt eine eigene Spec.
2. Deutsch ist die Hauptsprache und liegt unter `/`. Englisch liegt unter `/en/`.
3. Es gibt keinen Theme-Umschalter. Hell und Dunkel folgen der
   Systemeinstellung (`prefers-color-scheme`), denn ein dauerhafter Umschalter
   bräuchte JS oder Cookies. Dunkel ist das Leitschema: Ohne Angabe des
   Systems ist die Seite dunkel.
4. Schriften werden selbst gehostet. Es gibt keine Requests an Google Fonts
   oder ein CDN.
5. Die alten Inhalte aus `Website/zola/testing/content` werden übernommen, außer
   dem Testpost `zzz-code.md`.

## Objective

tshia.ng ist Niklas' Visitenkarte im Netz. Die Besucher kommen über ein Projekt
(App, Buch) oder über eine Suche nach seinem Namen. Sie sollen in wenigen
Sekunden sehen, wer er ist, und dann ein weiteres Projekt anklicken. Das Blog
ist Beiwerk.

### User Stories

- Wer **Niklas' Namen sucht**, findet tshia.ng oben in den Ergebnissen. Er sieht
  auf der Startseite ein Foto, einen Satz dazu, wer Niklas ist, und seine
  Projekte.
- Wer **über eine App oder ein Buch kommt**, landet auf einer Projektseite. Dort
  findet er Beschreibung, Bilder und Links (Store, Kaufen, Website) und von da
  aus weitere Projekte.
- Wer **einen Link teilt**, bekommt in Messengern und sozialen Netzen eine
  saubere Vorschau mit Titel, Beschreibung und Bild.
- Wer **Englisch spricht**, kann auf jeder Seite zur englischen Fassung
  wechseln, und umgekehrt.
- **Niklas** legt eine Markdown-Datei an, und ein neuer Blogpost oder ein neues
  Projekt erscheint. Templates muss er dafür nicht anfassen.

### Seiten

| Seite | DE | EN | Inhalt |
|---|---|---|---|
| Start | `/` | `/en/` | Ausgewählte Projekte nach Art; als Option Bannerbild und neueste Posts |
| Projekte | `/projekte/` | `/en/projects/` | Übersicht aller Projekte, gruppiert nach Art (Apps, Bücher) |
| Projekt | `/projekte/<slug>/` | `/en/projects/<slug>/` | Beschreibung, Bilder, Links, Status |
| Blog | `/blog/` | `/en/blog/` | Liste der Posts, neueste zuerst, mit Datum, Teaser und Tags |
| Blogpost | `/blog/<slug>/` | `/en/blog/<slug>/` | Text, Datum, Lesezeit, Tags |
| Tag | `/tags/<tag>/` | `/en/tags/<tag>/` | Die Posts mit diesem Tag |
| Jetzt | `/jetzt/` | `/en/now/` | Was gerade läuft |
| Werkzeuge | `/werkzeuge/` | `/en/tools/` | Bestehende Tools-Seite |
| Impressum | `/impressum/` | `/en/legal-notice/` | Pflichtangaben |
| Datenschutz | `/datenschutz/` | `/en/privacy/` | Datenschutzerklärung |
| 404 | `/404.html` | `/en/404.html` | Mit Kaomoji |

Die alten Zola-URLs (`/now/`, `/tools/`, `/book/`) leiten per Server-Redirect
auf die neuen weiter.

### Startseite

Die Startseite zeigt die Projekte mit `featured`, gruppiert nach Art (Apps,
Bücher), jedes als breite Karte. Die Arten sind auch die Navigation im Kopf,
der Name steht dort klein. Der Fuß trägt den Satz `about` aus
`content/_index.*.md` ([ADR 0011](docs/adr/0011-projekte-zuerst.md)).

Zwei Teile sind Optionen in `hugo.toml` und seit 2026-12-28 aus:

- **Bannerbild** (`params.banner`): ein Foto über den ganzen Bildschirm
  (`hero` im Front Matter von `content/_index.*.md`), darauf Name und
  Sprunglinks, darunter die Kurzvorstellung (der Markdown-Text).
- **Blog** (letzter `[[cascade]]`-Block): die neuesten Posts, die Blog-Seiten,
  Tags und Feeds samt allen Links darauf.

### Projekte

Jedes Projekt ist ein Page Bundle mit diesem Front Matter:

```yaml
---
title: "Menschen halten für Anfänger"
kind: book            # app | book | website
status: published     # in-progress | published | discontinued
year: 2025
summary: "Ein Satz für Karte und Vorschau."
cover: cover.webp     # liegt im Bundle
weight: 10            # Reihenfolge in der Übersicht, kleiner = weiter vorn
featured: true        # erscheint auf der Startseite
highlight: true       # höchstens ein Projekt: erste Karte, orange, „Neu!“
links:
  - label: "Kaufen"
    url: "https://..."
---
```

Die Übersicht zeigt Karten mit Cover oder Icon, Titel, Einzeiler, Art und
Status. Gruppiert wird nach `kind`, sortiert nach `weight`. Eine neue Art (z. B.
`spiel`) lässt sich hinzufügen, ohne die Templates umzubauen. Dafür kommt nur
ein Eintrag in `i18n/` dazu.

Das Projekt mit `highlight: true` erscheint als erste Karte, in Orange und mit
dem Abzeichen „Neu!“. Haben zwei Projekte `highlight`, bricht der Build mit
einer Fehlermeldung ab. Ist kein Projekt hervorgehoben (etwa weil es noch
Entwurf ist), stehen alle Karten gleich da, nach `weight`. `featured` bestimmt
unabhängig davon, was auf die Startseite kommt. Die Karte zeigt nur die Links
mit `card: true`, wenn es welche gibt, sonst alle. `card_image` (Bild des
Projekts) gibt der Karte ein Bild, das ganz zu sehen ist, mit runden Ecken,
statt auf 10:7 beschnitten.

Ein Projekt kann seine Seite zur Produktseite machen, wie stickler.tshia.ng:
ein optionales `landing:` im Front Matter (jede Sprachdatei hat ihres). Ohne
`landing:` bleibt die Seite, wie sie war. Die Teile sind alle optional und
stehen in dieser Reihenfolge: Kopf (`badge`, `headline` als h1, `lead`,
`buttons`, `facts`, `hero` mit einem Bild, `image` und `dark`, oder drei
Handybildern, `phones`), `features` (Karten), `steps` (nummeriert, Text neben
Bild), `results` (große Zahlen), `needs` (Bezeichnung und Wert), dann die
`gallery`, `statement` (zentrierter Satz) und `get` (Download-Zeilen, die erste
in der Projektfarbe), danach der Markdown-Text (darf fehlen) und die Links. Der Kopf steht
linksbündig, nichts wirft Schatten. Ein Link mit `page: false` steht nicht unter dem
Text (die Seite bietet ihn schon in den Teilen an), die Karte behält ihn mit
`card: true`; ein Link mit `ref:` statt `url:` zeigt auf eine Seite der Site
(fehlt sie, bricht der Build ab). Die Abschnitte liegen
in Bändern über die volle Breite; `colors:` färbt sie mit. Unbekannte oder
fehlende Schlüssel und Bilder, die nicht im Bundle liegen, brechen den Build ab.
Der Aufbau und alle Schlüssel stehen in der README des Themes ("Landing parts").

Ein Buch (`kind: book`) bekommt eine eigene Seite: Kopf mit Cover, dann
Leseprobe, Klappentext (der Markdown-Text), Leserstimmen, Shops und Buchdaten.
Alles außer dem Kopf ist optional und steht unter `book:` im Front Matter
(README des Themes, "Books"). Leserstimmen nur von echten Lesern, mit dem
Hinweis, ob und wie sie geprüft werden (`voices_note`).

`story:` nennt den Blogpost zu einem Projekt: Ist das Blog an, verlinkt die
Projektseite ihn, sonst trägt sie seinen Text selbst.

### Blog

Seit 2026-12-28 ausgeblendet (ADR 0011). Das Folgende gilt, wenn es an ist.

- Jeder Post zeigt in Listen unter dem Titel einen Teaser aus `description`
  im Front Matter, ersatzweise Hugos `.Summary`.
- Tags stehen im Front-Matter-Feld `tags`. Jeder Post zeigt seine Tags als
  Links, und jeder Tag hat eine eigene Seite pro Sprache mit den Posts dieser
  Sprache. Tags werden nicht übersetzt, sie sind kurze Schlagwörter in
  Kleinbuchstaben. Es gibt keine Übersicht aller Tags und keinen Feed pro
  Tag, der Blog-Feed reicht.
- Bilder im Text kommen über den Shortcode `figure` und laufen damit durch
  Hugos Bildverarbeitung.

### Übersetzung

- Niklas schreibt `index.de.md`. Claude legt `index.en.md` im selben Ordner an
  und trifft dabei Niklas' Ton: locker, Wortspiele, Kaomojis bleiben erhalten.
- `index.en.md` trägt im Front Matter `source_hash`, das ist der SHA-256 des
  deutschen Originals zum Zeitpunkt der Übersetzung.
- `scripts/check-translations` meldet jede Seite, deren Übersetzung fehlt oder
  deren Original sich seitdem geändert hat.
- UI-Texte (Navigation, „Weiterlesen“, Statusnamen) liegen in `i18n/de.yaml`
  und `i18n/en.yaml`.
- Impressum und Datenschutz auf Englisch bekommen den Hinweis, dass die
  deutsche Fassung verbindlich ist.

### Design

Der Look ist entschieden: Design R3. Die Einzelheiten und Begründungen stehen
in ADR 0002 (Layout, dunkle Farben), ADR 0003 (helle Farben) und ADR 0004
(Schrift für Fließtext).

- **Haltung:** positive Aggressivität. Große, fette Typo, harte Kontraste,
  selbstbewusste Sprache. Der erste Bildschirm gehört den Projekten, das Foto
  mit dem Namen ist eine Option (ADR 0011).
- **Hell und Dunkel** sind gleichwertig, das helle Schema ist keine bloße
  Invertierung. Orange ist der einzige Akzent. Das Vollbild-Foto und die
  orange „Neu!“-Karte sehen in beiden Schemata gleich aus.
- **Schriften**, selbst gehostet als WOFF2 im Latin-Subset: Unbounded (500,
  800) für Überschriften, Navigation, Buttons und Kartentitel, Figtree (400,
  400 kursiv, 700) für Fließtext, Space Mono (400) für Kleinkram
  ([ADR 0006](docs/adr/0006-space-mono-fuer-kleinkram.md)).
- **Kleinkram** wie Status, Datum, Tags, „Neu!“ und Kaomojis steht in Space
  Mono. Pixel-Art gibt es nicht mehr: Pixel-Avatar, Pixel-Icons und seit
  2026-12-01 auch die Pixel-Schrift entfallen.
- **Karten:** Projekte und Blogposts erscheinen als Flächen mit runden Ecken,
  ohne Schatten.
- **Fotos** werden von Hugo in mehrere Größen gerechnet (`srcset`) und als
  WebP ausgeliefert. Das Startfoto wird mit `fetchpriority="high"` geladen und
  hat feste Maße, damit nichts springt.
- **Links nach außen** tragen einen kleinen Pfeil.
- **Easter Eggs:**
  - Im Footer ein Badge: „Diese Seite läuft ohne JavaScript. Deine auch?“ mit
    Link auf disable-javascript.org, dahinter die Katze `/ᐠ. .ᐟ\ฅ` (fest, nicht
    aus der Liste; Niklas, 2026-11-29).
  - Kaomojis an festen Stellen: 404, Ende eines Posts, leere Zustände. Aus einer
    Liste in `data/kaomoji.yaml`, deterministisch pro Seite gewählt (gleiche
    Seite, gleiches Kaomoji).
- **Bewegung:** höchstens dezent und nur ohne `prefers-reduced-motion`.

## Tech Stack

- **Hugo 0.170.1**, gepinnt. Ob Standard oder Extended, wird beim Aufsetzen
  geprüft (siehe ADR 0001). Ein Theme und ein Hugo-Modul gibt es nicht, alle
  Layouts liegen im Repo.
- **CSS:** einfaches CSS, gebündelt und minifiziert über Hugo Pipes
  (`resources.Concat`, `minify`, `fingerprint`). Kein Sass, kein PostCSS, kein
  Tailwind.
- **Kein JavaScript**, auch nicht für Syntax-Highlighting. Code wird zur
  Buildzeit von Chroma eingefärbt.
- **Hugo-Binary:** `scripts/hugo` lädt beim ersten Aufruf die gepinnte Version
  von GitHub nach `.bin/` (gitignored), prüft die SHA-256-Prüfsumme und ruft
  sie dann auf. So hängt der Build nicht davon ab, was im System installiert
  ist (Fedora Atomic).

## Commands

```sh
scripts/hugo server              # Entwicklung, http://localhost:1313
scripts/hugo build --gc --minify # Produktion nach public/
scripts/check                    # alle Prüfungen (siehe Testing Strategy)
scripts/check-translations       # nur Übersetzungsstand
```

## Project Structure

```
content/
  _index.de.md, _index.en.md, hero.jpg (Startfoto)
  projekte/<slug>/index.de.md, index.en.md, Bilder des Projekts
  blog/<slug>/index.de.md, index.en.md, Bilder des Posts
  jetzt/, werkzeuge/, impressum/, datenschutz/
themes/saeksiboii/  → das Design als Theme, Git-Submodul auf einen Release-Tag
                      von niklastshiang/saeksiboii (SPEC-theme.md):
  layouts/          → alle Templates (baseof, home, page, Sektionen, Partials,
                      Shortcodes)
  assets/css/       → CSS, von Hugo gebündelt
  i18n/de.yaml, en.yaml
  data/kaomoji.yaml, icons.yaml
  static/fonts/     → Schriften mit OFL-Texten
  hugo.toml         → Taxonomien, Medientypen, Ausgabeformate des Themes
static/             → Dateien der Seite, die unverändert ausgeliefert werden
                      (Favicon, security.txt)
scripts/            → hugo, check, check-translations, lighthouse, lib/
tools/              → pa11y und Lighthouse für die Prüfungen, nicht Teil der Seite
docs/adr/, docs/intent/, docs/redirects.md, docs/security-headers.md
hugo.toml
SPEC.md
```

Pfade wie `layouts/…`, `assets/…`, `i18n/…` und `data/…` in dieser Spec
liegen seit dem Umzug ins Theme (2026-12-01) unter `themes/saeksiboii/`, seit
Task 12 der Theme-Planung im eigenen Repo des Themes.

Für die Mehrsprachigkeit nutzen wir Dateinamen-Suffixe (`.de.md` / `.en.md`) und
keine getrennten Content-Ordner pro Sprache. So liegen Original und Übersetzung
nebeneinander, und `check-translations` findet fehlende Übersetzungen einfach.
Bilder liegen als Page Resources neben dem Text, zu dem sie gehören.
Übersetzte URLs bekommen `slug` im Front Matter der englischen Datei.

## Code Style

```go-html-template
{{/* layouts/_partials/project-card.html — eine Karte in der Projektübersicht */}}
<article class="project-card" data-kind="{{ .Params.kind }}">
  <a href="{{ .RelPermalink }}">
    {{ with .Resources.GetMatch .Params.cover }}
      {{ $img := .Process "resize 480x webp" }}
      <img src="{{ $img.RelPermalink }}" width="{{ $img.Width }}"
           height="{{ $img.Height }}" alt="" loading="lazy">
    {{ end }}
    <h3>{{ .Title }}</h3>
  </a>
  <p>{{ .Params.summary }}</p>
  <p class="status">{{ T (printf "status.%s" .Params.status) }}</p>
</article>
```

- Kommentare in Templates und CSS auf Englisch, Inhalte auf Deutsch und
  Englisch. Das ist die Konvention aus dem alten Repo.
- Semantisches HTML zuerst (`header`, `nav`, `main`, `article`, `footer`).
  Klassen nur, wo das Element allein nicht reicht.
- Jeder sichtbare Text in Templates kommt aus `i18n/`, nichts ist hart kodiert.
- CSS mit Custom Properties für Farben und Abstände, definiert in `:root` für
  das dunkle Schema. Das helle Schema überschreibt nur die Farben.
- Dekorative Bilder bekommen `alt=""`, inhaltliche einen echten Alt-Text aus dem
  Front Matter.

## Testing Strategy

`scripts/check` baut die Seite und bricht ab, wenn eine dieser Prüfungen
fehlschlägt:

1. **Build ohne Warnungen:** `hugo build --panicOnWarning --printI18nWarnings
   --printPathWarnings`. Damit fallen auch fehlende i18n-Schlüssel und
   Deprecations auf.
2. **Kein JavaScript:** Es gibt kein `<script` außer `application/ld+json`,
   keine `.js`-Datei und keine `on*=`-Attribute in `public/`. Wegen der
   geplanten Content-Security-Policy gibt es auch kein `<style>` und kein
   `style=`.
3. **Keine externen Requests:** `src`- und `href`-Attribute für Ressourcen
   (`img`, `link rel=stylesheet`, `font`) zeigen nur auf die eigene Domain.
4. **Übersetzungen:** `check-translations` meldet nichts.
5. **Links:** Alle internen Links und Anker lösen auf. Externe Links werden
   nur bei Bedarf geprüft, weil manche Shops Bots blockieren.
6. **HTML valide:** Prüfung mit einem HTML-Validator.
7. **Barrierefreiheit:** automatischer Check auf Kontraste, Alt-Texte, Labels
   und Überschriftenhierarchie, in Hell und Dunkel.
8. **Kontrast auf dem Foto** (nur mit Bannerbild)**:** Text auf dem Startfoto kann axe nicht messen.
   `scripts/lib/photo_contrast.js` misst ihn gegen die echten Pixel (Desktop
   und Handy, hell und dunkel), pa11y lässt diese Elemente aus.
9. **Größenbudget:** Die Startseite wird in einem Browser geladen und das
   Übertragene gerechnet: ohne Foto unter 200 KB, auf dem Handy insgesamt
   höchstens 350 KB, größte Stufe des Fotos höchstens 250 KB.
10. **Sicherheit im Repo:** Jede GitHub Action ist auf einen Commit-SHA
    gepinnt, jeder Workflow setzt `permissions`, und `security.txt` ist gültig
    und läuft nicht in den nächsten 30 Tagen ab.

Die Werkzeuge für 5 bis 9 laufen als Container über podman (lokal) bzw.
docker (CI). Im System wird nichts installiert, und jedes Image ist auf eine
Version gepinnt:

- 5: `htmltest` (Link-Checker, Go)
- 6: Nu HTML Checker (`vnu`, der Validator des W3C)
- 7: `pa11y-ci` mit axe
- 8 und 9: Puppeteer aus demselben Image wie 7

### CI und Deployment

GitHub Actions führt bei jedem Push `scripts/check` aus. Auf `main` folgt
danach ein Deploy-Job, der `public/` per rsync über SSH auf den Webserver
schiebt. Der SSH-Schlüssel liegt als GitHub Secret. Bis der Server existiert,
bleibt der Deploy-Job deaktiviert, der Check-Job läuft trotzdem.

Manuell vor jedem größeren Release: Lighthouse auf Start, Projektübersicht und
einem Blogpost, mobil, mit `scripts/lighthouse`.

## Sicherheit

Niklas' Vorgabe (2026-11-19): Alle relevanten Spezifikationen werden nach
Best Practices erfüllt. Die Seite ist statisch und ohne JavaScript, die
Angriffsfläche liegt deshalb vor allem bei Server, Auslieferung und
Lieferkette.

**Auslieferung** (umgesetzt mit der Server-Spec, geprüft vor dem ersten
Deploy, Ziel A+ bei securityheaders.com und Mozilla HTTP Observatory):

- Nur HTTPS mit TLS 1.2 und 1.3 nach dem Mozilla-Profil „intermediate“, HTTP
  leitet auf HTTPS um. HSTS mit `max-age` von mindestens einem Jahr,
  `includeSubDomains` und `preload`, danach Eintrag in die HSTS-Preload-Liste.
- `Content-Security-Policy` streng: `default-src 'none'; style-src 'self';
  img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none';
  frame-ancestors 'none'`. Kein `unsafe-inline`, kein Skript erlaubt.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy:
  strict-origin-when-cross-origin`, `Permissions-Policy` mit allen Funktionen
  aus, `Cross-Origin-Opener-Policy: same-origin`,
  `Cross-Origin-Resource-Policy: same-origin`.
- `/.well-known/security.txt` nach RFC 9116 mit Kontakt und Ablaufdatum.
- Keine Server-Banner mit Versionen, kein Directory Listing.

**Im Repo** (Teil von V1):

- Kein JavaScript und keine fremden Ressourcen, wie bisher von
  `scripts/check` geprüft. Stylesheets mit Subresource Integrity.
- Externe Links, die neue Fenster öffnen, bekommen `rel="noopener"`.
- Lieferkette: Hugo mit Prüfsumme, Container-Images per Digest, GitHub
  Actions auf Commit-SHAs gepinnt, Dependabot für Actions und npm in
  `tools/pa11y` und `tools/lighthouse`. Workflows mit minimalen `permissions`.
- Deploy-Schlüssel nur als GitHub Secret, auf dem Server auf rsync in das
  Webverzeichnis beschränkt. Keine Geheimnisse im Repo.

## Flathub: die Domain hinter `ng.tshia.Stickler`

Niklas will Stickler bei Flathub einreichen (2026-11-28). Flathub leitet aus
der App-ID `ng.tshia.Stickler` die Domain `tshia.ng` ab, nicht
`stickler.tshia.ng`. Daraus folgt für diese Seite
([Requirements](https://docs.flathub.org/docs/for-app-authors/requirements),
[Verification](https://docs.flathub.org/docs/for-app-authors/verification),
gelesen am 2026-11-28):

- **`https://tshia.ng/` muss über HTTPS erreichbar sein**, sonst meldet
  Flathubs Linter `appid-url-not-reachable`. Am 2026-11-28 hatte die Zone
  nur Mail-Einträge; seit dem Server (Repo `infra`) ist die Seite erreichbar
  (geprüft 2026-12-01).
- **Sichtbarer Bezug zu Stickler:** Flathub wünscht ihn („preferable“),
  verlangt ihn aber nicht. Die Projektseite `/projekte/stickler/` und die
  Startseite erfüllen das; Stickler bleibt deshalb auf der Startseite
  verlinkt, solange die App bei Flathub liegt.
- **Verifizierung** (nach der Annahme, über Flathubs Developer Portal), einer
  von zwei Wegen:
  - Datei `static/.well-known/org.flathub.VerifiedApps.txt` mit dem Token aus
    dem Portal, ein Token je Zeile, Zeilen mit `#` sind Kommentare. Flathub
    folgt dabei Weiterleitungen, HTTPS ist Pflicht. Das Token ist kein
    Geheimnis, es wird öffentlich ausgeliefert.
  - TXT-Eintrag `_flathub.tshia.ng` mit dem Token, ohne Änderung an der Seite.

  Die Datei wird erst angelegt, wenn es das Token gibt, nicht als Platzhalter.
- **`stickler.tshia.ng` zählt nicht**, auch nicht mit einer anderen App-ID:
  Flathubs Linter (`flatpak-builder-lint` aus `org.flatpak.Builder`,
  ausprobiert am 2026-11-28) kürzt jede ID unter `ng.tshia.` auf die
  registrierbare Domain `tshia.ng`, auch `ng.tshia.stickler.Stickler`.
- **Weiterleitung:** Die Doku sagt nichts dazu. Der Linter ruft
  `https://tshia.ng` ab, ohne Weiterleitungen zu folgen, und nimmt jede
  Antwort mit Status 2xx oder 3xx an; eine Weiterleitung würde ihm also
  reichen. Die Reviewer wünschen aber den sichtbaren Bezug, deshalb liefert
  `tshia.ng` die Seite selbst aus. Offen bleibt, ob der DNS-Weg der
  Verifizierung die Erreichbarkeit über HTTPS ersetzt.

## Success Criteria

- [x] `public/` enthält kein ausführbares JavaScript (Prüfung 2).
- [x] Lighthouse mobil auf Start, Projekte und Blogpost: jeweils 100 in
      Performance, Accessibility, Best Practices und SEO. Gemessen am
      2026-11-19 mit `scripts/lighthouse`, lokal und ohne Kompression, der
      Blogpost war ein Testpost. Auf dem Server noch einmal messen.
- [x] Größenbudget der Startseite: ohne Foto unter 200 KB, auf dem Handy
      insgesamt höchstens 350 KB, größte Stufe des Fotos höchstens 250 KB
      (Prüfung 9).
- [x] Jede Seite hat `<title>`, Meta-Description, Canonical, `og:*`- und
      Twitter-Card-Tags mit Bild sowie `hreflang`-Verweise auf die andere
      Sprache und `x-default`.
- [x] Die Startseite hat JSON-LD `Person` mit Name, Foto (nur mit Bannerbild) und Profil-Links
      (`sameAs`), ohne Beschreibung. Der Rich-Results-Test entfällt (Niklas,
      2026-12-01): Er prüft nur Typen mit besonderen Suchergebnissen, `Person`
      gehört nicht dazu.
- [x] `sitemap.xml` mit beiden Sprachen, `robots.txt`, RSS-Feed für das Blog je
      Sprache. Daneben ein Atom-Feed (`/blog/atom.xml`, `/en/blog/atom.xml`);
      beide stehen als Buttons auf der Blog-Seite und als Textlinks „RSS ·
      Atom“ rechts unten in der Fußzeile (Niklas, 2026-11-29).
- [x] Feeds im Browser: ein CSS-Stylesheet am Feed (`<?xml-stylesheet?>`,
      `assets/css/feed.css`) zeigt „Was ist RSS?“ und die Beiträge; kein XSLT,
      das Chrome seit 2026-11-17 abschaltet (Niklas, 2026-11-29).
- [x] Druck: helle Farben, keine Navigation, am Ende „Du druckst Websites
      aus? Okay?“ mit Kaomoji (`assets/css/print.css`, Niklas, 2026-11-29).
- [x] Besucherzähler: eine 90er-SVG in der Fußzeile mit erfundener Zahl
      (`counter` in `hugo.toml`), gezählt wird nichts (Niklas, 2026-11-29).
- [x] Terminal: `/terminal.txt` und `/en/terminal.txt`, die Startseite als
      Text mit ANSI-Farben und ASCII-Logo; der Server liefert sie an `curl`
      (infra, `sites.yml`, Option `curl`; Niklas, 2026-11-29).
- [x] Kontraste erfüllen WCAG 2.2 AA in Hell und Dunkel. Alles ist per Tastatur
      bedienbar, mit sichtbarem Fokus.
      Tastatur von Niklas von Hand geprüft (2026-11-19).
- [x] Jede Seite hat einen Sprachumschalter, der auf die *übersetzte Seite*
      führt, nicht auf die Startseite.
- [x] Ein neues Projekt oder ein neuer Blogpost entsteht durch Anlegen von
      Markdown-Dateien, ohne Änderung an `layouts/`.
- [x] Bei zwei Projekten mit `highlight` bricht der Build ab.
- [x] Jeder Post in der Blog-Liste zeigt Datum, Titel, Teaser und Tags. Jede
      Tag-Seite existiert in beiden Sprachen und verlinkt nur Posts ihrer
      Sprache.
- [x] Footer-Badge und Kaomojis sind vorhanden. Die 404-Seite gibt es in beiden
      Sprachen.
- [ ] Alle bisherigen Inhalte sind übernommen und übersetzt. Die alten URLs
      leiten weiter.
- [x] `scripts/check` läuft grün.
- [ ] `https://tshia.ng/` antwortet über HTTPS (Voraussetzung für Stickler bei
      Flathub, Abschnitt „Flathub“). Geht erst mit dem Server.

## Boundaries

- **Immer:** `scripts/check` vor jedem Commit. UI-Texte über `i18n/`. Bilder über
  Hugos Bildverarbeitung. Neue Entscheidungen von Gewicht als ADR.
- **Vorher fragen:** neue Abhängigkeiten oder Werkzeuge, Hugo-Version anheben,
  Schriften (auch wegen Lizenz), Wechsel des Startfotos, Veröffentlichung auf
  dem Server, Änderungen an
  Niklas' deutschen Texten, die über Tippfehler hinausgehen.
- **Nie:** JavaScript für Besucher ausliefern, Tracking oder externe Ressourcen
  einbinden, Fotos von Niklas ohne seine Auswahl verwenden, eine Übersetzung als
  fertig markieren, ohne dass sie existiert.

## Out of Scope (Deferred)

- Suche: bräuchte JS oder einen Server, ein späteres Thema.
- Theme-Umschalter: bräuchte JS oder Cookies, das System entscheidet.
- Kommentare, Webmentions: nicht gewünscht (Intent).
- Newsletter: nicht gewünscht, RSS reicht.
- Weitere Sprachen: Die Struktur trägt es, aber V1 ist DE/EN.
- Kategorien im Blog und eine Übersicht aller Tags: erst, wenn es genug Posts
  gibt. Tags selbst gehören zu V1.
- Pixel-Avatar und Pixel-Icons: mit Design R3 entfallen.
- Webserver aufsetzen (Wahl des Servers, Webserver-Software, TLS, Redirects,
  Härtung): eigene Spec, weil das ein eigenes Projekt ist. V1 liefert den
  Deploy-Job, aktiviert wird er, sobald der Server steht.
- Text der Buchseite: Er ist noch nicht fertig. V1 übernimmt die Seite mit
  Platzhalter, die Links bleiben ausgeblendet, bis echte da sind.

## Inhalte für V1

- **Projekte:** Stickler (App), Menschen halten für Anfänger (Buch, Text folgt,
  bis dahin mit `draft: true` ausgeblendet, 2026-11-26).
- **Profile** (Footer und `sameAs`), in dieser Reihenfolge: Signal,
  Telegram, GitHub, im Footer jeweils mit Icon vor dem Namen. (Codeberg entfällt,
  2026-11-19; Mastodon und Bluesky seit 2026-12-28, ADR 0011.) Jeder Link trägt `rel="me"`.

## Lizenz

Code GPL-3.0-or-later (`LICENSE`), Texte unter `content/` CC BY-NC-SA 4.0
(`LICENSE-TEXTS`), Fremdes mit eigenen Bedingungen (Schriften, Icons, Startfoto,
Meme, Stickler-Bilder). Entschieden von Niklas am 2026-11-29,
[ADR 0005](docs/adr/0005-lizenz.md). Die Aufteilung im README (Abschnitt
„LICENSE“) bleibt aktuell, wenn Dateien dazukommen.

## Open Questions

Keine. Die Fotofrage ist entschieden (Startfoto `content/hero.jpg`, ADR 0002),
der Pixel-Avatar entfällt.
