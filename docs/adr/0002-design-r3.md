# ADR 0002: Design „R3“, Vollbild-Foto, dunkel, Orange aus den Kacheln

- Status: accepted
- Date: 2026-11-18
- Decided by: Niklas

## Context

Task 7 sollte eine Designrichtung festlegen. Über zehn Runden im Design-Canvas
(https://claude.ai/artifact/6NQf8uQ9AMu28j9AALa5cL) und zwei Interviews hat
sich die Richtung mehrfach verschoben. Die frühen Runden waren Plakat, Kacheln,
Material 3 Expressive und Glas. Am Ende wollte Niklas eine Startseite, deren
erster Eindruck einer Musiker-Seite ähnelt (Referenz: troyboimusic.com). Oben
steht ein großes Foto mit seinem Namen und ein paar Links, die Projekte folgen
weiter unten.

Grundlage sind die Fotos aus dem Shooting vom 2026-04-11
(`~/Bilder/Fotoshooting (2026-04-11)`, Fotograf Demian Pleuler). Niklas darf
sie ohne Namensnennung verwenden.

## Options

Die Optionen stehen alle im Canvas, Runden 1 bis 10. In der letzten Runde
standen drei Varianten mit demselben Foto (LM108918) zur Wahl:

- **R1:** Name rechts, vertikal mittig, Rubik
- **R2:** Name rechts oben, groß, Epilogue
- **R3:** Name rechts unten über dem Weg, Unbounded

## Decision

Wir nehmen **R3** in der Fassung vom 2026-11-18 (Canvas-Artboard
`KachelnOben.dc.html`).

**Erster Bildschirm**
- Vollbild-Foto LM108918: Niklas lehnt links an orangen Tunnelkacheln, rechts
  liegt der dunkle Tunnel.
- Der Name steht dreizeilig in der rechten Bildhälfte über dem Weg und
  verdeckt Niklas nicht. Darunter folgen die Sprunglinks „Projekte ↓“,
  „Blog ↓“ und „Jetzt“ mit oranger Unterstreichung.
- Oben rechts steht nur „EN“. Es gibt kein Logo, keine Profil-Icons und keine
  Fotonennung über dem Bild.
- Auf dem Handy steht der Name unter dem Foto statt darauf. Das Foto wird so
  beschnitten, dass Niklas und die Kacheln sichtbar bleiben.

**Darunter**
- Nur dunkel, es gibt keinen hellen Modus. Orange ist der einzige Akzent.
- Projekte erscheinen als Karten mit runden Ecken (40px). Das hervorgehobene
  Projekt hat eine orange Karte und ein „Neu!“-Abzeichen in Pixel-Schrift,
  ohne Icon. Die übrigen Projekte haben dunkle Karten. Bücher bekommen
  „Kaufen“ und „Mehr zum Buch“.
- Die Abschnittsüberschriften „Projekte“ und „Blog“ stehen mittig
  (Niklas' Änderung im Canvas, 2026-11-18).
- Der Blog ist eine Liste aus dunklen, runden Zeilen mit Vorschaubild und
  Datum.
- Der Fuß ist schlicht: Profile als Textlinks, Rechtstexte und der JS-Satz mit
  Kaomoji.

**Farben** (alle Kontraste nach WCAG 2.2 geprüft)

| Rolle | Wert | Kontrast |
|---|---|---|
| Hintergrund | `#141110` | |
| Karte | `#211C19` | |
| Text | `#F3EDE6` | 16,2:1 auf Hintergrund |
| Grautext | `#BDB2A6` | 9,0:1 auf Hintergrund, 8,1:1 auf Karte |
| Orange | `#E8873A` | 7,1:1 auf Hintergrund, 6,4:1 auf Karte |
| Text auf Orange | `#1A120C` | 7,0:1 |

**Schriften**
- Unbounded für Überschriften, Fließtext und Links (Stärken 400, 500 und 800).
- Pixelify Sans nur für Kleinkram wie Status, Datum und „Neu!“.
- Beide stehen unter der SIL Open Font License und werden selbst gehostet.

**Bewegung:** Karten heben sich beim Hover leicht an. Bei
`prefers-reduced-motion` ist jede Bewegung aus.

## Consequences

- **Änderungen an SPEC.md:** Die Seite ist nur noch dunkel. Der Dark Mode
  entfällt als eigene Variante, ebenso die Annahme „folgt
  `prefers-color-scheme`“. Projekte bekommen ein Feld `highlight` für genau ein
  hervorgehobenes Projekt mit „Neu!“, `featured` bleibt für die Startseite.
  Die Projekte werden als Delta-Spec nachgetragen.
- **Foto auf der Startseite:** LM108918 wird über Hugos Bildverarbeitung in
  mehreren Größen ausgeliefert. Das Größenbudget der Startseite (unter 200 KB)
  muss mit dem Foto neu bewertet werden. Für das Vollbild-Foto ist es kaum zu
  halten. Ein realistisches Ziel legen wir bei Task 16 fest.
- **Lesbarkeit des Namens:** Auf dem Foto ist sie nur bei diesem Bildausschnitt
  geprüft. Wechselt das Foto, muss die Platzierung neu geprüft werden.
- **Lange Texte in Unbounded:** Unbounded ist breit. Ob lange Blogposts darin
  angenehm lesbar sind, prüfen wir am ersten echten Post. Falls nicht, bekommt
  der Fließtext eine ruhigere Begleitschrift, und dafür gibt es ein eigenes ADR.
- **Text-Platzhalter:** Die Texte im Entwurf sind Platzhalter. Niklas schreibt
  alle Texte selbst.
- **Verworfen:** Pixel-Sonne als Logo, Honig/Creme, Glas, Material-Formen,
  16-Bit-Icons, Honk.

## Sources

- Design-Canvas: https://claude.ai/artifact/6NQf8uQ9AMu28j9AALa5cL (Runde 10, R3)
- Referenz erster Eindruck: https://www.troyboimusic.com/
- Unbounded: https://fonts.google.com/specimen/Unbounded
- Pixelify Sans: https://fonts.google.com/specimen/Pixelify+Sans
