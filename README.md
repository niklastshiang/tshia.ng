<h1 align="center">
  <code>TSHIA.NG://SITE</code>
</h1>

<p align="center">
  <strong>The source of Niklas' personal website, <a href="https://tshia.ng">tshia.ng</a>.</strong><br/>
  <em>Static, German and English, no JavaScript, no cookies, no tracking.</em>
</p>

<p align="center">
  <img src="docs/badges/facts-hugo.svg" alt="Hugo 0.170.1, pinned" />
  <img src="docs/badges/facts-javascript.svg" alt="JavaScript: none" />
  <img src="docs/badges/facts-cookies.svg" alt="cookies: none" />
  <img src="docs/badges/facts-observatory.svg" alt="Mozilla Observatory A+, score 140" />
  <img src="docs/badges/facts-securityheaders.svg" alt="securityheaders.com A+" />
  <a href="LICENSE"><img src="docs/badges/facts-license-code.svg" alt="code: GPL-3.0-or-later" /></a>
  <a href="LICENSE-TEXTS"><img src="docs/badges/facts-license-texts.svg" alt="texts: CC BY-NC-SA 4.0" /></a>
</p>

<p align="center"><sub>Both security scores measured on 2026-11-29. Badges: <a href="scripts/badges">scripts/badges</a>, rendered with <a href="https://shieldcn.dev">shieldcn</a>.</sub></p>

<p align="center">
  <a href="#-what-is-this"><strong>What is this</strong></a> ·
  <a href="#-build-and-check">Build and check</a> ·
  <a href="#-deployment">Deployment</a> ·
  <a href="SPEC.md">Spec</a> ·
  <a href="docs/adr/">Decisions</a> ·
  <a href="#-license">License</a>
</p>

---

## `> WHAT IS THIS`

