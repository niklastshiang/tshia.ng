# ADR 0003: Hell und Dunkel statt „nur dunkel“

- Status: accepted
- Date: 2026-11-19
- Decided by: Niklas
- Ändert: [ADR 0002](0002-design-r3.md), Punkt „Nur dunkel“

## Context

ADR 0002 hat für Design R3 nur ein dunkles Schema vorgesehen. Bei der Freigabe
von `SPEC-design-r3.md` hat Niklas entschieden, dass es trotzdem eine helle
und eine dunkle Seite geben soll.

## Decision

- Dunkel bleibt das Leitschema mit den Werten aus ADR 0002.
- Dazu kommt ein gleichwertiges helles Schema. Die Seite folgt
  `prefers-color-scheme`. Ohne Angabe des Systems ist sie dunkel.
- Es gibt keinen Umschalter, denn ein dauerhafter Umschalter bräuchte
  JavaScript oder Cookies (wie bisher in SPEC.md).
- Das Vollbild-Foto und die orange „Neu!“-Karte sehen in beiden Schemata
  gleich aus.

**Helle Farben** (Entwurf, Kontraste nach WCAG 2.2 berechnet)

| Rolle | Wert | Kontrast |
|---|---|---|
| Hintergrund | `#F6F1EB` | |
| Karte | `#ECE4DA` | |
| Text | `#1C1613` | 15,9:1 auf Hintergrund, 14,2:1 auf Karte |
| Grautext | `#5C5047` | 6,9:1 auf Hintergrund, 6,2:1 auf Karte |
| Orange (Links, Akzente) | `#9E4710` | 5,6:1 auf Hintergrund, 5,0:1 auf Karte |
| „Neu!“-Karte | `#E8873A` mit Text `#1A120C` | 7,0:1, wie im dunklen Schema |

Das Orange aus ADR 0002 (`#E8873A`) ist auf hellem Grund als Text zu schwach
(2,4:1). Deshalb ist es im hellen Schema dunkler. Die Flächenfarbe der
„Neu!“-Karte bleibt gleich.

## Consequences

- Die Werte sind ein Entwurf. Niklas prüft sie, wenn das Design in Phase 4
  (Tasks 13–15) umgesetzt ist, und kann sie dann noch ändern.
- pa11y muss beide Schemata prüfen.
- Die Custom Properties stehen einmal für Dunkel, das helle Schema
  überschreibt nur die Farben.

## Nachtrag 2026-11-19: Startfoto auf dem Handy

Auf schmalen Bildschirmen steht der Name nicht mehr unter dem Foto (ADR 0002),
sondern unten auf einem Hochformat-Ausschnitt, der den ganzen Bildschirm
füllt. Der Ausschnitt wird von Hugo aus dem Querformat berechnet (etwa 20 %
bis 58 % der Breite). Der Kontrast des Texts auf dem Foto wird in
`scripts/check` (Schritt 8) gegen die echten Pixel geprüft, weil axe Text auf
Bildern nur zur Handprüfung markiert und pa11y das als Fehler zählt.
