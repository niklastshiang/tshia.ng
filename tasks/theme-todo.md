# Tasks: Theme säksiboii

Plan: [tasks/theme-plan.md](theme-plan.md) · Spec: [SPEC-theme.md](../SPEC-theme.md)

Für jede Task gilt: `scripts/check` ist grün und die Änderung ist committet.
In Phase 1 und 2 zeigt `scripts/compare-build` außerdem keine Unterschiede
zu `main`, außer den in der Task genannten.

## Phase 1: Umzug

- [x] **Task 1: `scripts/compare-build`**
  - Was: Baut `main` (per `git worktree`) und den Arbeitsstand jeweils nach
    `public/`, rechnet Hashes in Dateinamen und Verweisen heraus und
    vergleicht die beiden Bäume. Gibt die Unterschiede als Diff aus.
  - Fertig, wenn: Auf sauberem Stand meldet es „gleich“, nach einer
    absichtlich geänderten Farbe in `tokens.css` den Unterschied.
  - Prüfen: Gegenprobe wie beschrieben, danach zurücknehmen.
  - Dateien: `scripts/compare-build`
  - Größe: S · Abhängig von: –
  - Erledigt 2026-12-01. Vergleicht standardmäßig mit `origin/main` (dem
    deployten Stand), weil `main` lokal mitwandert. Rechnet auch den
    Zeitstempel `<updated>` heraus, den ein leerer Atom-Feed aus der Bauzeit
    nimmt.

- [x] **Task 2: Theme-Ordner anlegen und alles hineinziehen**
  - Was: `git mv` von `layouts/`, `assets/`, `i18n/`, `data/` und
    `static/fonts/` nach `themes/saeksiboii/`. `hugo.toml` der Seite bekommt
    `theme = "saeksiboii"`. Ausgabeformate, Medientypen und
    Voreinstellungen wandern in `themes/saeksiboii/hugo.toml`, soweit Hugo
    sie dort übernimmt. Pfade in Skripten und Doku nachziehen (README,
    SPEC.md „Project Structure“).
  - Fertig, wenn: `scripts/compare-build` meldet „gleich“.
  - Prüfen: `scripts/compare-build`, `scripts/check`.
  - Dateien: `themes/saeksiboii/**`, `hugo.toml`, `README.md`, `SPEC.md`
  - Größe: M · Abhängig von: 1
  - Erledigt 2026-12-01. Ins Theme-`hugo.toml` gingen Taxonomien,
    Medientypen und Ausgabeformate. `[outputs]` übernimmt Hugo nicht aus
    einem Theme (Build-Vergleich: `terminal.txt` fehlte), es bleibt in der
    Seite; ebenso `disableKinds`, `enableRobotsTXT` und die Cascade für
    `/blog`. Das README des Themes muss diese Zeilen nennen (Task 9).

### Checkpoint A
- [x] tshia.ng baut aus dem Theme-Ordner, Ergebnis gleich wie vorher
- [x] Kurze Rückmeldung an Niklas (im Lauf von `/build auto`, 2026-12-01)

## Phase 2: Verallgemeinern

- [x] **Task 3: Bereiche einstellbar, Projekte nach Typ**
  - Was: `params.sections.projects`, `.blog` und `.now` ersetzen die festen
    `/projekte`, `/blog` und `/jetzt` in `home.html`, `home.terminal.txt`
    und `footer.html`. Die Projekt-Templates hängen am Typ `projects`
    (per Cascade) statt am Ordner `layouts/projekte/`. tshia.ng setzt seine
    Werte in `hugo.toml`.
  - Fertig, wenn: `compare-build` gleich ist und eine Testseite mit
    Abschnitt `work/` statt `projekte/` die Projekte richtig zeigt.
  - Prüfen: `compare-build`, Testseite bauen und wieder löschen.
  - Dateien: Theme-Layouts, `hugo.toml`
  - Größe: M · Abhängig von: 2
  - Erledigt 2026-12-01, einfacher als geplant: Bereiche über den Typ
    (`projects`, `blog`), Jetzt-Seite über `params.now`; Spec angepasst.
    Testseite mit `work/` und `notes/` (per Cascade typisiert): neun
    Prüfungen erst rot, dann grün; `compare-build` gleich.

