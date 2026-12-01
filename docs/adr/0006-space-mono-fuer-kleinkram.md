# ADR 0006: Space Mono für Kleinkram

- Status: accepted
- Date: 2026-12-01
- Decided by: Niklas
- Ändert: [ADR 0002](0002-design-r3.md), Abschnitt „Schriften“, und
  [ADR 0004](0004-figtree-fuer-fliesstext.md), Punkt „Pixelify Sans“

## Context

ADR 0002 hat Pixelify Sans für Kleinkram vorgesehen: Status, Datum, Tags,
„Neu!“ und die Kaomojis. Sie war der letzte Rest des Pixel-Akzents, nachdem
Pixel-Icons und Pixel-Avatar mit Design R3 entfallen sind. Niklas gefiel die
Schrift nicht (2026-11-29). Zur Wahl standen Departure Mono, Silkscreen,
Space Mono und Martian Mono, jeweils als Screenshot aus dem echten Build
neben Pixelify Sans: Post in Hell und Dunkel, die orange Karte mit „Neu!“ und
das Kaomoji der 404-Seite.

## Decision

- **Space Mono** (400) ersetzt Pixelify Sans für Status, Datum, Tags, „Neu!“
  und Kaomojis.
- Die CSS-Variable heißt jetzt `--font-mono` statt `--font-pixel`.
- Geladen wird nur der Schnitt 400. Die Elemente in Space Mono stehen fest
  auf `font-weight: 400`, damit der Browser kein falsches Fett errechnet, wo
  sie Fett erben würden.
- Damit hat die Seite keine Pixel-Schrift mehr.

## Consequences

- Die Schriftdatei ist mit 16,5 KB rund doppelt so groß wie die von Pixelify
  Sans (8 KB). Sie zählt auf der Startseite zum Größenbudget (Prüfung 9).
- Space Mono läuft breiter als Pixelify Sans, Datum und Tags werden etwas
  länger.
- Space Mono steht unter der SIL Open Font License
  (`static/fonts/OFL-SpaceMono.txt`) und wird selbst gehostet, Latin-Subset
  von Fontsource (`@fontsource/space-mono` 5.3.0).

## Sources

- Space Mono: https://fonts.google.com/specimen/Space+Mono
- Fontsource: https://fontsource.org/fonts/space-mono
