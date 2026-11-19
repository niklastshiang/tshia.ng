# Spec: tshia.ng — V1

Status: freigegeben am 2026-11-18.
Grundlagen: [docs/intent/website.md](docs/intent/website.md),
[ADR 0001](docs/adr/0001-hugo-als-static-site-generator.md).

## Annahmen

1. Gehostet wird auf einem eigenen Webserver, den Niklas noch anlegt. Er
   liefert nur statische Dateien aus `public/` aus. Deployt wird automatisch
   von GitHub aus. Das Aufsetzen des Servers bekommt eine eigene Spec.
2. Deutsch ist die Hauptsprache und liegt unter `/`. Englisch liegt unter `/en/`.
3. Es gibt keinen Theme-Umschalter. Hell und Dunkel folgen der
   Systemeinstellung (`prefers-color-scheme`), denn ein dauerhafter Umschalter
   bräuchte JS oder Cookies.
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
| Start | `/` | `/en/` | Foto, Kurzvorstellung, ausgewählte Projekte, neueste Posts |
| Projekte | `/projekte/` | `/en/projects/` | Übersicht aller Projekte, gruppiert nach Art (Apps, Bücher) |
| Projekt | `/projekte/<slug>/` | `/en/projects/<slug>/` | Beschreibung, Bilder, Links, Status |
| Blog | `/blog/` | `/en/blog/` | Liste der Posts, neueste zuerst |
| Blogpost | `/blog/<slug>/` | `/en/blog/<slug>/` | Text, Datum, Lesezeit |
| Jetzt | `/jetzt/` | `/en/now/` | Was gerade läuft |
| Werkzeuge | `/werkzeuge/` | `/en/tools/` | Bestehende Tools-Seite |
| Impressum | `/impressum/` | `/en/legal-notice/` | Pflichtangaben |
| Datenschutz | `/datenschutz/` | `/en/privacy/` | Datenschutzerklärung |
| 404 | `/404.html` | `/en/404.html` | Mit Kaomoji |

Die alten Zola-URLs (`/now/`, `/tools/`, `/book/`) leiten per Server-Redirect
auf die neuen weiter.

### Projekte

Jedes Projekt ist ein Page Bundle mit diesem Front Matter:

```yaml
---
title: "Menschen halten für Anfänger"
kind: buch            # app | buch
status: erschienen    # in-arbeit | erschienen | eingestellt
year: 2025
summary: "Ein Satz für Karte und Vorschau."
cover: cover.webp     # liegt im Bundle
weight: 10            # Reihenfolge in der Übersicht, kleiner = weiter vorn
featured: true        # erscheint auf der Startseite
links:
  - label: "Kaufen"
    url: "https://..."
---
```

Die Übersicht zeigt Karten mit Cover oder Icon, Titel, Einzeiler, Art und
Status. Gruppiert wird nach `kind`, sortiert nach `weight`. Eine neue Art (z. B.
`spiel`) lässt sich hinzufügen, ohne die Templates umzubauen. Dafür kommt nur
ein Eintrag in `i18n/` dazu.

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

### Design-Rahmen

- **Haltung:** positive Aggressivität. Große, fette Typo, harte Kontraste,
  klare Kanten, selbstbewusste Sprache. Keine abgerundeten Corporate-Karten mit
  Schatten.
- **Pixel-Art als Akzent:** ein gepixeltes Avatar von Niklas, Pixel-Icons für
  Projektarten und Navigation, eventuell eine Pixel-Schrift für Überschriften
  oder Akzente. Pixel-Grafiken werden mit `image-rendering: pixelated` und
  Nearest-Neighbor-Skalierung ausgeliefert. Fließtext steht nie in einer
  Pixel-Schrift.
- **Fotos:** mindestens eines auf der Startseite. Fotos werden von Hugo in
  mehrere Größen gerechnet (`srcset`) und als WebP ausgeliefert, mit JPEG als
  Fallback, falls nötig.
- **Easter Eggs:**
  - Im Footer ein Badge: „Diese Seite läuft ohne JavaScript. Deine auch?“ mit
    Link auf disable-javascript.org.
  - Kaomojis an festen Stellen: 404, Ende eines Posts, leere Zustände. Aus einer
    Liste in `data/kaomoji.yaml`, deterministisch pro Seite gewählt (gleiche
    Seite, gleiches Kaomoji).
- **Dark Mode:** gleichwertig, keine bloße Invertierung.
- **Bewegung:** höchstens dezent und nur ohne `prefers-reduced-motion`.

Der konkrete Look (Farben, Schriften, Layout) wird nach der Freigabe dieser
Spec in einem eigenen Schritt entworfen und Niklas zur Entscheidung vorgelegt.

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
  _index.de.md, _index.en.md
  projekte/<slug>/index.de.md, index.en.md, cover.webp
  blog/<slug>/index.de.md, index.en.md
  jetzt/, werkzeuge/, impressum/, datenschutz/