- [x] **Task 4: Extras schaltbar**
  - Was: `params.extras.counter`, `.kaomoji`, `.nojsBadge`, `.terminal`,
    `.printNote`, `.externalArrow`, `.atom` mit den Voreinstellungen aus der
    Spec. Ein abgeschaltetes Extra hinterlässt nichts (kein leeres Element,
    keine Datei, kein CSS-Rest außer unvermeidbarem). tshia.ng schaltet
    Zähler und Terminal-Fassung ausdrücklich ein.
  - Fertig, wenn: `compare-build` gleich ist und ein Build mit allen Extras
    aus keine Spur davon in `public/` hat.
  - Prüfen: `compare-build`, Build mit allen Extras aus und `grep`.
  - Dateien: Theme-Layouts und -CSS, `hugo.toml`
  - Größe: M · Abhängig von: 2
  - Erledigt 2026-12-01. Schalter `kaomoji`, `nojs_badge`, `print_note`,
    `external_arrow`; Zähler über `params.counter`, Terminal und Atom über
    die Ausgabeformate der Seite (Spec angepasst). Testseite mit allem aus:
    neun Prüfungen grün, vorher sieben rot. Gewollte Unterschiede an
    tshia.ng: `data-print-note` am `body` (Text jetzt aus i18n statt fest
    im CSS), Pfeil-Regel steht im CSS etwas später.

- [x] **Task 5: Unterpfad, eine Sprache, ohne Foto**
  - Was: Alle Verweise (Schriften in `fonts.css`, Favicons, Preloads,
    Zähler, Feed-Stylesheet) folgen der `baseURL`, auch mit Unterpfad. Eine
    Seite mit nur einer Sprache baut ohne Umschalter, `hreflang` und
    Warnung. Eine Startseite ohne `hero` zeigt Name und Text auf Farbe.
    Ein Profil mit unbekanntem Icon steht ohne Icon da.
  - Fertig, wenn: `compare-build` gleich ist (oder nur die gewollten
    Pfadänderungen zeigt) und je ein Testbuild mit Unterpfad, mit einer
    Sprache und ohne Foto die Links- und HTML-Prüfung besteht.
  - Prüfen: `compare-build`, drei Testbuilds mit htmltest und vnu.
  - Dateien: Theme-Layouts und -CSS
  - Größe: M · Abhängig von: 2
  - Erledigt 2026-12-01. Schriften in CSS relativ (`../fonts/`), Favicons
    und Preloads über `relURL`; `hreflang` und Sprachumschalter nur bei
    mehreren Sprachen; Startseite ohne Foto als `hero--plain` auf dem
    Akzent; unbekanntes Icon ist eine Warnung statt eines Abbruchs
    (tshia.ng baut mit `--panicOnWarning`, dort fällt es weiter auf).
    Testseite unter `/sub/`: fünf Prüfungen erst rot, dann grün. Offen für
    Task 7: Das Theme bringt keine eigenen Favicons mit; eine Seite ohne
    `favicon.*` hat tote Links im Head.

- [x] **Task 6: Eigenes CSS und Projektart `book`**
  - Was: Liegt in der Seite `assets/css/custom.css`, hängt das Theme sie
    nach den Tokens an. Das Theme liefert die Projektarten `app`, `book`,
    `website` in i18n. Kurzer Abschnitt dazu im künftigen README.
  - Fertig, wenn: `compare-build` gleich ist und eine Testseite mit
    `custom.css` eine andere Akzentfarbe bekommt.
  - Prüfen: `compare-build`, Testseite.
  - Dateien: Theme-Layouts (`head.html`), i18n
  - Größe: S · Abhängig von: 2
  - Erledigt 2026-12-01. `custom.css` kommt ans Ende des Bündels (Spec
    angepasst: nicht direkt nach den Tokens, damit sie auch Regeln
    überschreiben kann). Die Projektarten standen schon seit der Umstellung
    auf `book` in i18n. Testseite: rot, dann grün; tshia.ng gleich wie
    nach Task 5.

