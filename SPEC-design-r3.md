# Spec Delta: Design R3

Status: eingearbeitet in [SPEC.md](SPEC.md) am 2026-11-19. Diese Datei ist
Archiv und wird nicht mehr gepflegt, es gilt SPEC.md. Verweise aus Kommentaren
im Code auf Punkte dieser Datei bleiben gültig.
Freigegeben am 2026-11-19 von Niklas, mit Hell und Dunkel statt „nur dunkel“.

## Objective

Überträgt die Designentscheidung aus
[ADR 0002](docs/adr/0002-design-r3.md) und
[ADR 0003](docs/adr/0003-hell-und-dunkel.md) in die Spec. Die Seite ist
dunkel, bekommt ein gleichwertiges helles Schema,
beginnt mit einem Vollbild-Foto und bekommt ein hervorgehobenes Projekt.

## Current Behavior

[SPEC.md](SPEC.md) sieht vor:

- Annahme 3: Hell und Dunkel folgen `prefers-color-scheme`.
- Design-Rahmen: „Dark Mode gleichwertig, keine bloße Invertierung“,
  Pixel-Avatar und Pixel-Icons als Akzent, Fotos „mindestens eines auf der
  Startseite“.
- Projekte haben `featured`, aber nichts, um ein einzelnes Projekt
  hervorzuheben.
- Erfolgskriterium: Startseite insgesamt unter 200 KB, Kontraste WCAG 2.2 AA
  „in Hell und Dunkel“.

## New Behavior

1. **Hell und Dunkel.** Dunkel ist das Leitschema (Werte in ADR 0002), dazu
   kommt ein gleichwertiges helles Schema (Werte in ADR 0003). Die Seite folgt
   `prefers-color-scheme`, `color-scheme: light dark`. Ohne Angabe des Systems
   ist sie dunkel. Es gibt keinen Umschalter (wie bisher in SPEC.md).
2. **Startseite beginnt mit einem Vollbild-Foto** (`params.hero` in
   `content/_index.*.md`, Bild als Page Resource). Name und Sprunglinks liegen
   auf dem Foto an einer im Front Matter festgelegten Stelle
   (`hero_text: right-bottom`). Auf schmalen Bildschirmen (≤ 720 px) füllt
   ein Hochformat-Ausschnitt um Niklas den ganzen Bildschirm, Name und Links
   stehen unten auf dem Foto (Niklas, 2026-11-19; ursprünglich: Text unter
   dem Foto).
3. **Hervorgehobenes Projekt.** Neues Front-Matter-Feld `highlight: true`. Das
   Projekt erscheint als erste Karte, in Orange, mit „Neu!“-Abzeichen. Hat
   mehr als ein Projekt `highlight`, bricht der Build mit einer Fehlermeldung
   ab. `featured` bestimmt weiterhin, was auf die Startseite kommt.
4. **Schriften:** Unbounded (500, 800) für Überschriften und Navigation,
   Figtree (400, 400 kursiv, 700) für Fließtext
   ([ADR 0004](docs/adr/0004-figtree-fuer-fliesstext.md)) und Pixelify Sans
   (500), selbst gehostet als WOFF2, auf Latin Basic und Latin-1 gesubsettet.
5. **Pixel-Art** steht nur noch in Pixelify Sans für Status, Datum und „Neu!“.
   Pixel-Avatar und Pixel-Icons entfallen.

6. **Blogposts mit Teaser.** Jeder Post zeigt in Listen unter dem Titel einen
   Teaser aus `description` im Front Matter, ersatzweise `.Summary`.
7. **Tags in V1** (bisher „Out of Scope“ in SPEC.md). Front-Matter-Feld
   `tags`. Jeder Post zeigt seine Tags als Links, und jeder Tag hat eine eigene
   Seite pro Sprache (`/tags/<tag>/`, `/en/tags/<tag>/`) mit den Posts dieses
   Tags. Es gibt keinen eigenen RSS-Feed pro Tag, der Blog-Feed reicht. Tags
   werden nicht übersetzt, sie sind kurze Schlagwörter in Kleinbuchstaben.

## Success Criteria

- Alle Kontraste aus ADR 0002 und ADR 0003 erfüllen WCAG 2.2 AA. pa11y prüft
  beide Schemata. Text auf dem Foto kann axe nicht messen, ihn prüft
  `scripts/lib/photo_contrast.js` gegen die echten Pixel (Desktop und Handy,
  hell und dunkel); pa11y lässt diese Elemente auf der Startseite aus.
- Größenbudget Startseite: **ohne Foto unter 200 KB**. Das Foto wird über
  `srcset` in Breiten von 640 bis 2400 px als WebP ausgeliefert, die größte
  Stufe hat **höchstens 250 KB**. Auf dem Handy werden insgesamt höchstens
  350 KB übertragen.
- Lighthouse mobil Performance 100 bleibt Ziel. LCP ist das Foto, es wird mit
  `fetchpriority="high"` geladen und hat feste Maße (kein Layout Shift).
- Bei zwei `highlight`-Projekten schlägt `scripts/check` fehl.
- Jeder Post in der Blog-Liste zeigt Datum, Titel, Teaser und Tags. Jede
  Tag-Seite existiert in beiden Sprachen und verlinkt nur Posts ihrer Sprache.
- Nichts aus der alten Spec geht verloren.

## Boundaries

- **Vorher fragen:** Wechsel des Startfotos, eine zweite Schrift für
  Fließtext (siehe ADR 0002, Abschnitt Consequences).
