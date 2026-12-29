# Spec: Hugo-Theme säksiboii

Status: Entwurf vom 2026-12-01, Niklas' Entscheidungen vom selben Tag sind
eingearbeitet (Abschnitt „Entscheidungen“ am Ende). Als Nächstes: Plan und
Tasks.
Grundlagen: [SPEC.md](SPEC.md) (die Seite, aus der das Theme kommt),
[ADR 0001](docs/adr/0001-hugo-als-static-site-generator.md) bis
[ADR 0006](docs/adr/0006-space-mono-fuer-kleinkram.md), Anforderungen von
themes.gohugo.io (README von `gohugoio/hugoThemesSiteBuilder`, gelesen am
2026-12-01).

## Annahmen

1. Das Theme ist das Design von tshia.ng, nicht ein neues. Was heute in
   `layouts/`, `assets/`, `i18n/`, `data/` und `static/fonts/` liegt, wandert
   ins Theme, soweit es nicht Niklas' Inhalt ist.
2. Das Theme bekommt ein eigenes öffentliches Repo auf GitHub:
   `niklastshiang/saeksiboii`. Anzeigename „säksiboii“, im Pfad ohne Umlaut.
3. tshia.ng nutzt danach selbst das Theme und sieht danach exakt so aus wie
   vorher. Das ist der wichtigste Test.
4. Die Regeln der Seite gelten auch fürs Theme: kein JavaScript für Besucher,
   keine externen Ressourcen, Schriften selbst gehostet, Hell und Dunkel nach
   Systemeinstellung, WCAG AA.
5. Gebaut wird weiter mit dem gepinnten Hugo aus `scripts/hugo`. Das Theme
   gibt eine Mindestversion an und wird mit ihr und mit der gepinnten geprüft.

## Objective

Andere sollen eine laute, schnelle Seite ohne JavaScript für Person, Projekte
und Blog bekommen, ohne tshia.ng forken und Niklas' Inhalte herausschneiden
zu müssen. Niklas bekommt einen Eintrag auf themes.gohugo.io, der auf seine
Arbeit zeigt, und eine saubere Trennung von Design und Inhalt in tshia.ng.

### User Stories

- Als **Theme-Nutzerin** binde ich säksiboii ein, trage Name, Beschreibung,
  Profile und Farben in `hugo.toml` ein und habe eine fertige Seite mit
  Startfoto, Projekten und Blog, ohne eine Zeile Template anzufassen.
- Als **Theme-Nutzerin** schalte ich Extras wie den Besucherzähler oder die
  Kaomojis ab oder ein.
- Als **Theme-Nutzerin** mit nur einer Sprache brauche ich keine zweite.
- Als **Niklas** ändere ich auf tshia.ng nur noch Inhalte; Design-Änderungen
  passieren im Theme und kommen per Update an.
- Als **Besucher von themes.gohugo.io** sehe ich Screenshot, Beschreibung und
  eine Demo-Seite.

## Was ins Theme gehört und was bleibt

| Ins Theme | Bleibt in tshia.ng |
|---|---|
| `layouts/` (alle Templates, Partials, Shortcode `figure`) | `content/` (Texte, Startfoto, Projektbilder) |
| `assets/css/` | `hugo.toml` der Seite (Name, Profile, Sprachen, Werte) |
| `i18n/de.yaml`, `i18n/en.yaml` (Oberflächentexte als Voreinstellung) | eigene Abweichungen von Oberflächentexten, falls gewünscht |
| `data/icons.yaml` (Simple Icons, CC0), `data/kaomoji.yaml` | Favicon, `static/.well-known/` (security.txt, später Flathub) |
| `static/fonts/` mit OFL-Texten | `scripts/check` und seine Prüfungen für die Seite |
| Ausgabeformate (Terminal, Atom) als Theme-Konfiguration | Deploy, Server-Regeln (`infra`), `docs/redirects.md` |
| Beispielseite `exampleSite/` | ADRs, SPEC.md, tasks/ der Seite |

## Konfiguration

Alles, was heute fest auf tshia.ng zeigt, wird einstellbar. Ohne Angabe
gilt eine Voreinstellung, mit der die Beispielseite läuft.

