---
title: "Stickler"
kind: app
status: published
year: 2026
summary: "Songs lokal in Noten für Schlagzeug und Klavier verwandeln (Mac, Windows, Linux). Der Weg von einer Idee über AI-Coding zu einer (fertigen?) App."
cover: icon.svg
image: showcase.png
weight: 10
featured: true
highlight: true
# The colours of stickler.tshia.ng: night blue with white text, and the blue
# text on light and on dark backgrounds.
colors:
  accent: "#183a63"
  on_accent: "#ffffff"
  accent_light: "#1a5fb4"
  accent_dark: "#99c1f1"
# Only the processed variants go to public/, not the original PNGs.
build:
  publishResources: false
links:
  - label: "Website"
    url: "https://stickler.tshia.ng/de/"
  - label: "Download"
    url: "https://stickler.tshia.ng/de/#get"
    card: true
  - label: "Code auf GitHub"
    url: "https://github.com/niklastshiang/stickler"
credit: "Song in den Bildern: „Eyesplit“ von Shane Ivers ([silvermansound.com](https://www.silvermansound.com)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de); die Noten sind Sticklers Transkription des Schlagzeugs."
gallery:
  - src: showcase.png
    dark: showcase-dark.png
    alt: "Stickler auf drei Systemen, fünf Fenster als Fächer: links macOS, in der Mitte Linux mit den fertigen Schlagzeugnoten, rechts Windows mit den Korrekturen und der Analyse"
  - src: sheet.png
    dark: sheet-dark.png
    alt: "Stickler zeigt die Schlagzeugnoten von Eyesplit, Takt 6 ist markiert"
  - src: analysing.png
    dark: analysing-dark.png
    alt: "Die Schritte der Analyse: Schläge gefunden, Takt wird gesucht, Noten warten"
  - src: corrections.png
    dark: corrections-dark.png
    alt: "Die Seitenleiste für Korrekturen neben den Noten: Tempo, Schläge pro Takt, die Eins"
---

Wie schön es doch wäre, sich die Noten für ein Musikstück, das einem gefällt, einfach herunterzuladen.
Einige Songs, die ich gerne höre, sind nicht gerade von unbekannten Bands (nehmen wir doch beispielsweise Electric Callboy), aber die Noten für das Schlagzeug zu finden, ist in einigen Fällen dennoch ein Ding der Unmöglichkeit.
Mit einer Menge Glück war jemand fleißig und hat die Noten auf MuseScore gestellt.
Mit etwas weniger Glück will uns dieser Saftladen auch in ein Abo locken (kleiner Hint: nein, danke.
Abos sind die Pest moderner Softwareentwicklung.)

## Die Suche ging weiter

Okay, was gibt es für Alternativen?
Die Noten aus einem hübschen Büchlein nehmen, das nicht existiert?
Mir die Drum-Playthroughs anschauen, sofern sie existieren, und schnell mitschreiben?
Oder gar nach meinem Gehör vorgehen?
Natürlich gibt es auch diverse Anbieter, die mir auf Basis einer MP3 Noten auswerfen können, für einen günstigen Zwanni im Monat (nochmal: nein, danke).
Der Preis an sich ist akzeptabel, aber nicht, wenn ich ihn monatlich zahlen würde.
Und ganz langsam hat sich in mir eine Idee gebildet.

## Wie schwierig konnte es denn sein?

Sich seine eigene App erstellen zu lassen?
Warum nicht die böse AI verwenden, um einem lästigen Anbieter von Abo-Modellen kostengünstige Konkurrenz zu machen?
Also habe ich ein paar Tage herumgehirnt und irgendwann beschlossen, Claude anzuwerfen.

Ganz zu Beginn stand das Benchmarking an.
Man mag es kaum glauben, doch es existieren überraschend viele Modelle, die darauf trainiert sind, aus Musik Noten zu bekommen.
Ihr Benchmarking war ein Heidenaufwand, der meinen Laptop ordentlich zum Glühen gebracht hat.
Deshalb beschloss ich, es auf Runpod auszulagern, wo man halbwegs günstig Grafikkarten für eine bestimmte Dauer anmieten kann.
Lieber das, als dass mir mein Laptop abschmiert.
Nach erfolgreichem Benchmarking der Modelle und der Festlegung, was es werden sollte, stand das eigentliche Projekt: eine App, die lokal läuft und die Musik, die ich hineinschmeiße, transkribiert.

Am Anfang wollte ich eine reine GTK-App, weil mir die Optik gefällt und ich GNOME auf meinem OS nutze #linuxftw.
Weil mein Schlagzeuglehrer einen Mac hat, auch noch macOS.
Und was darf nicht fehlen?
Das gute alte Windows, das so ungefähr jeder nutzt.

Es war keine besonders gute Idee, alles auf einem Kern laufen zu lassen und jede Oberfläche bzw. jedes System einzeln zu unterstützen.
Bei jedem neuen Teilstück mussten dann drei Teile gebaut werden, für jedes System einzeln.
Obwohl mir dankenswerterweise der gute Herr Claude einen großen Teil der Arbeit abnimmt, ist das eher fehleranfällig und ein enormer Produktionsaufwand.
Ein Framework wäre wohl die bessere Wahl gewesen und weniger zeitaufwändig -- tjaja, man lernt nie aus.

Ich habe eine Menge herumprobiert, bis ich so weit war, wie ich es wollte:
Mit den passenden Skills, den passenden Prompts, Test-Driven-Development und anderem Kuddelmuddel.
Mit den passenden Features, die meines Erachtens ganz passabel geworden sind:

- Ein hübscher Begrüßungsscreen
- Die richtige Darstellung der Noten (hell und dunkel)
- Export, ganz wichtig, um auch die Noten zu bearbeiten oder sich auf ein anderes Gerät zu laden
- Das mitlaufende Playback der erkannten Noten
- Wiederholungszeichen und aktivierte Vereinfachung, sodass nicht siebzehn Mal hintereinander das Gleiche angezeigt wird
- Updates, Sicherung, Lokalisierung

## In Zukunft

Mal schauen, was ich noch so hineinbekommen kann.
Die Erkennung von Ghost Notes ist noch interessant, dafür ist allerdings die Trennung der Lautstärken vielleicht nötig.
Andere Sprachen, wenn sie jemand wünscht, füge ich gerne hinzu.
Ebenfalls würde ich die App gerne in ein paar der größeren App Stores bekommen, damit sie auch Nutzer erreicht, die mir nicht gerade auf GitHub folgen.

Und bis dahin klopfe ich eifrig auf mein E-Schlagzeug und versuche, ein paar komplexere Songs zu lernen.
Happy Drumming!
