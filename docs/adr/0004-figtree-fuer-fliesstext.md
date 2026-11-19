# ADR 0004: Figtree für Fließtext

- Status: accepted
- Date: 2026-11-19
- Decided by: Niklas
- Ändert: [ADR 0002](0002-design-r3.md), Abschnitt „Schriften“

## Context

ADR 0002 hat Unbounded für Überschriften, Fließtext und Links vorgesehen und
offen gelassen, ob lange Texte darin angenehm lesbar sind. Bei der Abnahme von
Phase 4 fand Niklas den Fließtext in Unbounded anstrengend zu lesen. Zur Wahl
standen Instrument Sans, Figtree und Atkinson Hyperlegible Next, jeweils als
Screenshot neben dem bisherigen Stand.

## Decision

- **Figtree** ist die Schrift für Fließtext: Absätze, Listen, Teaser,
  Kartentexte und die Rechtslinks im Fuß. Schnitte: 400, 400 kursiv und 700.
- **Unbounded** bleibt für Überschriften, Navigation, Sprunglinks, Buttons,
  Kartentitel und die Profile im Fuß (Stärken 500 und 800). Der Schnitt 400
  entfällt, weil ihn nichts mehr braucht.
- **Pixelify Sans** bleibt unverändert für Status, Datum, Tags und „Neu!“.
- Der Fließtext ist 18px groß (vorher 17px), weil Figtree schmaler läuft.
- In CSS gibt es dafür zwei Variablen: `--font` (Unbounded) und `--font-text`
  (Figtree).

## Consequences

- Vier Schriftdateien für Unbounded und Figtree statt drei, dafür sind die
  Figtree-Dateien mit je rund 11 KB deutlich kleiner als die von Unbounded
  (rund 20 KB). Vorgeladen werden Figtree 400 und Unbounded 800.
- Figtree steht unter der SIL Open Font License
  (`static/fonts/OFL-Figtree.txt`) und wird selbst gehostet, Latin-Subset von
  Fontsource (`@fontsource/figtree` 5.3.0).
- Die Spaltenbreite hängt an `62ch` und wird mit der schmaleren Schrift
  schmaler.

## Sources

- Figtree: https://fonts.google.com/specimen/Figtree
- Fontsource: https://fontsource.org/fonts/figtree
