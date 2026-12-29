---
title: "Tiggidy Taggidy"
kind: app
status: published
year: 2026
summary: "Neue Songs machen sich auf dem Handy von selbst fertig: synchronisierte Lyrics, Genre, Stimmung, saubere Tags und ein gutes Cover (Android)."
cover: icon.svg
image: share.png
weight: 5
featured: true
highlight: true
card_image: share.png
# Violet: the colours of the app.
colors:
  accent: "#5B4AB8"
  on_accent: "#ffffff"
  accent_light: "#5B4AB8"
  accent_dark: "#B9ACF5"
# Only the processed variants go to public/, not the original PNGs.
build:
  publishResources: false
links:
  - label: "Download"
    ref: "/projekte/tiggidy-taggidy#get"
    card: true
    page: false
  - label: "Code auf GitHub"
    url: "https://github.com/niklastshiang/tiggidy-taggidy"
credit: "Songs in den Bildern von Josh Woodward ([joshwoodward.com](https://www.joshwoodward.com)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de)."
landing:
  badge: "Android · Kostenlos"
  headline: "Lyrics drin. Tags fertig. Du hast nichts getan."
  lead: "Du lädst einen Song aufs Handy, und Tiggidy Taggidy macht ihn fertig: mit synchronisierten Lyrics, Genre, Stimmung, den fehlenden Tags und einem guten Cover."
  buttons:
    - label: "Herunterladen"
      url: "#get"
    - label: "So funktioniert’s"
      url: "#how"
  facts:
    - title: "Auf deinem Handy"
      text: "Kein Konto, kein Audio-Upload"
    - title: "Von selbst"
      text: "Am Ladegerät, ohne einen Tipp"
    - title: "Rückgängig machen"
      text: "Geht für jeden Song"
    - title: "Kostenlos, offener Code"
      text: "GPL-Lizenz"
  hero:
    phones:
      - src: lyrics.png
        alt: "Songseite von „This Is Everything“ von Josh Woodward: das Feld „Synced lyrics“ mit 23 Zeilen, alle mit Zeit, die ersten drei sind zu sehen"
      - src: stickybee.png
        alt: "Songseite von „Stickybee“ von Josh Woodward: das Cover mit weißem Mond und Schwalbe auf Rot, darunter die Erkennung über MusicBrainz und das Feld „Synced lyrics“"
      - src: list.png
        alt: "Die Songliste, gefiltert nach „Woodward“: 14 Songs mit Cover und einem Fortschrittsbalken je Song; bei „Stickybee“ steht „Missing: cover“"
  features:
    title: "Was ein Song bekommt"
    items:
      - title: "Lyrics"
        text: "Von LRCLIB, mit Zeiten zum Mitlesen. Gibt es nur den Text, hört dein Handy den Song an und setzt die Zeiten selbst."
      - title: "Genre und Stimmung"
        text: "Das Genre kommt von MusicBrainz, oder dein Handy hört es heraus, aus 400 Stilen. Dazu bis zu drei Stimmungen."
      - title: "Tags"
        text: "Titel, Künstler, Album, Jahr und Tracknummer, wo sie fehlen. „(Official Video)“ fliegt raus. Auf Wunsch auch Album-Künstler und Disc-Nummer."
      - title: "Cover"
        text: "Fehlt es oder ist es zu klein, sucht die App ein besseres. Gefällt es dir nicht, wischst du zum nächsten."
      - title: "Tempo und Lautstärke"
        text: "Die App misst die BPM und trägt sie ein, wo noch keine stehen. Auf Wunsch misst sie auch die Lautstärke, damit dein Player alle Songs gleich laut spielt."
      - title: "Qualität"
        text: "Deine FLAC war mal eine MP3? Die App sieht es am Spektrum und sagt es dir. Kaputte Stellen zählt sie auch."
  steps:
    title: "So funktioniert’s"
    intro: "Beim ersten Start lädt die App ihre Modelle herunter, wenn du zustimmst. Danach geht es so."
    items:
      - title: "Song aufs Handy laden"
        text: "In den Ordner Music oder Download."
        image: list.png
        alt: "Die Songliste der App mit 14 Songs, oben ein Suchfeld und Filter"
      - title: "Handy ans Ladegerät"
        text: "Im WLAN geht es von selbst los. Keine Geduld? Tipp auf „Jetzt bearbeiten“."
        image: lyrics.png
        alt: "Ein Song mit fertig synchronisierten Lyrics: 23 Zeilen, alle mit Zeit"
      - title: "Musik hören"
        text: "Alles steht im Song selbst. Dein Player zeigt an, was er davon kennt. Was die App geändert hat, zeigt sie dir vorher und nachher."
        image: stickybee.png
        alt: "Die fertige Songseite von „Stickybee“: Cover, Erkennung über MusicBrainz und synchronisierte Lyrics"
  results:
    title: "Wie gut klappt das?"
    intro: "Gut, aber nicht perfekt. Was nicht passt, nimmst du zurück."
    items:
      - value: "78 %"
        text: "der Zeilen saßen auf eine Sekunde genau, wenn das Handy die Zeiten selbst gesetzt hat. Gemessen an 12 Songs."
      - value: "28 von 30"
        text: "herausgehörten Hauptgenres fand ich richtig. Ein deutscher Gangsta-Rap-Song wurde leider zu Grime."
      - value: "1 %"
        text: "der echten Dateien mit hoher Bitrate hält die App zu Unrecht für eine Fälschung."
  needs:
    title: "Was es braucht"
    items:
      - label: "Handy"
        value: "Android 16 oder neuer, 64-Bit-ARM; ausprobiert auf einem Pixel 6 und einem Pixel 9 Pro XL"
      - label: "App"
        value: "44 MB"
      - label: "Modelle"
        value: "382 MB für die Lyrics, 113 MB für Genre und Stimmung; nur für nicht-kommerzielle Nutzung"
      - label: "Arbeitsspeicher"
        value: "bis zu 1,2 GB, während das Handy Zeiten setzt; gemessen auf einem Pixel 9 Pro XL"
      - label: "Zeit"
        value: "meist Sekunden pro Song; etwa 5 Minuten, wenn das Handy die Zeiten selbst setzt"
      - label: "Sprachen"
        value: "Deutsch, Englisch, Französisch, Italienisch, Spanisch, Polnisch, Rumänisch, Niederländisch, Portugiesisch, Türkisch und Ukrainisch"
  statement:
    title: "Deine Songs verlassen nie dein Handy."
    text: "Du brauchst kein Konto. Zum Nachschlagen schickt die App Angaben wie Titel, Künstler, Album und Länge an LRCLIB und MusicBrainz, aber nie den Song. Nur wenn du einen AcoustID-Schlüssel verbindest, geht auch ein Fingerabdruck des Songs hinaus."
  get:
    title: "Tiggidy Taggidy herunterladen"
    items:
      - title: "Obtainium"
        text: "Installiert die App und hält sie aktuell."
        label: "Mit Obtainium installieren"
        url: "https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22ng.tshia.tiggidytaggidy%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fniklastshiang%2Ftiggidy-taggidy%22%2C%22author%22%3A%22niklastshiang%22%2C%22name%22%3A%22Tiggidy%20Taggidy%22%7D"
      - title: "GitHub"
        text: "Die APK aus dem neuesten Release, ohne automatische Updates."
        label: "APK herunterladen"
        url: "https://github.com/niklastshiang/tiggidy-taggidy/releases/latest"
gallery:
  - src: song.png
    alt: "Songseite von „Swansong“ von Josh Woodward: das Cover mit einem Seilknoten, „11 of 11 · meets the bar“, die Erkennung über MusicBrainz und die synchronisierten Lyrics"
  - src: settings.png
    alt: "Die Einstellungen als Kacheln: oben „Your bar“ mit allen 11 Punkten, darunter Cover, Lyrics, Work, Leave out sowie Genre und Stimmung, jede mit einem Bild und einer Zeile zum Stand"
  - src: everything.png
    alt: "Songseite von „This Is Everything“ von Josh Woodward: das Cover in Rot und Orange, „11 of 11 · meets the bar“ und die Erkennung über MusicBrainz"
---
