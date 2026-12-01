# säksiboii

A loud Hugo theme for a personal site: a full-bleed photo with your name,
your projects as big cards, a small blog. No JavaScript, no cookies, no
requests to anyone else. Light and dark follow the system setting.

**Demo:** <https://niklastshiang.github.io/saeksiboii/>

![The demo's start page: a man in a suit and sunglasses in front of a dark red wall, the name Mister Säksiboii on the right](https://raw.githubusercontent.com/niklastshiang/saeksiboii/main/images/screenshot.png)

The theme comes from [tshia.ng](https://tshia.ng), the site of Niklas
Tshiang Tshiananga, where it was built and where it still runs.

## Features

- **No JavaScript** for visitors, no cookies, no external requests. Fonts
  (Unbounded, Figtree, Space Mono) are part of the theme.
- **Light and dark** from `prefers-color-scheme`, dark when the system has
  no preference. Checked with axe against WCAG 2 AA in both.
- **Start page** with a full-bleed photo, your name and jump links; phones
  get their own portrait crop of the photo. Without a photo, the name
  stands on the accent colour.
- **Projects** with a kind (app, book, website, or your own), a status,
  a year, a gallery, links and one highlighted orange card.
- **Blog** with tags, reading time, RSS and an optional Atom feed. Opened in
  a browser, the feeds explain themselves, without XSLT.
- **Images** in several widths as WebP with `srcset`, width and height.
- **One or more languages**, with a language switch and `hreflang` when
  there is more than one. Interface texts in English and German.
- **Extras** you can switch off: kaomojis, a "this site runs without
  JavaScript" badge, a made-up visitor counter, a note on printed pages,
  arrows on external links, and a text version for `curl`.
- **Small**: the demo's start page is about 105 KB without the photo.

## Requirements

Hugo **0.165.0 or newer**, standard edition (the extended edition works
too, but is not needed). Older versions reserve `kind` in front matter.

## Installation

Add the theme as a Git submodule and name it in your `hugo.toml`:

```sh
git submodule add https://github.com/niklastshiang/saeksiboii.git themes/saeksiboii
```

```toml
theme = "saeksiboii"
```

To try the demo locally:

```sh
cd themes/saeksiboii/exampleSite
hugo server --themesDir ../..
```

## Site configuration

Hugo takes some settings only from the site, not from a theme. Copy these
into your `hugo.toml` (the demo's
[`exampleSite/hugo.toml`](exampleSite/hugo.toml) is a complete example):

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

Each profile link has `rel="me"`, which lets Mastodon verify your site.

### Sections

The theme finds your projects and your blog by their Hugo **type**:
`projects` and `blog`. A section in `content/projects/` or `content/blog/`
has that type on its own. If you name it differently, give it the type
with a cascade, for example for `content/work/`:

```toml
[[cascade]]
  type = "projects"
  [cascade.target]
    path = "{/work,/work/**}"
```

Pages in the menus `main` (header) and `footer` (small links at the bottom)
are set in their front matter:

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

All three are optional. Without `accent_light`, the theme mixes it from
`accent` and black. Check the contrast of your own colours; the default
orange is checked.

For anything else, put CSS into `assets/css/custom.css` in your site. The
theme adds it at the end of its stylesheet, so it can change the custom
properties in [`assets/css/tokens.css`](assets/css/tokens.css) and any rule.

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

The text version is `/terminal.txt` (and `/<lang>/terminal.txt`), plain
text with ANSI colours. Hugo only builds it; your web server has to hand it
to `curl`. With Caddy:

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

The interface texts are in [`i18n/en.yaml`](i18n/en.yaml) and
[`i18n/de.yaml`](i18n/de.yaml). To change one, or to add a language, put a
file with the same keys into your site's `i18n/`. Project kinds are keys
`kind_<name>` with `one` and `other`; a new kind needs only that.

## Content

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
highlight: true           # the orange card; at most one project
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

Every other page uses a simple text layout. `image:` in any page's front
matter sets its link preview picture; `params.image` (a file in your
`assets/`) is the fallback, then the start photo.

Images in the text go through the shortcode `figure`, so they get the same
treatment as all other pictures:

```markdown
{{</* figure src="picture.jpg" alt="What it shows" caption="Optional" */>}}
```

## Development

`scripts/check` builds the demo with the oldest supported Hugo and with
the pinned one, plus two variants (one language; every extra off with own
colours), and checks them: no JavaScript or external resources, links,
valid HTML and CSS, accessibility with axe in light and dark, contrast of
the text on the photo, the size of the start page. It needs Bash, Python 3
and Podman; Hugo is downloaded and verified by `scripts/hugo`.

## License

The theme is free software under the **GNU General Public License,
version 3 or later** ([`LICENSE`](LICENSE)). A site that uses it does not
become GPL: your texts and pictures are yours. If you change the theme and
pass the changed version on, it stays under the GPL.

Not covered, each under its own terms:

- **Fonts** in `static/fonts/`: Unbounded, Figtree and Space Mono, SIL Open
  Font License 1.1 (texts next to the files).
- **Icons** in `data/icons.yaml`: [Simple Icons](https://simpleicons.org), CC0.
- **Demo photos**: `exampleSite/content/hero.jpg` is "Elegant man near a red
  wall" by Ayo Ogunseinde,
  [CC0](https://creativecommons.org/publicdomain/zero/1.0/), via
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Elegant_man_near_a_red_wall_(Unsplash).jpg);
  `exampleSite/content/blog/small-apps/tunnel.jpg` is cut from "Into the
  Light" by Chris B, CC0, via
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Into_the_Light_(Unsplash).jpg).
  Everything else in the demo was made for it and is under the GPL.