- **Person:** `params.author`, `params.description` (wie heute).
- **Profile:** `params.profiles` mit `name`, `icon`, `url` (wie heute). Ein
  Icon fehlt in `data/icons.yaml`: Das Profil steht ohne Icon da, kein
  Abbruch.
- **Bereiche:** Das Theme findet Projekte und Blog über ihren Hugo-Typ
  `projects` und `blog` (Partial `section.html`), nicht über feste Pfade.
  Ein Abschnitt `content/projects/` oder `content/blog/` hat den Typ von
  selbst; ein anderer Name bekommt ihn per Cascade (tshia.ng:
  `type = "projects"` für `/projekte`). Die Jetzt-Seite ist
  `params.now` (Pfad, leer = kein Jetzt-Link). Geändert bei Task 3
  (2026-12-01): ursprünglich waren `params.sections.*` geplant, die eine
  Seite mit eigenem Abschnittsnamen zusätzlich zur Cascade hätte setzen
  müssen.
- **Startfoto:** `hero`, `hero_alt`, `hero_text` im Front Matter der
  Startseite (wie heute), dazu `hero_focus` (0 bis 1, Voreinstellung 0.5):
  die waagrechte Stelle, um die herum Telefone ihren Hochformat-Ausschnitt
  bekommen. Vorher stand der Ausschnitt fest auf Niklas' Foto (Task 7,
  2026-12-01); tshia.ng setzt 0.3925 und bleibt damit gleich.
  `hero_text_phone: top` stellt Name und Links auf Telefonen nach oben,
  für Fotos, die unten hell sind (Voreinstellung unten; die Demo braucht
  oben, Kontrastprüfung Task 8). Ohne Foto zeigt die Startseite Name und
  Kurzvorstellung auf Farbe statt des Vollbilds.
- **Farben** (Niklas, 2026-12-01: „einstellbare Farbe“):
  `params.colors.accent` (Hex-Wert) setzt die Akzentfläche, Buttons und den
  Akzenttext im dunklen Schema; `params.colors.accent_light` den Akzenttext
  auf hellem Grund und im Druck, ohne Angabe per `color-mix` aus `accent`
  und Schwarz gemischt; `params.colors.on_accent` die Schrift auf der
  Akzentfläche. Die Tokens leiten `--accent` daraus ab
  (`_partials/colors-css.html`). Weitergehende Änderungen über
  `assets/css/custom.css` der Seite, die das Theme ans Ende des Bündels
  hängt. Den Kontrast einer eigenen Farbe prüft die Seite selbst; das
  README sagt das.
- **Schriften:** fest (Unbounded, Figtree, Space Mono). Austausch nur über
  `custom.css` mit eigenen `@font-face`.
- **Projektarten:** wie heute über i18n-Einträge `kind_<art>`. Das Theme
  liefert `app`, `book`, `website`. tshia.ng stellt `buch` auf `book` um
  (Niklas, 2026-12-01).

## Extras

Schalter stehen unter `params.extras`, alle voreingestellt an; `false`
schaltet ab (Partial `extra.html`). Geändert bei Task 4 (2026-12-01):
Zähler, Terminal-Fassung und Atom-Feed brauchen keinen eigenen Schalter.

| Extra | Wie an- und abschalten | Voreinstellung im Theme | tshia.ng |
|---|---|---|---|
| Besucherzähler im Fuß (erfundene Zahl) | `params.counter` = die Zahl; ohne Wert kein Zähler | aus | an (42) |
| Kaomojis (Postende, leere Listen, 404, Terminal) | `params.extras.kaomoji` | an | an |
| „Ohne JavaScript“-Badge mit Link auf disable-javascript.org | `params.extras.nojs_badge` | an | an |
| Druck-Hinweis am Seitenende | `params.extras.print_note`; Text aus i18n `print_note` | an | an |
| Pfeil an Links nach außen | `params.extras.external_arrow` | an | an |
| Terminal-Fassung (`/terminal.txt`) | Ausgabeformat `terminal` in `[outputs] home` der Seite; braucht eine Server-Regel nach User-Agent (README) | aus | an |
| Atom-Feed neben RSS | Ausgabeformat `atom` per Cascade für den Blog | aus | an |

