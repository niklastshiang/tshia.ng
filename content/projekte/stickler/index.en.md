---
title: "Stickler"
kind: app
status: published
year: 2026
summary: "Turn songs into sheet music for drums and piano, locally (Mac, Windows, Linux). The road from an idea through AI coding to a (finished?) app."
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
    url: "https://stickler.tshia.ng"
  - label: "Download"
    url: "https://stickler.tshia.ng/#get"
    card: true
    page: false
  - label: "Code on GitHub"
    url: "https://github.com/niklastshiang/stickler"
# The post about it: a link while the blog is on, its text on this page while it is hidden.
story: "/blog/wie-stickler-entstand"
credit: "Song in the images: “Eyesplit” by Shane Ivers ([silvermansound.com](https://www.silvermansound.com)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en); the notes are Stickler’s transcription of its drums."
landing:
  badge: "Mac, Windows and Linux · Free"
  headline: "Drop a song, get the sheet music."
  lead: "Stickler listens to a song and writes down what your instrument plays, the drums or the piano. Read it on screen, play along, or print it."
  buttons:
    - label: "Download Stickler"
      url: "#get"
    - label: "See how it works"
      url: "#how"
  facts:
    - title: "On your computer"
      text: "No account, no upload"
    - title: "Your instrument"
      text: "Drums and piano"
    - title: "Free and open source"
      text: "GPL licence"
    - title: "In four languages"
      text: "English, Deutsch, Español, Français"
  hero:
    image: showcase.png
    dark: showcase-dark.png
    trim: true
    alt: "Stickler on three systems, five windows fanned out: macOS on the left, Linux in the middle with the finished drum sheet music, Windows on the right with the corrections and the analysis"
  features:
    title: "Your instrument"
    intro: "Drums and piano, so far. You open a song once and switch above the sheet music."
    items:
      - title: "Drums"
        text: "What the kick, snare, toms, hi-hat and cymbals play, on one staff. Bars that repeat are written once, with repeat signs."
        details:
          - label: "Time"
            value: "about 15 seconds a song"
          - label: "To practise"
            value: "click along, or save the drum track"
      - title: "Piano"
        text: "What both hands play, on two staves. Stickler first separates the piano from the rest of the band."
        details:
          - label: "Time"
            value: "about 10 minutes a song, more on a slower computer"
          - label: "To practise"
            value: "hear the notes, or save the piano track"
  steps:
    title: "How it works"
    intro: "The first time, Stickler downloads its models. After that it goes like this."
    items:
      - title: "Open a song"
        text: "Drop an MP3, M4A, FLAC or WAV on Stickler, or choose one."
        image: mac-empty.png
        alt: "The empty Stickler window on macOS: it waits for a song (“Drop a Song Here”), below it the recently opened songs"
      - title: "Stickler listens"
        text: "It works out what your instrument plays, then the beat and the bars."
        image: win-analysing.png
        alt: "Stickler on Windows analysing “Eyesplit”: the hits are found, the beat and the bars are being found, the notes wait"
      - title: "Read and play along"
        text: "The sheet music follows the song, bar by bar."
        image: mac-sheet.png
        alt: "Stickler on macOS showing the drum sheet music of “Eyesplit”, bar 8 marked, the playback bar at the bottom"
      - title: "Save"
        text: "As a PDF to print or as MusicXML for MuseScore. You can also save your instrument’s track to practise with."
  results:
    title: "How accurate is it?"
    intro: "You can learn a song from it, but expect mistakes. Each instrument was measured on songs of its own, so the two numbers cannot be compared."
    items:
      - label: "Drums"
        value: "0.87"
        text: "out of 1 on 25 rock, metal and pop recordings, once mistakes in the sheet music they were compared with are taken out; otherwise 0.77."
      - label: "Piano"
        value: "0.91"
        text: "out of 1 on 20 band songs played by a computer, where every note is known. Real recordings are harder."
  needs:
    title: "What it needs"
    intro: "On its first start Stickler asks to download two models. The piano needs two more; it asks for those when you first use it. After that it works without the internet."
    items:
      - label: "Mac"
        value: "Apple silicon, macOS 26"
      - label: "Windows"
        value: "Windows 11 on a 64-bit PC (x64)"
      - label: "Linux"
        value: "a 64-bit PC (x86_64)"
      - label: "Memory"
        value: "about 1 GB for the drums, up to about 4 GB for the piano"
      - label: "Time"
        value: "for a 4-minute song on a laptop about 15 s for the drums and 10 minutes for the piano; on a slower PC the piano can take 25"
      - label: "Disk"
        value: "about 1.8 GB for the models, 1.2 GB more for the drum track, 3 GB more for the piano"
  statement:
    title: "Your songs never leave your computer."
    text: "You need no account, and Stickler collects nothing about you. It goes online to download its models (it asks first) and to look for updates (you can turn that off)."
    link:
      label: "The privacy statement"
      url: "https://stickler.tshia.ng/privacy.html"
  get:
    title: "Download Stickler"
    intro: "Free – today only!!!11 (just kidding). Which version would you like?"
    items:
      - title: "Mac"
        text: "Apple silicon, macOS 26"
        label: "Download"
        url: "https://stickler.tshia.ng/#get"
      - title: "Windows"
        text: "Windows 11, Intel or AMD (x64)"
        label: "Download"
        url: "https://stickler.tshia.ng/#get"
      - title: "Linux"
        text: "Ubuntu, Fedora, Flatpak, AppImage"
        label: "Download"
        url: "https://stickler.tshia.ng/#get"
gallery:
  - src: sheet.png
    dark: sheet-dark.png
    alt: "Stickler showing the drum sheet music of Eyesplit, bar 6 marked"
  - src: analysing.png
    dark: analysing-dark.png
    alt: "The analysis steps: the hits found, the beat being found, the notes waiting"
  - src: corrections.png
    dark: corrections-dark.png
    alt: "The corrections sidebar next to the sheet: tempo, beats per bar, first beat"
source_hash: "644e70f84f5141633ca8d00a4bfb79c57f5809efc4f6517c208ffa64827eca62"
---
