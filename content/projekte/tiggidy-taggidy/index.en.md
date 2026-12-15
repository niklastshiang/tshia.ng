---
title: "Tiggidy Taggidy"
kind: app
status: published
year: 2026
summary: "New songs finish themselves on your phone: synced lyrics, genre, mood, clean tags and a good cover (Android)."
cover: icon.svg
image: share.png
weight: 15
featured: true
highlight: false
draft: true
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
  - label: "Obtainium"
    url: "https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22ng.tshia.tiggidytaggidy%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fniklastshiang%2Ftiggidy-taggidy%22%2C%22author%22%3A%22niklastshiang%22%2C%22name%22%3A%22Tiggidy%20Taggidy%22%7D"
    card: true
    page: false
  - label: "GitHub, newest release"
    url: "https://github.com/niklastshiang/tiggidy-taggidy/releases/latest"
    page: false
  - label: "Code on GitHub"
    url: "https://github.com/niklastshiang/tiggidy-taggidy"
credit: "Songs in the images by Josh Woodward ([joshwoodward.com](https://www.joshwoodward.com)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en)."
landing:
  badge: "Android · Free"
  headline: "Lyrics synced. Tags done. You did nothing."
  lead: "You download a song to your phone, and Tiggidy Taggidy finishes it: with synced lyrics, genre, mood, the missing tags and a good cover."
  buttons:
    - label: "Get it"
      url: "#get"
    - label: "See how it works"
      url: "#how"
  facts:
    - title: "On your phone"
      text: "No account, no audio upload"
    - title: "By itself"
      text: "At the charger, without a tap"
    - title: "Undo"
      text: "For every song"
    - title: "Free and open source"
      text: "GPL licence"
  hero:
    phones:
      - src: lyrics.png
        alt: "Song page of “This Is Everything” by Josh Woodward: the “Synced lyrics” box with 23 lines, all timed, the first three in view"
      - src: stickybee.png
        alt: "Song page of “Stickybee” by Josh Woodward: the cover with a white moon and a swallow on red, below it the recognition through MusicBrainz and the “Synced lyrics” box"
      - src: list.png
        alt: "The song list, filtered by “Woodward”: 14 songs with a cover and a progress bar each; “Stickybee” says “Missing: cover”"
  features:
    title: "What a song gets"
    items:
      - title: "Lyrics"
        text: "From LRCLIB, with times to read along. When there is only the text, your phone listens to the song and sets the times itself."
      - title: "Genre and mood"
        text: "The genre comes from MusicBrainz, or your phone hears it, out of 400 styles. Plus up to three moods."
      - title: "Tags"
        text: "Title, artist, album, year and track number where they are missing. “(Official Video)” gets thrown out."
      - title: "Cover"
        text: "If it is missing or too small, the app looks for a better one. Don’t like it? Swipe to the next."
      - title: "Tempo"
        text: "The app measures the BPM and writes it where there is none yet."
      - title: "Quality"
        text: "Your FLAC used to be an MP3? The app sees it in the spectrum and tells you. It counts damaged places, too."
  steps:
    title: "How it works"
    intro: "On its first start the app downloads its models, if you agree. After that it goes like this."
    items:
      - title: "Download a song to your phone"
        text: "Into the folder Music or Download."
        image: list.png
        alt: "The app’s song list with 14 songs, a search field and filters on top"
      - title: "Plug the phone in"
        text: "On Wi-Fi it starts by itself. No patience? Tap “Synchronise now”."
        image: lyrics.png
        alt: "A song with its synced lyrics finished: 23 lines, all timed"
      - title: "Listen to music"
        text: "Everything is in the song itself. Your player shows what it knows of it."
        image: stickybee.png
        alt: "The finished song page of “Stickybee”: cover, recognition through MusicBrainz and synced lyrics"
  results:
    title: "How well does it work?"
    intro: "Well, but not perfectly. What doesn’t fit, you take back."
    items:
      - value: "78 %"
        text: "of the lines were within one second when the phone set the times itself. Measured on 12 songs."
      - value: "28 of 30"
        text: "main genres heard by the phone were right to my ears. A German gangsta rap song sadly became Grime."
      - value: "1 %"
        text: "of the real high-bitrate files are wrongly taken for a fake."
  needs:
    title: "What it needs"
    items:
      - label: "Phone"
        value: "Android 16 or newer, 64-bit ARM; tried on a Pixel 6"
      - label: "App"
        value: "44 MB"
      - label: "Models"
        value: "441 MB for the lyrics, 113 MB for genre and mood; for non-commercial use only"
      - label: "Memory"
        value: "about 2.8 GB while the phone sets times"
      - label: "Time"
        value: "usually seconds a song; 7 to 14 minutes on a Pixel 6 when the phone sets the times itself"
  statement:
    title: "Your songs never leave your phone."
    text: "You need no account. To look a song up, the app sends details such as title, artist, album and length to LRCLIB and MusicBrainz, but never the song. Only if you connect an AcoustID key does a fingerprint of the song go out, too."
  get:
    title: "Get Tiggidy Taggidy"
    items:
      - title: "Obtainium"
        text: "Installs the app and keeps it up to date."
        label: "Get it with Obtainium"
        url: "https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22ng.tshia.tiggidytaggidy%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fniklastshiang%2Ftiggidy-taggidy%22%2C%22author%22%3A%22niklastshiang%22%2C%22name%22%3A%22Tiggidy%20Taggidy%22%7D"
      - title: "GitHub"
        text: "The APK from the newest release, without automatic updates."
        label: "Download the APK"
        url: "https://github.com/niklastshiang/tiggidy-taggidy/releases/latest"
gallery:
  - src: song.png
    alt: "Song page of “Swansong” by Josh Woodward: the cover with a rope knot, “11 of 11 · meets the bar”, the recognition through MusicBrainz and the synced lyrics"
  - src: settings.png
    alt: "The settings under “Your bar”: switches for title, artist, album, year, track number, cover, subgenre, mood, BPM, synced lyrics and quality"
  - src: everything.png
    alt: "Song page of “This Is Everything” by Josh Woodward: the cover in red and orange, “11 of 11 · meets the bar” and the recognition through MusicBrainz"
source_hash: "e09b3965feaf5f39a64d099177473d66cbb7406c7299dc4abc1acf3680aa2f9e"
---