Ein abgeschaltetes Extra hinterlässt kein Element und keine CSS-Regel
(Pfeil und Druck-Hinweis liegen in `assets/css/extras/`). Die Texte der
Extras stehen in i18n und lassen sich überschreiben.

## Sprachen

- Das Theme bringt Oberflächentexte auf Deutsch und Englisch mit. Weitere
  Sprachen kommen über eine i18n-Datei der Nutzerin oder per PR.
- Eine Seite mit nur einer Sprache funktioniert: kein Sprachumschalter, kein
  `hreflang`, keine Warnung im Build.
- Die englischen Abschnitts-URLs (`/en/projects/`) sind Sache der Seite,
  nicht des Themes.

## Beispielseite (`exampleSite/`)

- Zweisprachig (Englisch zuerst, Deutsch daneben), damit beide Wege
  geprüft sind. Die Demo-Texte schreibt Claude, neutral und in beiden
  Sprachen (Niklas, 2026-12-01). Die Regel „Niklas schreibt alle Texte“
  gilt für tshia.ng, nicht für die Beispielseite.
- Startfoto: „Elegant man near a red wall“ von Ayo Ogunseinde
  (armedshutter), CC0, 5760×3840,
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Elegant_man_near_a_red_wall_(Unsplash).jpg),
  ursprünglich [Unsplash](https://unsplash.com/photos/2Lm_Hb8sH4s) vom
  2016-05-31, als Unsplash noch CC0 verwendete. Ein Mann in Anzug und mit
  Sonnenbrille vor einer dunkelroten Wand, passend zum Namen des Themes;
  die erfundene Person der Demo heißt „Mister Säksiboii“ (Niklas,
  2026-12-01, statt „Into the Light“ und Jane Doe). Das Bild zum Post
  über kleine Apps bleibt ein Ausschnitt aus „Into the Light“ von Chris B,
  CC0. Herkunft und Lizenz stehen im README und im Kolophon der Demo; die
  Kontrastprüfung muss für den gewählten Platz des Textes grün sein.
- Inhalt: Startseite mit frei lizenziertem Foto, drei Projekte (eins
  hervorgehoben, eins mit Galerie, eins ohne Bild), drei Blogposts mit Tags,
  eine Jetzt-Seite, eine einfache Seite.
- Kein Foto von Niklas, keine Bilder von Stickler, keine Texte von tshia.ng.
- Aus ihr entstehen `images/screenshot.png` (1500×1000) und
  `images/tn.png` (900×600) per Skript, wie heute `scripts/showcase-website`.

## Demo-Seite

- Die Beispielseite läuft auf **GitHub Pages** unter
  `https://niklastshiang.github.io/saeksiboii/` (Niklas, 2026-12-01,
  „erstmal“). Ein Workflow im Theme-Repo baut sie bei jedem Release und
  veröffentlicht sie; `theme.toml` nennt sie als `demosite`.
- Die Regel „nur eigener Server“ gilt für tshia.ng. Ein späterer Umzug,
  z. B. nach `saeksiboii.tshia.ng`, ändert nur `baseURL`, den Workflow und
  `demosite`. Niklas will diesen Umzug, wie bei Stickler (2026-12-01);
  er steht in `tasks/todo.md`, „Nach V1“.

## Einbindung in tshia.ng

- Das Theme liegt als **Git-Submodul** unter `themes/saeksiboii`, gepinnt
  auf einen Release-Tag. `hugo.toml` der Seite: `theme = "saeksiboii"`.
- Ein Hugo-Modul ginge auch, bräuchte aber Go im Build. Das Submodul passt
  zum gepinnten Build ohne weitere Werkzeuge.
- CI checkt das Submodul mit aus. Dependabot (`gitsubmodule`) schlägt den
  neuesten Commit auf `main` des Themes vor, nicht den neuesten Tag. Gemergt
  wird nur, wenn dieser Commit ein Release ist; sonst wartet der PR oder das
  Submodul wird von Hand auf den Tag gesetzt
  (`git -C themes/saeksiboii checkout vX.Y.Z`).
- `scripts/check` bleibt in tshia.ng und prüft die fertige Seite wie heute.
  Prüfung 6 (Übersetzungen) betrifft nur Inhalte und bleibt unverändert.
- Die Umstellung gilt als fertig, wenn `public/` vor und nach der Umstellung
  bis auf Pfade von Hashes gleich ist (Diff der Builds) und `scripts/check`
  grün ist.

## Repo des Themes

```
saeksiboii/
├── archetypes/          default.md, projects.md, blog.md
├── assets/css/
├── data/                icons.yaml, kaomoji.yaml
├── exampleSite/         eigene hugo.toml, content/, Foto mit Lizenz
├── i18n/                de.yaml, en.yaml
├── images/              screenshot.png, tn.png
├── layouts/
├── static/fonts/        WOFF2 und OFL-Texte
├── scripts/             hugo (gepinnt), check, shots
├── .github/workflows/   Prüfungen und Releases
├── hugo.toml            Mindestversion, Ausgabeformate
├── theme.toml
├── LICENSE
└── README.md            Englisch
```

## Prüfungen im Theme-Repo

`scripts/check` im Theme baut die Beispielseite und übernimmt die passenden
Prüfungen von tshia.ng:

1. Build ohne Warnungen (`--panicOnWarning`), mit der Mindestversion und mit
   der gepinnten Version.
2. Kein JavaScript, keine Inline-Styles, keine externen Ressourcen.
3. Links (htmltest), gültiges HTML (vnu), Barrierefreiheit (pa11y, axe) in
   Hell und Dunkel.
4. Kontrast der Schrift auf dem Startfoto.
5. Größenbudget der Startseite (ohne Foto unter 200 KB).
6. Ein Build mit einer Sprache und einer mit allen Extras aus.
7. Workflows gepinnt, minimale Rechte.

Dieselben Container-Versionen wie in tshia.ng.

## Releases und Pflege

- Versionen wie bei Stickler: `<major>.<minor>`, das Release heißt
  „Release <major>.<minor>“ (Niklas, 2026-12-29; davor ganze Zahlen). Ein
  Major-Release ist eines mit einem Aufhänger, der eine Ankündigung wert ist,
  ein Minor-Release alles zwischen zwei davon; was es wird, sagt Niklas, wenn
  der Aufhänger feststeht. Kein SemVer: Die Nummer verspricht nichts zur
  Kompatibilität, und die Zählung läuft weiter. Die Tags lauten
  `v<major>.<minor>.0`, weil Hugo-Module nur Versionen mit drei Zahlen
  annehmen; ein Tag `v2`
  würde ignoriert. themes.gohugo.io liest Metadaten und Bilder aus dem neuesten
  Release.
- Was eine Seite beim Update ändern muss, steht in den Release-Notes und im
  `CHANGELOG.md`.
- themes.gohugo.io entfernt Themes ohne Update in 18 Monaten. Dependabot
  und das Anheben der Hugo-Version sorgen ohnehin für Releases; trotzdem
  gilt: mindestens ein Release pro Jahr (Niklas, 2026-12-01).

## Einreichung bei themes.gohugo.io

- `theme.toml`: `name = "säksiboii"`, `license`, `licenselink`,
  `description`, `homepage` (Repo), `demosite`, `tags`, `features`,
  `[author]` mit Niklas und tshia.ng. Repo und Pfad heißen `saeksiboii`.
- `hugo.toml` des Themes mit `[module.hugoVersion]` (`min`, `extended =
  false`). Die Mindestversion ist **0.165.0** (Task 9, 2026-12-01): ältere
  Versionen reservieren `kind` im Front Matter, 0.146 bis 0.164 brechen
  daran ab. `scripts/check` baut die Demo mit 0.165.0 und der gepinnten
  Version.
- README auf Englisch, Bilder darin mit absoluten URLs.
- PR an `gohugoio/hugoThemesSiteBuilder`: Repo-URL alphabetisch in
  `themes.txt`, Commit „Add theme saeksiboii“. Die Netlify-Vorschau muss
  grün sein. Der PR geht erst raus, wenn Niklas ihn freigibt.

## Lizenz

**GPL-3.0-or-later** wie tshia.ng (Niklas, 2026-12-01,
[ADR 0007](docs/adr/0007-lizenz-theme.md)). Fremdes behält seine
Bedingungen: Schriften OFL, Icons CC0, das Foto der Beispielseite CC0 (im
README genannt).

## Success Criteria

- [x] Das Repo `saeksiboii` ist öffentlich, `scripts/check` dort ist grün,
      lokal und in CI.
- [x] Die Beispielseite baut mit der Mindestversion und der gepinnten
      Version ohne Warnung.
- [x] Eine neue Seite bekommt mit `theme = "saeksiboii"`, `author`,
      `description` und einem Projekt eine vollständige Startseite, ohne
      Template-Änderung. Seit Release 2 (v2.0.0, 2026-12-01) auch ohne
      `disableKinds = ["taxonomy"]`: Das Theme hat eine Übersicht aller
      Tags unter `/tags/`. tshia.ng lässt sie weiter weg.
- [x] Jedes Extra lässt sich abschalten, und die Seite baut dann ohne
      Rest (kein leeres Element, keine tote Datei).
- [x] Eine einsprachige Seite baut ohne Warnung und ohne Sprachumschalter.
- [x] tshia.ng nutzt das Theme als Submodul; `public/` ist bis auf
      Hash-Pfade gleich wie vorher, `scripts/check` ist grün, die Seite ist
      deployt.
- [x] `layouts/`, `assets/`, `i18n/` (außer Abweichungen) und
      `static/fonts/` gibt es in tshia.ng nicht mehr.
- [x] Screenshot und Thumbnail im richtigen Format, README auf Englisch,
      `theme.toml` vollständig, Release `v1.0.0` getaggt.
- [ ] Der PR an themes.gohugo.io ist angenommen und die Seite dort zeigt
      säksiboii.

## Boundaries

- **Immer:** `scripts/check` in beiden Repos vor jedem Commit. Änderungen am
  Design im Theme, nicht in tshia.ng. Jede Option mit Voreinstellung und im
  README beschrieben.
- **Vorher fragen:** neue Extras, eine neue Abhängigkeit, Anheben der
  Mindestversion von Hugo, ein Release mit Bruch (Hauptversion), der PR an
  themes.gohugo.io, jede Veröffentlichung auf dem Server (Demo).
- **Nie:** JavaScript für Besucher, externe Ressourcen, Niklas' Fotos oder
  Texte im Theme oder in der Beispielseite, ein Release, dessen Prüfungen
  rot sind.

## Out of Scope (Deferred)

- Theme-Umschalter, Suche, Kommentare: aus denselben Gründen wie in SPEC.md.
- Farbschemata zur Auswahl („Presets“): erst, wenn jemand danach fragt;
  `custom.css` reicht.
- Hugo-Modul neben dem Submodul: geht später ohne Änderung am Theme.
- Weitere Sprachen als Deutsch und Englisch: per PR von Nutzern.
- Der Tab-Scherz von disable-javascript.org: Er wäre JavaScript und gehört,
  wenn überhaupt, nur in tshia.ng.

## Entscheidungen (Niklas, 2026-12-01)

1. **Name:** Anzeigename „säksiboii“, Repo und Pfad `saeksiboii`.
2. **Lizenz:** GPL-3.0-or-later ([ADR 0007](docs/adr/0007-lizenz-theme.md)).
3. **Extras:** Die Voreinstellungen in der Tabelle gelten so.
4. **Demo-Seite:** vorerst GitHub Pages, ein Umzug bleibt möglich.
5. **Texte der Beispielseite:** schreibt Claude.
6. **Projektart:** tshia.ng stellt `buch` auf `book` um.
7. **Foto der Beispielseite:** Claude sucht eins aus; gewählt ist „Into the
   Light“ (CC0, siehe „Beispielseite“).
8. **Pflege:** mindestens ein Release pro Jahr.

## Open Questions

Keine.
