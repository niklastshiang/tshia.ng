<h1 align="center">
  <code>SÄKSIBOII://THEME</code>
</h1>

<p align="center">
  <strong>A loud Hugo theme for a personal site.</strong><br/>
  <em>A full-bleed photo with your name, your projects as big cards, a small blog. No JavaScript, no cookies, no tracking.</em>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/niklastshiang/saeksiboii/main/docs/badges/facts-hugo.svg" alt="Hugo 0.165.0 or newer" />
  <img src="https://raw.githubusercontent.com/niklastshiang/saeksiboii/main/docs/badges/facts-javascript.svg" alt="JavaScript: none" />
  <img src="https://raw.githubusercontent.com/niklastshiang/saeksiboii/main/docs/badges/facts-cookies.svg" alt="cookies: none" />
  <img src="https://raw.githubusercontent.com/niklastshiang/saeksiboii/main/docs/badges/facts-accessibility.svg" alt="axe: WCAG 2 AA" />
  <a href="LICENSE"><img src="https://raw.githubusercontent.com/niklastshiang/saeksiboii/main/docs/badges/facts-license.svg" alt="license: GPL-3.0-or-later" /></a>
</p>

<p align="center"><sub>Badges: <a href="scripts/badges">scripts/badges</a>, rendered with <a href="https://shieldcn.dev">shieldcn</a>.</sub></p>

<p align="center">
  <a href="https://niklastshiang.github.io/saeksiboii/"><strong>Demo</strong></a> ·
  <a href="#-what-it-can-do">What it can do</a> ·
  <a href="#-install">Install</a> ·
  <a href="#-configure">Configure</a> ·
  <a href="#-content">Content</a> ·
  <a href="#-develop">Develop</a> ·
  <a href="#-license">License</a>
</p>