### Checkpoint B
- [x] tshia.ng unverändert, `scripts/check` grün (gewollte Unterschiede:
      `data-print-note`, Reihenfolge der Pfeil-Regel, relative
      Schriftpfade, neue Regeln für `hero--plain`)
- [x] Alle Optionen aus der Spec vorhanden, jede mit Voreinstellung
- [x] Review mit Niklas (zusammen mit Checkpoint C, 2026-12-01)

## Phase 3: Beispielseite, Prüfungen, Bilder

- [x] **Task 7: Beispielseite**
  - Was: `themes/saeksiboii/exampleSite/` mit eigener `hugo.toml` (Englisch
    zuerst, Deutsch daneben), Startfoto „Into the Light“ (CC0), drei
    Projekten (eins hervorgehoben, eins mit Galerie, eins ohne Bild), drei
    Posts mit Tags, Jetzt-Seite, einfacher Seite. Texte schreibt Claude,
    neutral, in beiden Sprachen. Kein Inhalt von tshia.ng.
  - Fertig, wenn: die Beispielseite ohne Warnung baut und alle Seitentypen
    zeigt.
  - Prüfen: Build, Sichtprüfung in Hell und Dunkel, Screenshots für Niklas.
  - Dateien: `themes/saeksiboii/exampleSite/**`
  - Größe: M · Abhängig von: 3, 4, 5, 6
  - Nach Checkpoint C (Niklas, 2026-12-01): statt Jane Doe heißt die Demo
    „Mister Säksiboii“, Startfoto „Elegant man near a red wall“ von Ayo
    Ogunseinde (CC0), Text rechts unten, `hero_focus: 0.25`, auf Telefonen
    oben. Die Bilder für themes.gohugo.io schneiden die Startseite jetzt ab
    200 px aus, damit der Name drauf ist.
  - Erledigt 2026-12-01. Jane Doe mit Pocket Synth (App, hervorgehoben,
    Galerie), Field Notes (Buch, Cover), Night Owl (Website, ohne Bild),
    drei Posts, Jetzt, Werkzeuge, Kolophon mit Bildnachweis; Englisch und
    Deutsch. Screenshots und Icon als SVG erzeugt, Post-Bild aus dem
    Startfoto. Das Theme bringt jetzt Standard-Favicons mit (oranges
    Quadrat), die eine Seite mit eigenen überschreibt. Unterwegs dazu:
    Projektstatus mit englischen Schlüsseln, `hero_focus` für den
    Handy-Ausschnitt, einstellbare Farben (`params.colors`, Niklas'
    Wunsch).

- [x] **Task 8: Prüfskript des Themes**
  - Was: `themes/saeksiboii/scripts/hugo` (gepinnt) und `scripts/check`
    gegen die Beispielseite: Build ohne Warnung, kein JS, keine externen
    Ressourcen, htmltest, vnu, pa11y in Hell und Dunkel, Kontrast auf dem
    Foto, Größenbudget, Workflows. Dazu Builds mit Unterpfad, mit einer
    Sprache und mit allen Extras aus. Container-Versionen wie in tshia.ng.
  - Fertig, wenn: das Skript grün ist und bei einem eingefügten `<script>`
    rot wird.
  - Prüfen: Gegenprobe.
  - Dateien: `themes/saeksiboii/scripts/**`, `tools/` nach Bedarf
  - Größe: M · Abhängig von: 7
  - Erledigt 2026-12-01. `themes/saeksiboii/scripts/check` mit neun
    Schritten, eigene Kopien der Hilfsskripte (das Theme-Repo muss allein
    prüfen können), Varianten `one-language` und `extras-off` (mit eigener
    Farbe) samt `check_variants.py`. Gefunden und behoben: Kaomoji und
    feste Sprachen im Feed-Stylesheet, zu wenig Kontrast auf Telefonen
    (neu: `hero_text_phone`). Gegenprobe mit `<script>`: rot. Schritt 9
    (Workflows) greift erst mit Task 11; die Mindestversion kommt mit
    Task 9.

