# ADR 0009: Eigene Farben pro Projekt

- Status: accepted (Umsetzung läuft auf dem Zweig `claude/project-colors`, noch nicht veröffentlicht)
- Date: 2026-12-10
- Decided by: Niklas
- Bezug: [ADR 0002](0002-design-r3.md), [ADR 0003](0003-hell-und-dunkel.md), [ADR 0008](0008-neumorphism-als-kleine-details.md)

## Context

Die ganze Seite benutzt ein Orange. Stickler hat auf stickler.tshia.ng eigene
Farben (Nachtblau mit weißem Text). Auf tshia.ng steht es zwischen lauter
Orange. Niklas wollte, dass ein Projekt eigene Farben haben kann. Das Theme
säksiboii kannte nur drei Farbwerte für die ganze Seite (`params.colors`:
`accent`, `on_accent`, `accent_light`). Das ist der Stoff für Release 4 des
Themes.

Die Seite wird mit der Content-Security-Policy `style-src 'self'`
ausgeliefert ([docs/security-headers.md](../security-headers.md)). Ein
`style`-Attribut oder ein `<style>`-Element sind damit verboten, und
`scripts/check` bricht bei beidem ab.

## Decision

**Ein Projekt kann eigene Farben haben.** Sie stehen im Frontmatter der
Projektseite unter `colors:`, mit denselben Schlüsseln wie `params.colors`.
Was ein Projekt weglässt, kommt von der Seite.

**Reichweite: die ganze Projektseite samt Rahmen, dazu die Karte des
Projekts.** Kopf, Fuß, Zähler, Buttons, Links, Tags und Galeriepunkte der
Projektseite nehmen die Projektfarben. Die Karte auf der Startseite und in
der Projektliste auch. Alles andere behält die Farben der Seite, auch die
Karten der anderen Projekte am Ende einer Projektseite.

**Stickler bekommt die Farben von stickler.tshia.ng:**

| Wert | Farbe |
| --- | --- |
| Fläche (`accent`) | `#183a63` (Nachtblau) |
| Text darauf (`on_accent`) | `#ffffff` |
| Akzenttext auf hellem Grund (`accent_light`) | `#1a5fb4` |
| Akzenttext auf dunklem Grund (`accent_dark`) | `#99c1f1` |

**Ein vierter Farbwert, `accent_dark`.** Bisher war der Akzenttext auf
dunklem Grund dasselbe wie die Fläche. Sticklers Fläche ist zu dunkel, um auf
dunklem Grund Text zu sein (1,6 : 1), also braucht der Text auf Dunkel einen
eigenen Wert. Fehlt er, gilt `accent`; Seiten, die ihn nicht setzen, ändern
sich dadurch nicht.

**Umsetzung ohne Inline-Style.** Das Theme schreibt die Regeln beim Bauen in
das eine Stylesheet: eine kleine Klasse (`pc-` und ein Hash der Farbwerte)
pro Farbsatz, gesetzt auf `<html>` der Projektseite und auf die Karte. Die
CSP bleibt, wie sie ist. In jeder Sprachdatei des Projekts stehen die Farben
einzeln, Hugo hat für eine Seitenbündel-Datei keinen gemeinsamen Frontmatter.

Die Auswahl, die Niklas hatte:

- Reichweite: (a) nur der Inhalt der Projektseite, (b) Seite und Karte,
  (c) die ganze Seite samt Rahmen. Er hat **(c)** gewählt, plus die Karte.
- Farben: (a) wie auf stickler.tshia.ng, (b) ein einziges helleres Blau für
  alles, (c) eigene Werte. Er hat **(a)** gewählt.

## Consequences

- Wer die Farben eines Projekts ändert, ändert sie in jeder Sprachdatei.
- Das Stylesheet wächst um etwa 1,1 KB (Stickler und die Rücksetz-Klasse), nur wenn ein Projekt
  Farben hat. Ohne Projektfarben sind HTML und CSS Byte für Byte die von
  Release 3.
- Die Fläche der Hervorhebungskarte und der Hauptbutton sind bei Stickler im
  dunklen Schema kaum heller als der Grund (1,6 : 1). Der Text darauf hat
  einen Kontrast von über 11 : 1; die Form liest sich über Text und Schatten.
- Die Karte des hervorgehobenen Projekts zeigt „Neu!“ und den Hauptbutton in
  einem dunklen Ton der Projektfläche, nicht in `on_accent`. Weißer Text auf
  Blau darf nicht zu weißen Flächen mit hellem Text werden.
- Der Zähler, Links und Tags auf Sticklers Seite sind blau. Bilder und Favicon
  ändern sich nicht.
- Die Vorschaubilder für Link-Vorschauen von Stickler werden mit dem Blau
  gefüllt.
- Die Seite braucht Release 4 des Theme-Repos, bevor das Submodul darauf
  gesetzt wird.