The website of Niklas Tshiang Tshiananga: a start page with a photo, his projects (the app
[Stickler](https://stickler.tshia.ng), a book that is not published yet), a small blog with tags
and an RSS feed, and the legal pages. It is built with [Hugo](https://gohugo.io), in German (at
`/`) and English (at `/en/`).

- **No JavaScript, no cookies, no tracking.** Light and dark follow the system setting, there is
  no switch.
- **No external requests.** Fonts (Figtree, Unbounded and Space Mono, all under the SIL Open Font
  License) are hosted by the site itself.
- **The design** is the Hugo theme [säksiboii](https://github.com/niklastshiang/saeksiboii), a
  Git submodule in `themes/saeksiboii/` pinned to a release: templates, CSS, interface strings,
  icons and fonts. It was built here and moved to its own repository on 2026-12-01. The site
  itself is content and `hugo.toml`.
- **Images** go through one partial of the theme, `layouts/_partials/image.html`: WebP in
  several widths with `srcset`, width and height.
- **Niklas writes every text himself.** Only the legal texts and the English translations come
  from Claude; the translations carry a stamp that `scripts/check-translations` verifies.

What gets built and why is in [`SPEC.md`](SPEC.md), the design and font decisions are recorded as
ADRs in [`docs/adr/`](docs/adr/), the current state and open questions are in
[`tasks/STATUS.md`](tasks/STATUS.md).

---

## `> BUILD AND CHECK`

Nothing needs to be installed except `bash`, `git`, `python3` and, for the full check, `podman`.

```console
git clone --recurse-submodules https://github.com/niklastshiang/tshia.ng.git
cd tshia.ng/
scripts/hugo server        # preview at http://localhost:1313
scripts/hugo build --gc --minify
scripts/check              # everything below, from scratch
```

- **`scripts/hugo`** runs the pinned Hugo version and downloads it into `.bin/` on first use. The
  download is verified against checksums stored in the script, so the build does not depend on the
  system's Hugo.
- **`scripts/check`** builds the site and runs ten checks; it exits on the first failure and must
  be green before every commit. CI runs the same script.

| Step | What it checks |
|---|---|
| 1 | Build without warnings |
| 2, 3 | No JavaScript, no external resources, nothing inline |
| 4 | Translations are up to date |
| 5 | Links (htmltest) |
| 6 | Valid HTML and CSS (Nu Html Checker) |
| 7 | Accessibility (pa11y) |
| 8 | Contrast of text on the photo |
| 9 | Size budget of the home page |
| 10 | Security: workflows and `security.txt` |

Steps 5 to 9 run in containers pinned by digest, with no network, so podman is the only
requirement. `scripts/lighthouse` runs Lighthouse separately.

- **`scripts/check-translations`** compares every `*.en.md` with the German original it was
  translated from. After writing or changing a translation, stamp it:
  `scripts/check-translations --stamp <file>.en.md`.
- **`scripts/showcase`** builds the preview image of the Stickler project
  (`content/projekte/stickler/showcase.png` and `showcase-dark.png`) from three screenshots:
  staggered windows with soft shadows on a transparent background. It needs ImageMagick 7.

---

## `> DEPLOYMENT`

The GitHub Actions workflow [`.github/workflows/site.yml`](.github/workflows/site.yml) runs
`scripts/check` on every push and pull request. On `main`, a second job copies `public/` with
rsync over SSH to the site's own server. The actions are pinned to commit SHAs, the deploy key can
only write to the web root.

The server is set up by the separate [`TSHIA.NG://INFRA`](https://github.com/niklastshiang/infra)
repository. It serves the static files with
[Caddy](https://caddyserver.com), with real Let's Encrypt certificates and HSTS.

The security headers (HSTS with preload, a Content Security Policy without scripts, and the rest)
are listed with their reasons in [`docs/security-headers.md`](docs/security-headers.md), the
redirects in [`docs/redirects.md`](docs/redirects.md). On 2026-11-29 the site scored **A+ (140)**
at the Mozilla HTTP Observatory and **A+** at securityheaders.com. Security contact:
`static/.well-known/security.txt`.

---

## `> ORIGIN`

The code of this site comes from an AI: Claude (Anthropic) wrote, tested and documented it in
Claude Code. Niklas sets the goals, makes every decision, writes the site's texts and approves
the result.

- **Specification first.** What gets built is in [`SPEC.md`](SPEC.md), the plan in
  [`tasks/`](tasks/), decisions in [`docs/adr/`](docs/adr/).
- **`scripts/check` before every commit.**

---

## `> LICENSE`

- **Code: GPL-3.0-or-later** ([`LICENSE`](LICENSE)). This covers `scripts/`, `tools/`,
  `hugo.toml`, `.github/` and the build configuration. The theme in `themes/saeksiboii/` has its
  own repository and is under the same licence there.
- **Texts: CC BY-NC-SA 4.0** ([`LICENSE-TEXTS`](LICENSE-TEXTS)). This covers the Markdown files in
  `content/` (pages, blog, legal texts, German and English), including the English translations.
- Copyright © 2026 Niklas Tshiang Tshiananga.

Not covered, each keeps its own terms:

- **Fonts and footer icons** come with the theme, each under its own terms (SIL Open Font
  License 1.1 and CC0); see its [README](https://github.com/niklastshiang/saeksiboii#-license).
- **Start photo** (`content/hero.jpg`): by Demian Pleuler. He allowed Niklas to use it without
  attribution; that is a permission for this site, not a licence for others. All rights reserved.
- **`content/werkzeuge/memes.jpg`**: a meme found online, author unknown. Not licensed here.
- **Agent skills** (`.claude/skills/`): instructions for Claude Code by Addy Osmani, copied from
  [agent-skills](https://github.com/addyosmani/agent-skills) under the MIT licence
  ([`LICENSE`](.claude/skills/LICENSE)).
- **Stickler images** (`content/projekte/stickler/*.png`, `icon.svg`): screenshots and icon of
  [Stickler](https://github.com/niklastshiang/stickler), taken from its repository, where the
  project (including its documentation) is under GPL-3.0-or-later. Here they stay under that
  licence, not under CC BY-NC-SA.

The favicon files in `static/` are Niklas' own and fall under the texts' licence.

---

<p align="center">
  <a href="https://tshia.ng">tshia.ng</a> ·
  <a href="SPEC.md">Spec</a> ·
  <a href="tasks/STATUS.md">Status</a>
</p>
