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
highlight: false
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
    page: false
  - label: "Code auf GitHub"
    url: "https://github.com/niklastshiang/stickler"
# The post about it: a link while the blog is on, its text on this page while it is hidden.
story: "/blog/wie-stickler-entstand"
credit: "Song in den Bildern: „Eyesplit“ von Shane Ivers ([silvermansound.com](https://www.silvermansound.com)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de); die Noten sind Sticklers Transkription des Schlagzeugs."
landing:
  badge: "Mac, Windows und Linux · Kostenlos"
  headline: "Song rein, Noten raus."
  lead: "Stickler hört sich einen Song an und schreibt auf, was dein Instrument spielt, Schlagzeug oder Klavier. Lies es am Bildschirm, spiel mit oder druck es aus."
  buttons:
    - label: "Stickler herunterladen"
      url: "#get"
    - label: "So funktioniert’s"
      url: "#how"
  facts:
    - title: "Auf deinem Computer"
      text: "Kein Konto, kein Upload"
    - title: "Dein Instrument"
      text: "Schlagzeug und Klavier"
    - title: "Kostenlos, offener Code"
      text: "GPL-Lizenz"
    - title: "In vier Sprachen"
      text: "Deutsch, English, Español, Français"
  hero:
    image: showcase.png
    dark: showcase-dark.png
    trim: true
    alt: "Stickler auf drei Systemen, fünf Fenster als Fächer: links macOS, in der Mitte Linux mit den fertigen Schlagzeugnoten, rechts Windows mit den Korrekturen und der Analyse"
  features:
    title: "Dein Instrument"
    intro: "Bisher Schlagzeug und Klavier. Du öffnest einen Song einmal und schaltest über den Noten um."
    items:
      - title: "Schlagzeug"
        text: "Was Bass Drum, Snare, Toms, Hi-Hat und Becken spielen, in einem Notensystem. Takte, die sich wiederholen, stehen nur einmal da, mit Wiederholungszeichen."
        details:
          - label: "Zeit"
            value: "etwa 15 Sekunden pro Song"
          - label: "Zum Üben"
            value: "Klicks zum Mitspielen oder die Schlagzeugspur zum Speichern"
      - title: "Klavier"
        text: "Was beide Hände spielen, in zwei Notensystemen. Stickler trennt das Klavier zuerst vom Rest der Band."
        details:
          - label: "Zeit"
            value: "etwa 10 Minuten pro Song, auf einem langsameren Computer mehr"
          - label: "Zum Üben"
            value: "die Töne zum Mithören oder die Klavierspur zum Speichern"
  steps:
    title: "So funktioniert’s"
    intro: "Beim ersten Mal lädt Stickler noch seine Modelle herunter. Danach geht es so."
    items:
      - title: "Song öffnen"
        text: "Zieh eine MP3-, M4A-, FLAC- oder WAV-Datei auf Stickler oder wähl eine aus."
        image: mac-empty.png
        alt: "Das leere Stickler-Fenster unter macOS: Es wartet auf einen Song („Drop a Song Here“), darunter die zuletzt geöffneten Songs"
      - title: "Stickler hört zu"
        text: "Es hört heraus, was dein Instrument spielt, und findet dann Beat und Takte."
        image: win-analysing.png
        alt: "Stickler unter Windows bei der Analyse von „Eyesplit“: Die Schläge sind gefunden, Beat und Takte werden gesucht, die Noten warten"
      - title: "Lesen und mitspielen"
        text: "Die Noten laufen Takt für Takt mit dem Song mit."
        image: mac-sheet.png
        alt: "Stickler unter macOS zeigt die Schlagzeugnoten von „Eyesplit“, Takt 8 ist markiert, unten die Leiste zur Wiedergabe"
      - title: "Speichern"
        text: "Als PDF zum Drucken oder als MusicXML für MuseScore. Auch die Spur deines Instruments kannst du zum Üben speichern."
  results:
    title: "Wie genau ist es?"
    intro: "Du kannst damit einen Song lernen, aber rechne mit Fehlern. Jedes Instrument wurde an eigenen Songs gemessen, die beiden Zahlen lassen sich also nicht vergleichen."
    items:
      - label: "Schlagzeug"
        value: "0,87"
        text: "von 1 bei 25 Rock-, Metal- und Pop-Aufnahmen, wenn man die Fehler in den Noten herausrechnet, mit denen verglichen wurde; sonst 0,77."
      - label: "Klavier"
        value: "0,91"
        text: "von 1 bei 20 Band-Songs, die ein Computer spielt und bei denen jede Note bekannt ist. Echte Aufnahmen sind schwerer."
  needs:
    title: "Was es braucht"
    intro: "Beim ersten Start fragt Stickler, ob es zwei Modelle herunterladen darf. Das Klavier braucht noch zwei; danach fragt es, wenn du es zum ersten Mal benutzt. Sind die Modelle da, funktioniert es ohne Internet."
    items:
      - label: "Mac"
        value: "Apple Silicon, macOS 26"
      - label: "Windows"
        value: "Windows 11 auf einem 64-Bit-PC (x64)"
      - label: "Linux"
        value: "ein 64-Bit-PC (x86_64)"
      - label: "Arbeitsspeicher"
        value: "etwa 1 GB fürs Schlagzeug, bis etwa 4 GB fürs Klavier"
      - label: "Zeit"
        value: "für einen 4-Minuten-Song auf einem Laptop etwa 15 s fürs Schlagzeug und 10 Minuten fürs Klavier; auf einem langsameren PC kann das Klavier 25 dauern"
      - label: "Speicherplatz"
        value: "etwa 1,8 GB für die Modelle, 1,2 GB mehr für die Schlagzeugspur, 3 GB mehr fürs Klavier"
  statement:
    title: "Deine Songs verlassen nie deinen Computer."
    text: "Du brauchst kein Konto, und Stickler sammelt nichts über dich. Es geht online, um seine Modelle zu laden (vorher fragt es) und um nach Updates zu sehen (das kannst du abschalten)."
    link:
      label: "Die Datenschutzerklärung"
      url: "https://stickler.tshia.ng/de/privacy.html"
  get:
    title: "Stickler herunterladen"
    intro: "Kostenlos – nur noch heute!!!11 (kleiner Scherz). Welche Version hättest du denn gerne?"
    items:
      - title: "Mac"
        text: "Apple Silicon, macOS 26"
        label: "Herunterladen"
        url: "https://stickler.tshia.ng/de/#get"
      - title: "Windows"
        text: "Windows 11, Intel oder AMD (x64)"
        label: "Herunterladen"
        url: "https://stickler.tshia.ng/de/#get"
      - title: "Linux"
        text: "Ubuntu, Fedora, Flatpak, AppImage"
        label: "Herunterladen"
        url: "https://stickler.tshia.ng/de/#get"
gallery:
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