layouts/            → alle Templates (baseof, home, list, single, Partials)
assets/css/         → CSS, von Hugo gebündelt
assets/img/         → Fotos und Pixel-Art, von Hugo verarbeitet
static/             → Dateien, die unverändert ausgeliefert werden (Favicon, Fonts)
i18n/de.yaml, en.yaml
data/kaomoji.yaml
scripts/            → hugo, check, check-translations
docs/adr/, docs/intent/
hugo.toml
SPEC.md
```

Für die Mehrsprachigkeit nutzen wir Dateinamen-Suffixe (`.de.md` / `.en.md`) und
keine getrennten Content-Ordner pro Sprache. So liegen Original und Übersetzung
nebeneinander, und `check-translations` findet fehlende Übersetzungen einfach.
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
- CSS mit Custom Properties für Farben und Abstände, definiert in `:root`. Der
  Dark Mode überschreibt nur diese Properties.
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
   und Überschriftenhierarchie.
8. **Kontrast auf dem Foto:** Text auf dem Startfoto wird gegen die echten
   Pixel gemessen (`SPEC-design-r3.md`).
9. **Größenbudget:** Die Startseite wird in einem Browser geladen und das
   Übertragene gegen das Budget aus `SPEC-design-r3.md` gerechnet.
10. **Sicherheit im Repo:** Jede GitHub Action ist auf einen Commit-SHA
    gepinnt, jeder Workflow setzt `permissions`, und `security.txt` ist gültig
    und läuft nicht in den nächsten 30 Tagen ab.

Die Werkzeuge für 5 bis 7 laufen als Container über podman (lokal) bzw.
docker (CI). Im System wird nichts installiert, und jedes Image ist auf eine
Version gepinnt:

- 5: `htmltest` (Link-Checker, Go)
- 6: Nu HTML Checker (`vnu`, der Validator des W3C)
- 7: `pa11y-ci` mit axe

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
  `tools/pa11y`. Workflows mit minimalen `permissions`.
- Deploy-Schlüssel nur als GitHub Secret, auf dem Server auf rsync in das
  Webverzeichnis beschränkt. Keine Geheimnisse im Repo.

## Success Criteria

- [x] `public/` enthält kein ausführbares JavaScript (Prüfung 2).
- [x] Lighthouse mobil auf Start, Projekte und Blogpost: jeweils 100 in
      Performance, Accessibility, Best Practices und SEO. Gemessen am
      2026-11-19 mit `scripts/lighthouse`, lokal und ohne Kompression, der
      Blogpost war ein Testpost. Auf dem Server noch einmal messen.
- [x] Größenbudget der Startseite nach `SPEC-design-r3.md`: ohne Foto unter
      200 KB, auf dem Handy insgesamt höchstens 350 KB, größte Stufe des Fotos
      höchstens 250 KB (Prüfung 9). Das ersetzt „insgesamt unter 200 KB
      inklusive Foto“.
- [x] Jede Seite hat `<title>`, Meta-Description, Canonical, `og:*`- und
      Twitter-Card-Tags mit Bild sowie `hreflang`-Verweise auf die andere
      Sprache und `x-default`.
- [x] Die Startseite hat JSON-LD `Person` mit Name, Foto und Profil-Links
      (`sameAs`). Der Rich-Results-Test steht aus, bis die Seite online ist.
- [x] `sitemap.xml` mit beiden Sprachen, `robots.txt`, RSS-Feed für das Blog je
      Sprache.
- [x] Kontraste erfüllen WCAG 2.2 AA in Hell und Dunkel. Alles ist per Tastatur
      bedienbar, mit sichtbarem Fokus.
      Tastatur von Niklas von Hand geprüft (2026-11-19).
- [x] Jede Seite hat einen Sprachumschalter, der auf die *übersetzte Seite*
      führt, nicht auf die Startseite.
- [x] Ein neues Projekt oder ein neuer Blogpost entsteht durch Anlegen von
      Markdown-Dateien, ohne Änderung an `layouts/`.
- [x] Footer-Badge und Kaomojis sind vorhanden. Die 404-Seite gibt es in beiden
      Sprachen.
- [ ] Alle bisherigen Inhalte sind übernommen und übersetzt. Die alten URLs
      leiten weiter.
- [x] `scripts/check` läuft grün.

## Boundaries

- **Immer:** `scripts/check` vor jedem Commit. UI-Texte über `i18n/`. Bilder über
  Hugos Bildverarbeitung. Neue Entscheidungen von Gewicht als ADR.
- **Vorher fragen:** neue Abhängigkeiten oder Werkzeuge, Hugo-Version anheben,
  Schriften (auch wegen Lizenz), Veröffentlichung auf dem Server, Änderungen an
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
- Tags oder Kategorien im Blog: erst, wenn es genug Posts gibt.
- Webserver aufsetzen (Wahl des Servers, Webserver-Software, TLS, Redirects,
  Härtung): eigene Spec, weil das ein eigenes Projekt ist. V1 liefert den
  Deploy-Job, aktiviert wird er, sobald der Server steht.
- Text der Buchseite: Er ist noch nicht fertig. V1 übernimmt die Seite mit
  Platzhalter, die Links bleiben ausgeblendet, bis echte da sind.

## Inhalte für V1

- **Projekte:** Stickler (App), Menschen halten für Anfänger (Buch, Text folgt).
- **Profile** (Footer und `sameAs`), in dieser Reihenfolge: Signal, Telegram,
  GitHub. (Codeberg entfällt, 2026-11-19.)

## Open Questions

1. **Fotos:** Welche Fotos verwendet werden, klären wir später. Bis dahin gibt es
   einen Platzhalter.
2. **Pixel-Avatar:** Vorlage ist ausschließlich ein Foto von Niklas, keine
   fremde Figur. Wie es entsteht (automatischer Entwurf, Handarbeit), klären
   wir zusammen mit den Fotos.