- [x] **Task 9: Mindestversion, Metadaten, README, Lizenz**
  - Was: Mit älteren Hugo-Versionen bauen, bis es bricht; die erste, die
    geht, kommt als `min` in `[module.hugoVersion]`. `theme.toml` mit allen
    Feldern, `README.md` auf Englisch (Einbinden, Optionen, Extras,
    Terminal-Regel für den Server, Lizenzen, Herkunft), `LICENSE` (GPL),
    `CHANGELOG.md`, Archetypes.
  - Fertig, wenn: die Beispielseite mit `min` und mit der gepinnten
    Version baut und jede Option im README steht.
  - Prüfen: zwei Builds, README gegen `hugo.toml`-Optionen abgleichen.
  - Dateien: `theme.toml`, `hugo.toml`, `README.md`, `LICENSE`,
    `CHANGELOG.md`, `archetypes/`
  - Größe: M · Abhängig von: 8
  - Erledigt 2026-12-01. Mindestversion 0.165.0 (0.146 bis 0.164
    reservieren `kind`; 0.158 bis 0.168 scheiterten zusätzlich am
    CSS-Bündel, behoben), `HUGO_MIN=1 scripts/hugo` und Build damit in
    `scripts/check`. `theme.toml`, README auf Englisch mit allen Optionen,
    `LICENSE` (GPL), `CHANGELOG.md`, Archetypes für Projekte und Blog.
    Dabei gefunden: tshia.ng-Adressen im curl-Hinweis, feste Terminal-Farbe,
    Verweise auf SPEC/ADRs in Kommentaren; behoben.

- [x] **Task 10: Screenshot und Thumbnail**
  - Was: Skript wie `scripts/showcase-website`, das aus der Beispielseite
    `images/screenshot.png` (1500×1000) und `images/tn.png` (900×600) baut,
    3:2, ohne Browserrahmen.
  - Fertig, wenn: beide Bilder in Größe und Format stimmen.
  - Prüfen: `magick identify`, Sichtprüfung durch Niklas.
  - Dateien: `themes/saeksiboii/scripts/shots`, `images/`
  - Größe: S · Abhängig von: 7
  - Erledigt 2026-12-01. `scripts/shots` setzt links die Startseite am
    Desktop (1400 px breit, die ersten 1000 px) und rechts die Projekte in
    Handybreite zusammen, beides dunkel.

### Checkpoint C
- [x] Prüfskript des Themes grün
- [x] Niklas hat Beispielseite, Texte, README und Bilder gesehen (2026-12-01:
  neuer Name und neues Foto der Demo, Lila als Farbe, README im Stil von
  tshia.ng mit „What it can do“)

## Phase 4: Eigenes Repo und Submodul

