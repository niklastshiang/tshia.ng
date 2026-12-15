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
    url: "https://stickler.tshia.ng"
  - label: "Download"
    url: "https://stickler.tshia.ng/#get"
    card: true
  - label: "Code on GitHub"
    url: "https://github.com/niklastshiang/stickler"
credit: "Song in the images: “Eyesplit” by Shane Ivers ([silvermansound.com](https://www.silvermansound.com)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en); the notes are Stickler’s transcription of its drums."
gallery:
  - src: showcase.png
    dark: showcase-dark.png
    alt: "Stickler on three systems, five windows fanned out: macOS on the left, Linux in the middle with the finished drum sheet music, Windows on the right with the corrections and the analysis"
  - src: sheet.png
    dark: sheet-dark.png
    alt: "Stickler showing the drum sheet music of Eyesplit, bar 6 marked"
  - src: analysing.png
    dark: analysing-dark.png
    alt: "The analysis steps: the hits found, the beat being found, the notes waiting"
  - src: corrections.png
    dark: corrections-dark.png
    alt: "The corrections sidebar next to the sheet: tempo, beats per bar, first beat"
source_hash: "6c1118f078b29c777b9e43269c0f9a2073627e1e25aa917d66edcb72f3eeb13d"
---

How nice it would be to simply download the sheet music for a piece you like.
Some of the songs I like to listen to aren't exactly by unknown bands (take Electric Callboy, for example), yet finding the drum sheet music is, in some cases, still downright impossible.
With a lot of luck, someone put in the work and uploaded the sheet music to MuseScore.
With a bit less luck, that sorry outfit also wants to lure us into a subscription (little hint: no, thanks.
Subscriptions are the plague of modern software development.)

## The search went on

Okay, so what are the alternatives?
Take the sheet music from a pretty little book that doesn't exist?
Watch the drum playthroughs, if they exist, and quickly jot everything down?
Or even go by ear?
Of course there are also various services that can spit out sheet music from an MP3, for a bargain twenty euros a month (again: no, thanks.).
The price itself is fine, but not if I had to pay it every month.
And very slowly, an idea began to take shape.

## How hard could it be?

To have my own app built for me?
Why not use the evil AI to give an annoying subscription vendor some low-cost competition?
So I racked my brain for a few days and eventually decided to fire up Claude.

First up was benchmarking.
Hard to believe, but there are surprisingly many models trained to get sheet music out of audio.
Benchmarking them was a ton of work and made my laptop glow red hot.
So I decided to move it to Runpod, where you can rent graphics cards for a set amount of time at a reasonable price.
Better that than my laptop giving up the ghost.
After benchmarking the models and settling on what it should become, the actual project took shape: an app that runs locally and transcribes whatever music I throw at it.

At first I wanted a pure GTK app, because I like the look and I use GNOME on my OS #linuxftw.
Because my drum teacher has a Mac, macOS too.
And what can't be missing?
Good old Windows, which pretty much everyone uses.

Running everything on one core and supporting every interface, or rather every system, separately wasn't a particularly good idea.
Every new piece then had to be built three times, once for each system.
Even though good old Mr. Claude kindly takes a lot of the work off my hands, that's fairly error-prone and an enormous production effort.
A framework would probably have been the better choice and less time-consuming -- oh well, you live and learn.

I tried out a lot until I got where I wanted to be:
with the right skills, the right prompts, test-driven development and all sorts of other jumble.
With the right features, which in my opinion turned out pretty decent:

- A pretty welcome screen
- Proper rendering of the sheet music (light and dark)
- Export, really important, so you can edit the sheet music or load it onto another device
- Playback of the detected notes that follows along
- Repeat signs and optional simplification, so the same thing isn't shown seventeen times in a row
- Updates, backups, localisation

## In the future

Let's see what else I can squeeze in.
Detecting ghost notes would still be interesting, though that might require separating the volume levels.
I'm happy to add other languages if anyone wants them.
I'd also like to get the app into a few of the bigger app stores, so it reaches users who don't happen to follow me on GitHub.

And until then, I'll be busily hammering away at my electronic drum kit, trying to learn a few more complex songs.
Happy drumming!
