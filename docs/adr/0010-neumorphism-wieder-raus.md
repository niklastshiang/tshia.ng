# ADR 0010: Neumorphism wieder raus

- Status: accepted
- Date: 2026-12-10
- Decided by: Niklas
- Ersetzt: [ADR 0008](0008-neumorphism-als-kleine-details.md)
- Bezug: [ADR 0002](0002-design-r3.md), [ADR 0009](0009-eigene-farben-pro-projekt.md)

## Context

Seit Release 3 des Themes säksiboii hatte die Seite kleine
Neumorphismus-Details (ADR 0008): weiche Doppelschatten an Buttons, Tags,
Navigation, Footer-Icons, Galerie, Zitaten und Bildern. Niklas gefällt das
nach ein paar Stunden online doch nicht.

## Decision

Die Neumorphismus-Details kommen ganz heraus. Das Design ist wieder flach wie
in Release 2 des Themes (Design R3, ADR 0002). Der Besucherzähler bleibt
Text, wie seit Release 3, aber in einer flachen Anzeige auf der Kartenfarbe
statt eingedrückt: Niklas fand die Textanzeige hübsch.

Es bleiben, weil sie nichts mit Neumorphism zu tun haben: das Bluesky-Icon,
der Innenabstand der Code-Blöcke und die eigenen Farben pro Projekt
(ADR 0009). Der aktuelle Galeriepunkt ist wieder in Textfarbe statt in der
Akzentfarbe, wie vor Release 3.

## Consequences

- Die Rücknahme steht in Release 5 des Themes (`v5.0.0`).
- Die Schwäche aus ADR 0008 (schwaches Relief im dunklen Schema) entfällt.
- `counter = 666` in `hugo.toml` bleibt.