- [x] **Task 11: Repo `niklastshiang/saeksiboii`**
  - Was: `git subtree split` von `themes/saeksiboii`, Repo anlegen und
    pushen. CI-Workflow mit dem Prüfskript, Workflow für GitHub Pages
    (`baseURL` `https://niklastshiang.github.io/saeksiboii/`), Dependabot,
    Release `v1.0.0` mit Bildern.
  - Fertig, wenn: CI grün ist, die Demo unter GitHub Pages läuft und der
    Tag `v1.0.0` existiert.
  - Prüfen: `gh run watch`, Demo im Browser, Links der Demo mit htmltest.
  - Dateien: neues Repo
  - Größe: M · Abhängig von: 9, 10 · Braucht von Niklas: Freigabe für Repo,
    Pages und Release
  - Erledigt 2026-12-01 (Freigabe von Niklas). Repo öffentlich, Pages per
    Workflow, Dependabot, Release `v1.0.0` auf 32f63cb; CI (check, demo,
    pages) grün, Demo live. `git subtree` und `git filter-branch` gibt es
    auf diesem Rechner nicht: Die Historie entstand mit `git commit-tree`
    aus den Teilbäumen `themes/saeksiboii` jedes Commits, der das Theme
    ändert (16 Commits, Autor, Datum und Nachricht erhalten; der einzige
    Merge liegt vor dem Theme). Bis Task 12 wird jeder neue Commit hier
    genauso übertragen: Teilbaum `HEAD:themes/saeksiboii`, Elternteil
    `main` des Theme-Repos, Metadaten des Commits.

- [x] **Task 12: tshia.ng auf das Submodul umstellen**
  - Was: `themes/saeksiboii/` durch das Submodul auf `v1.0.0` ersetzen. CI
    checkt Submodule aus, Dependabot bekommt `gitsubmodule`. README,
    SPEC.md und STATUS nachziehen.
  - Fertig, wenn: `compare-build` gleich ist, CI grün, die Seite deployt.
  - Prüfen: `compare-build`, `gh run watch`, Live-Seite.
  - Dateien: `.gitmodules`, `.github/`, `hugo.toml`, Doku
  - Größe: S · Abhängig von: 11
  - Erledigt 2026-12-01 (Niklas: „ja, mach Task 12“). Submodul auf
    `v1.0.0`, `compare-build` gegen origin/main: gleich. CI checkt Submodule
    aus, Dependabot hat `gitsubmodule` (schlägt den neuesten Commit auf
    `main` des Themes vor, nicht den Tag; siehe SPEC-theme.md). Die
    `.gitignore`-Zeilen für die Demo sind weg, das Theme-Repo hat eigene.

### Checkpoint D
- [x] tshia.ng läuft aus dem Submodul, unverändert für Besucher
      (`compare-build` gleich, Deploy grün, CSS-Hash live wie vorher)
- [x] Die Demo läuft (https://niklastshiang.github.io/saeksiboii/)

## Phase 5: Einreichung

- [ ] **Task 13: PR an themes.gohugo.io**
  - Was: Fork von `gohugoio/hugoThemesSiteBuilder`, `github.com/niklastshiang/saeksiboii`
    alphabetisch in `themes.txt`, Commit „Add theme saeksiboii“, PR. Die
    Netlify-Vorschau beobachten und Fehler beheben (neues Release, falls
    Bilder fehlen).
  - Fertig, wenn: der PR angenommen ist und säksiboii auf
    themes.gohugo.io erscheint.
  - Prüfen: Vorschau im PR, danach die Seite.
  - Größe: S · Abhängig von: 12 · Braucht von Niklas: Freigabe für den PR
  - Stand 2026-12-01 (Freigabe: Niklas, „Dann Task 13“): PR
    [#864](https://github.com/gohugoio/hugoThemesSiteBuilder/pull/864) ist
    offen, Eintrag nach `niklasbuschmann/contrast-hugo`. Die
    Netlify-Vorschau wartet auf Freigabe durch die Maintainer (erster PR
    von diesem Konto). Auf der Theme-Seite gibt der Builder Links nur als
    Text aus und lässt rohes HTML weg (Kopf, Badges, Navigation des
    README); Bilder mit absolutem Pfad erscheinen.

### Checkpoint E
- [ ] säksiboii steht auf themes.gohugo.io
- [ ] Alle Success Criteria aus SPEC-theme.md erfüllt (Stand 2026-12-01:
      alle bis auf die minimale Seite ohne `disableKinds` und den PR, siehe
      dort)