![The demo's start page: a man in a suit and sunglasses in front of a dark red wall, the name Mister Säksiboii on the right; beside it the projects on a phone](https://raw.githubusercontent.com/niklastshiang/saeksiboii/main/images/screenshot.png)

The design of [tshia.ng](https://tshia.ng), the site of Niklas Tshiang Tshiananga, as a theme
anyone can use. It was built there and still runs there; the history before the move is in the
[tshia.ng repository](https://github.com/niklastshiang/tshia.ng).

---

## `> WHAT IT CAN DO`

### A first screen that is all you

- **Your photo, edge to edge,** with your name set huge over it, one word per line, and jump
  links to your projects, your blog and a "Now" page.
- **Phones get their own crop.** You pick the middle of the portrait cut-out
  (`hero_focus`), and whether the text sits at the top or the bottom of it.
- **Text where the photo is dark.** Name and links go right-bottom, right-top or left-bottom.
  The check script measures the contrast of every word on the actual photo, on desktops and
  on phones.
- **No photo?** Then your name stands big on the accent colour.

### Projects that show off

- **Big cards** with a kind (app, book, website, or one you make up), a status (in progress,
  published, discontinued) and a year.
- **One project in your accent colour,** first in the list, with a "New!" sticker.
- **A gallery that scrolls sideways** and snaps to each picture, without a line of JavaScript.
  Screenshots can come in a light and a dark version; the browser shows the one that fits.
- **Buttons on the card** for the links that matter (download, buy, source), the rest on the
  project's page.

### A small blog

- **Tags, reading time, a teaser** from the start of the text or your own description, and a
  thumbnail if you want one.
- **RSS, and Atom too** if you like. Opened in a browser, the feeds do not show raw XML:
  they explain what a feed is and how to subscribe, styled with CSS, no XSLT.

### No JavaScript, still fun

- **Kaomojis** at the end of posts, in empty lists and on the 404 page. (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧
- **A visitor counter like it's 1999,** with pixel digits. It counts nothing: you set the
  number.
- **A "this site runs without JavaScript" badge** in the footer.
- **`curl` your site.** The start page also exists as plain text with ANSI colours in your
  accent colour, made for the terminal. A three-line server rule hands it to `curl`.
- **Printing works.** Light pages whatever the screen shows, without navigation or buttons,
  and a small note at the end.
- **Arrows after links** that lead to other sites.

Every extra can be switched off.

### Fast, private, accessible

- **No JavaScript, no cookies, no requests to anyone else.** Fonts (Unbounded, Figtree,
  Space Mono) are part of the theme. A strict Content Security Policy without scripts fits it.
- **Small:** the demo's start page is about 105 KB without the photo.
- **Images** in several widths as WebP, with `srcset`, width and height, so nothing jumps
  while loading.
- **Light and dark** follow the system setting; dark when there is none.
- **Checked with axe against WCAG 2 AA** in light and dark, with valid HTML and CSS and no
  broken links. Every push runs these checks.

### Yours

- **Your accent colour** in three lines of config; the terminal version follows it.
- **Your own CSS** in `assets/css/custom.css`, added at the end, with every design token as a
  custom property.
- **One language or several,** with a language switch and `hreflang`. Interface texts in
  English and German; add your own language with one file.
- **Found and verified:** JSON-LD for your person with your profiles, link previews with your
  picture, and `rel="me"` on your profile links so Mastodon shows your site as verified.

---

## `> INSTALL`

Hugo **0.165.0 or newer**, standard edition (the extended edition works too, but is not needed).
Older versions reserve `kind` in front matter.

Add the theme as a Git submodule and name it in your `hugo.toml`:

```console
git submodule add https://github.com/niklastshiang/saeksiboii.git themes/saeksiboii
```

```toml
theme = "saeksiboii"
```

To try the demo locally:

```console
cd themes/saeksiboii/exampleSite
hugo server --themesDir ../..
```

---

## `> CONFIGURE`

Hugo takes some settings only from the site, not from a theme. Copy these into your
`hugo.toml` (the demo's [`exampleSite/hugo.toml`](exampleSite/hugo.toml) is a complete
example):

```toml
baseURL = "https://example.org/"
title = "Mister Säksiboii"  # shown big on the start page, one word per line
theme = "saeksiboii"

# Tags have one page each; there is no overview of all tags.
disableKinds = ["taxonomy"]
enableRobotsTXT = true

[outputs]
  home = ["html", "rss"]    # add "terminal" for the curl version
  term = ["html"]

# Optional: an Atom feed beside RSS for the blog.
[[cascade]]
  outputs = ["html", "rss", "atom"]
  [cascade.target]
    kind = "section"
    path = "/blog"

[params]
  author = "Mister Säksiboii"
  description = "One sentence about you, for search engines and link previews."
  now = "/now"              # a page linked as "Now" from the start page; leave out for none

  # Profiles in the footer and in the JSON-LD (sameAs), in this order.
  # icon: one of signal, telegram, github, mastodon (data/icons.yaml).
  [[params.profiles]]
    name = "Mastodon"
    icon = "mastodon"
    url = "https://mastodon.example/@saeksiboii"
```

### Sections

The theme finds your projects and your blog by their Hugo **type**: `projects` and `blog`. A
section in `content/projects/` or `content/blog/` has that type on its own. If you name it
differently, give it the type with a cascade, for example for `content/work/`:

```toml
[[cascade]]
  type = "projects"
  [cascade.target]
    path = "{/work,/work/**}"
```

Pages in the menus `main` (header) and `footer` (small links at the bottom) are set in their
front matter:

```yaml
menus:
  main:
    weight: 10
```

### Colours

```toml
[params.colors]
  accent = "#2f6fdf"        # the accent surface, buttons, accent text on dark
  on_accent = "#ffffff"     # text on the accent surface
  accent_light = "#1d4a9e"  # accent text on light backgrounds and in print
```

All three are optional. Without `accent_light`, the theme mixes it from `accent` and black.
Check the contrast of your own colours; the default orange is checked, and so is the demo's
lilac (`accent = "#cf7bd8"`, `accent_light = "#83339e"`).

For anything else, put CSS into `assets/css/custom.css` in your site. The theme adds it at the
end of its stylesheet, so it can change the custom properties in
[`assets/css/tokens.css`](assets/css/tokens.css) and any rule.

### Extras

| Extra | How to switch it | Default |
|---|---|---|
| Kaomojis at the end of posts, in empty lists, on the 404 page | `params.extras.kaomoji = false` | on |
| "This site runs without JavaScript" badge, linking to disable-javascript.org | `params.extras.nojs_badge = false` | on |
| A note at the end of printed pages | `params.extras.print_note = false` | on |
| An arrow after links to other sites | `params.extras.external_arrow = false` | on |
| A made-up visitor counter in the footer (nothing is counted) | `params.counter = 1337`, the number to show | off |
| Atom feed for the blog | the cascade above | off |
| Text version of the start page for `curl` | `"terminal"` in `[outputs] home`, plus a server rule | off |

The text version is `/terminal.txt` (and `/<lang>/terminal.txt`), plain text with ANSI colours.
Hugo only builds it; your web server has to hand it to `curl`. With Caddy:

```caddyfile
@curl {
	path /
	header User-Agent curl/*
	file /terminal.txt
}
header @curl Content-Type "text/plain; charset=utf-8"
header / Vary User-Agent
rewrite @curl /terminal.txt
```

### Texts

The interface texts are in [`i18n/en.yaml`](i18n/en.yaml) and [`i18n/de.yaml`](i18n/de.yaml).
To change one, or to add a language, put a file with the same keys into your site's `i18n/`.
Project kinds are keys `kind_<name>` with `one` and `other`; a new kind needs only that.

---

## `> CONTENT`

### Start page (`content/_index.md`)

```yaml
---
title: "Hello!"
hero: hero.jpg            # a photo next to this file, landscape, 2400 px wide or more
hero_alt: "What the photo shows"
hero_text: right-bottom   # where name and links sit on wide screens: right-bottom, right-top, left-bottom
hero_focus: 0.5           # phones: the middle of the portrait crop, 0 (left) to 1 (right)
hero_text_phone: bottom   # phones: bottom or top, for photos that are light at the bottom
build:
  publishResources: false # only the resized photos go to public/
---

A few sentences about you, shown below the photo.
```

### Projects (`content/projects/<name>/index.md`)

```yaml
---
title: "Pocket Synth"
summary: "One sentence, on the card and as the lead of the page."
kind: app                 # app, book, website, or your own (see Texts)
status: published         # in-progress, published, discontinued
year: 2026
cover: icon.svg           # small next to the title, or large on cards without a gallery
image: shot-1.png         # for link previews
weight: 10                # order; the highlighted project comes first
featured: true            # show on the start page
highlight: true           # the card in the accent colour; at most one project
links:
  - label: "Download"
    url: "https://example.org/download"
    card: true            # also a button on the card
gallery:                  # a scrolling gallery, no JavaScript
  - src: shot-1.png
    dark: shot-1-dark.png # optional, shown in dark mode
    alt: "What the picture shows"
credit: "Optional line below the gallery, Markdown allowed."
---
```

Run `hugo new projects/<name>/index.md` to start from the archetype.

### Blog posts (`content/blog/<name>/index.md`)

```yaml
---
title: "Why I build small apps"
date: 2026-11-20
tags: ["apps", "craft"]
description: "Optional; otherwise the start of the text is the teaser."
image: picture.jpg        # optional thumbnail in the list, and for link previews
---
```

### Other pages

Every other page uses a simple text layout. `image:` in any page's front matter sets its link
preview picture; `params.image` (a file in your `assets/`) is the fallback, then the start
photo.

Images in the text go through the shortcode `figure`, so they get the same treatment as all
other pictures:

```markdown
{{</* figure src="picture.jpg" alt="What it shows" caption="Optional" */>}}
```

---

## `> DEVELOP`

Nothing needs to be installed except `bash`, `git`, `python3` and, for the full check,
`podman`.

```console
git clone https://github.com/niklastshiang/saeksiboii.git
cd saeksiboii/
scripts/hugo server --source exampleSite   # demo at http://localhost:1313/saeksiboii/
scripts/check                              # everything below, from scratch
```

- **`scripts/hugo`** runs the pinned Hugo version and downloads it into `.bin/` on first use;
  `HUGO_MIN=1 scripts/hugo` runs the oldest supported one. The download is verified against
  checksums stored in the script.
- **`scripts/check`** builds the demo and runs nine checks; it exits on the first failure and
  must be green before every commit. CI runs the same script.

| Step | What it checks |
|---|---|
| 1 | The demo builds with Hugo 0.165.0 and with the pinned version, without warnings |
| 2 | No JavaScript, no external resources, nothing inline |
| 3 | Two variants: one language; every extra off, with own colours |
| 4 | Links, below the subpath `/saeksiboii/` (htmltest) |
| 5 | Valid HTML and CSS (Nu Html Checker) |
| 6 | Accessibility in light and dark (pa11y with axe) |
| 7 | Contrast of the text on the photo, on desktops and phones |
| 8 | Size budget of the start page |
| 9 | Workflows: actions pinned to commits, permissions set |

Steps 4 to 8 run in containers pinned by digest, with no network, so podman is the only
requirement.

- **`scripts/shots`** builds `images/screenshot.png` and `images/tn.png` for
  [themes.gohugo.io](https://themes.gohugo.io) from the demo. It needs ImageMagick 7.
- **`scripts/badges`** renders the badges above into `docs/badges/`.

The workflow [`.github/workflows/theme.yml`](.github/workflows/theme.yml) runs `scripts/check`
on every push and pull request; on `main` it then publishes the demo to GitHub Pages.
Dependabot keeps the actions and pa11y current. Changes are listed in
[`CHANGELOG.md`](CHANGELOG.md).

---

## `> ORIGIN`

The code of this theme comes from an AI: Claude (Anthropic) wrote, tested and documented it in
Claude Code, first for tshia.ng, then as this theme. Niklas sets the goals, makes every
decision and approves the result. The demo's texts were written by Claude as well.

---

## `> LICENSE`

The theme is free software under the **GNU General Public License, version 3 or later**
([`LICENSE`](LICENSE)). A site that uses it does not become GPL: your texts and pictures are
yours. If you change the theme and pass the changed version on, it stays under the GPL.
Copyright © 2026 Niklas Tshiang Tshiananga.

Not covered, each under its own terms:

- **Fonts** in `static/fonts/`: Unbounded, Figtree and Space Mono, SIL Open Font License 1.1
  (texts next to the files).
- **Icons** in `data/icons.yaml`: [Simple Icons](https://simpleicons.org), CC0.
- **Demo photos**: `exampleSite/content/hero.jpg` is "Elegant man near a red wall" by Ayo
  Ogunseinde, [CC0](https://creativecommons.org/publicdomain/zero/1.0/), via
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Elegant_man_near_a_red_wall_(Unsplash).jpg);
  `exampleSite/content/blog/small-apps/tunnel.jpg` is cut from "Into the Light" by Chris B,
  CC0, via
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Into_the_Light_(Unsplash).jpg).
  Everything else in the demo was made for it and is under the GPL.

---

<p align="center">
  <a href="https://niklastshiang.github.io/saeksiboii/">Demo</a> ·
  <a href="https://tshia.ng">tshia.ng</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>
