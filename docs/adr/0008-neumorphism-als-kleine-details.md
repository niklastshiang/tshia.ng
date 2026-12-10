# ADR 0008: Neumorphism als kleine Details

- Status: superseded by [ADR 0010](0010-neumorphism-wieder-raus.md) (2026-12-10)
- Date: 2026-12-10
- Decided by: Niklas
- Bezug: [ADR 0002](0002-design-r3.md), [ADR 0003](0003-hell-und-dunkel.md), [ADR 0007](0007-lizenz-theme.md)

## Context

Das Design R3 (ADR 0002) ist flach: Flächen, Kontur-Ringe und Farbwechsel.
Niklas wollte der Seite etwas Haptik geben, ohne sie umzubauen. Im
Design-Canvas lagen zwei Skizzen: Neumorphism (weiche Doppelschatten, die
Dinge erhaben oder eingedrückt wirken lassen) und Glas. Niklas hat
Neumorphism für Release 3 freigegeben; Glas ist nicht Teil davon. Das Ergebnis steht im Theme
säksiboii (Release 3, ADR 0007: Theme in eigenem Repository).

## Decision

Neumorphism kommt **nur als kleine Details**. Aufbau, Farben, Schriften und
Radien bleiben. Jeder Schatten ist ein Paar aus einem dunklen und einem
hellen Ton, passend zur Fläche darunter (Seitenhintergrund, Karte,
Orange-Karte).

Die zwölf Details:

1. Zweitrangige Buttons: erhaben, unter Zeiger und Druck eingedrückt, Text in Akzentfarbe.
2. Hauptbuttons: Orange bleibt, mit Lichtkante oben links und Schattenkante unten rechts; beim Druck eingedrückt. Auf der Orange-Karte dunkel.
3. Projektbilder: kleines Icon auf erhabenem Plättchen, Cover ohne Galerie und auf der Projektseite in einer eingedrückten Mulde. Der Screenshot auf der Karte bleibt flach: Niklas hat den eingedrückten Rahmen am 2026-12-10 wieder herausgenommen, weil es zu viel war.
4. Tags: eingedrückte Pillen ohne Akzentring.
5. Blogzeilen: unter dem Zeiger eingedrückt statt Farbwechsel; Vorschaubild in eingedrücktem Rahmen.
6. Besucherzähler: Text statt Pixelbild, sechsstellig in einer eingedrückten Anzeige.
7. Fußzeilen-Linie: eingravierte Rille.
8. Profil-Icons im Footer: runde erhabene Plättchen, unter dem Zeiger eingedrückt.
9. Kopfzeile außer auf der Startseite: aktuelle Seite als eingedrückte Pille, Sprachumschalter als erhabene Pille. Auf der Startseite bleibt der Kopf Text auf dem Foto.
10. Galerie: eingedrückte Wanne um Bilder und Punkte (die Bilder bleiben beim Scrollen darin); Scroll-Marker darin als kleine Mulden, der aktuelle orange und erhaben.
11. Fließtext: Zitate als eingedrückte Mulde, Inline-Code eingedrückt, `hr` als Rille, Bilder des `figure`-Shortcodes in erhabenem Rahmen.
12. Leerzustand: eingedrückte Mulde auf dem Seitenhintergrund.

**Bleibt flach:** der Hero mit Foto, Name und Sprunglinks, der Fließtext,
Flächen, Radien und Farben der Karten und Zeilen, die orange Karte, das
„Neu!“-Schild, der orange Fokusring, der Pfeil an externen Links. Kein
JavaScript, keine neuen Schriften, Bilder oder externen Ressourcen.

## Consequences

- Im Druck gibt es keine Schatten; im Modus für erzwungene Farben bekommen
  Buttons, Tags und Pillen einen 1-px-Rand.
- Bekannte Schwäche: Im dunklen Schema, dem Leitschema, sind die Schatten
  deutlich schwächer. Auf dunklem Grund lässt sich kaum etwas noch dunkler
  machen, und die helle Gegenseite ist nur wenig heller als der Grund. Das
  Relief wirkt dort leiser als im hellen Schema.
- Kontrast der Texte bleibt unverändert (Prüfung in `scripts/check`, pa11y).
- Der Zähler ist kein Bild mehr; `counter = 666` steht in `hugo.toml`.
- Das Theme bekommt zusätzliche Wrapper-Elemente um Bilder; Seiten mit
  eigenen Templates oder CSS müssen eventuell nachziehen.
