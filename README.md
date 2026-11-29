<h1 align="center">
  <code>TSHIA.NG://SITE</code>
</h1>

<p align="center">
  <strong>The source of Niklas' personal website, <a href="https://tshia.ng">tshia.ng</a>.</strong><br/>
  <em>Static, German and English, no JavaScript, no cookies, no tracking.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Hugo-0.170.1_pinned-ff4088" alt="Hugo 0.170.1, pinned" />
  <img src="https://img.shields.io/badge/JavaScript-none-brightgreen" alt="JavaScript: none" />
  <img src="https://img.shields.io/badge/cookies-none-brightgreen" alt="cookies: none" />
  <img src="https://img.shields.io/badge/code-GPL--3.0--or--later-blue" alt="code: GPL-3.0-or-later" />
  <img src="https://img.shields.io/badge/texts-CC_BY--NC--SA_4.0-blue" alt="texts: CC BY-NC-SA 4.0" />
  <img src="https://img.shields.io/badge/Mozilla_Observatory-A%2B_(140)-brightgreen" alt="Mozilla Observatory A+, score 140" />
  <img src="https://img.shields.io/badge/securityheaders.com-A%2B-brightgreen" alt="securityheaders.com A+" />
</p>

<p align="center"><sub>Both security scores measured on 2026-11-29.</sub></p>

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
- **No external requests.** Fonts (Figtree and Unbounded, both under the SIL Open Font License)
  are hosted by the site itself.
- **Images** go through one partial, `layouts/_partials/image.html`: WebP in several widths with
  `srcset`, width and height.
- **Niklas writes every text himself.** Only the legal texts and the English translations come
  from Claude; the translations carry a stamp that `scripts/check-translations` verifies.

What gets built and why is in [`SPEC.md`](SPEC.md), the design and font decisions are recorded as
ADRs in [`docs/adr/`](docs/adr/), the current state and open questions are in
[`tasks/STATUS.md`](tasks/STATUS.md).

---

## `> BUILD AND CHECK`

Nothing needs to be installed except `bash`, `git`, `python3` and, for the full check, `podman`.

```console
git clone https://github.com/niklastshiang/tshia.ng.git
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

The server is set up by the separate `infra` repository. It serves the static files with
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

- **Code: GPL-3.0-or-later** ([`LICENSE`](LICENSE)). This covers `layouts/`, `assets/`, `scripts/`,
  `tools/`, `data/kaomoji.yaml`, `i18n/` (the interface strings), `hugo.toml`, `.github/` and the
  build configuration.
- **Texts: CC BY-NC-SA 4.0** ([`LICENSE-TEXTS`](LICENSE-TEXTS)). This covers the Markdown files in
  `content/` (pages, blog, legal texts, German and English), including the English translations.
- Copyright © 2026 Niklas Tshiang Tshiananga.

Not covered, each keeps its own terms:

- **Fonts** (`static/fonts/`): Figtree, Unbounded and Pixelify Sans, SIL Open Font License 1.1
  (texts next to the files).
- **Footer icons** (`data/icons.yaml`): from [Simple Icons](https://simpleicons.org), CC0.
- **Start photo** (`content/hero.jpg`): by Demian Pleuler. He allowed Niklas to use it without
  attribution; that is a permission for this site, not a licence for others. All rights reserved.
- **`content/werkzeuge/memes.jpg`**: a meme found online, author unknown. Not licensed here.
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
