# Spec Delta: Design R3

Status: proposed

## Objective

Überträgt die Designentscheidung aus
[ADR 0002](docs/adr/0002-design-r3.md) in die Spec. Die Seite wird dunkel,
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

1. **Nur dunkel.** Es gibt genau ein Farbschema, die Werte stehen in ADR 0002.
   `color-scheme: dark`. Kein helles Schema, kein `prefers-color-scheme`.
2. **Startseite beginnt mit einem Vollbild-Foto** (`params.hero` in
   `content/_index.*.md`, Bild als Page Resource). Name und Sprunglinks liegen
   auf dem Foto an einer im Front Matter festgelegten Stelle
   (`hero_text: right-bottom`). Auf schmalen Bildschirmen (≤ 720 px) steht der
   Text unter dem Foto.
3. **Hervorgehobenes Projekt.** Neues Front-Matter-Feld `highlight: true`. Das
   Projekt erscheint als erste Karte, in Orange, mit „Neu!“-Abzeichen. Hat
   mehr als ein Projekt `highlight`, bricht der Build mit einer Fehlermeldung
   ab. `featured` bestimmt weiterhin, was auf die Startseite kommt.
4. **Schriften:** Unbounded (400, 500, 800) und Pixelify Sans (500), selbst
   gehostet als WOFF2, auf Latin Basic und Latin-1 gesubsettet.
5. **Pixel-Art** steht nur noch in Pixelify Sans für Status, Datum und „Neu!“.
   Pixel-Avatar und Pixel-Icons entfallen.

## Success Criteria

- Alle Kontraste aus ADR 0002 erfüllen WCAG 2.2 AA. pa11y prüft sie, ein
  einziger Durchlauf genügt.
- Größenbudget Startseite: **ohne Foto unter 200 KB**. Das Foto wird über
  `srcset` in Breiten von 640 bis 2400 px als WebP ausgeliefert, die größte
  Stufe hat **höchstens 250 KB**. Auf dem Handy werden insgesamt höchstens
  350 KB übertragen.
- Lighthouse mobil Performance 100 bleibt Ziel. LCP ist das Foto, es wird mit
  `fetchpriority="high"` geladen und hat feste Maße (kein Layout Shift).
- Bei zwei `highlight`-Projekten schlägt `scripts/check` fehl.
- Nichts aus der alten Spec geht verloren außer dem hellen Schema.

## Boundaries

- **Vorher fragen:** Wechsel des Startfotos, eine zweite Schrift für
  Fließtext (siehe ADR 0002, Abschnitt Consequences).
