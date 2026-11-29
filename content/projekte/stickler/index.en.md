---
title: "Stickler"
kind: app
status: erschienen
year: 2026
summary: "Input: Song (mp3/flac/...). Output: Drum Sheet Music (MusicXML/PDF). Runs locally with open-source models, picked by benchmark."
cover: icon.svg
image: showcase.png
weight: 10
featured: true
highlight: true
# Only the processed variants go to public/, not the original PNGs.
build:
  publishResources: false
links:
  - label: "Website"
    url: "https://stickler.tshia.ng"
  - label: "Download"
    url: "https://stickler.tshia.ng/#get"
  - label: "Code on GitHub"
    url: "https://github.com/niklastshiang/stickler"
gallery:
  - src: showcase.png
    dark: showcase-dark.png
    alt: "Stickler in three overlapping windows: the analysis, the corrections and the finished drum sheet music"
  - src: sheet.png
    dark: sheet-dark.png
    alt: "Stickler showing the drum sheet music of Eyesplit, bar 6 marked"
  - src: analysing.png
    dark: analysing-dark.png
    alt: "The analysis steps: the hits found, the beat being found, the notes waiting"
  - src: corrections.png
    dark: corrections-dark.png
    alt: "The corrections sidebar next to the sheet: tempo, beats per bar, first beat"
source_hash: "0f64b0f14829870a19c47159343937917fcb9af8b2602b2a1a7ae6fa261894bf"
---

I'm a beginner on the drums. Do you know how hard it is to find sheet music for even slightly niche music? I do, because I looked.

Then I found a few services that can transcribe songs into sheet music. But I'm not crazy enough to spend €20 when I already have an active AI subscription.

And just like that, the thought was born: rebuilding this can't be rocket science. Even better: locally, so it runs on my own PC.

A dream come true.

Song in the images: “Eyesplit” by Shane Ivers ([silvermansound.com](https://www.silvermansound.com)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en); the notes are Stickler’s transcription of its drums.
