# Stand und Übergabe

Zuletzt aktualisiert: 2026-12-28 (Projekte zuerst, Blog und Bannerbild als Option).
Wer hier weitermacht (Mensch oder Claude), liest zuerst diese Datei, dann
`tasks/todo.md`.

## Wo wir stehen

- **Phase 1 und 2 fertig:** Tasks 1–7. Gepinnter Hugo-Build, `scripts/check`
  mit inzwischen zehn Prüfungen, CI auf GitHub. Design entschieden: R3,
  [ADR 0002](../docs/adr/0002-design-r3.md).
- **Phase 3 fertig (2026-11-19):** Task 8 (einfache Seiten) ist abgenommen (2026-11-19).
  Task 9 (Projekte, Stickler, Bild-Partial) ist abgenommen (2026-11-19).
  Task 10 (Buch) ist als Platzhalter angelegt. Task 11 (Blog mit Teaser,
  Tags, RSS und Kaomojis) ist abgenommen. Task 12 (Startseite, 404,
  Metadaten) ist abgenommen.
- **Phase 4 fertig (2026-11-19):** Design R3 ist gebaut und abgenommen
  (Tasks 13 und 14, Checkpoint D). Task 15 (Pixel-Akzente) entfällt laut SPEC-design-r3.
- **Änderungen bei der Abnahme von Phase 4 (Niklas, 2026-11-19):**
  Fließtext jetzt in Figtree statt Unbounded
  ([ADR 0004](../docs/adr/0004-figtree-fuer-fliesstext.md)), mehr Abstand um
  Überschriften im Blog und auf Listenseiten, Fuß ohne Trennpunkte, Pfeil
  hinter jedem Link nach außen (CSS, `a[href^="http"]`, nur in Chromium
  geprüft).
- **Phase 5:** Task 16 (Größenbudget als Prüfung 9, `scripts/lighthouse`,
  [`docs/redirects.md`](../docs/redirects.md)) ist gebaut (2026-11-19).
  Task 17 (Sicherheit im Repo: Prüfung 10, Dependabot, `security.txt`,
  [`docs/security-headers.md`](../docs/security-headers.md)) ist gebaut
  (2026-11-19).
- **V1 ist freigegeben (Niklas, 2026-11-19, Checkpoint E).** Alle 17 Tasks
  sind erledigt.
- **Die Seite ist online** (`https://tshia.ng/`, Server aus `infra`, geprüft
  2026-12-01). Alle Weiterleitungen aus `docs/redirects.md` antworten mit 301
  aufs richtige Ziel, `/blog/zzz-code/` und `/search_index.de.json` mit 404.
  Die Header aus `docs/security-headers.md` sind gesetzt. Lighthouse mobil
  auf dem Server (Start, `/en/`, Projekte, Stickler): Performance,
  Barrierefreiheit und Best Practices 100, SEO 92, siehe unten.
  Der Rich-Results-Test entfällt (2026-12-01), er prüft `Person` gar nicht.
- **Sicherheit:** neuer Abschnitt in `SPEC.md` und Task 17 (Niklas,
  2026-11-19).
- **Schrift für Kleinkram (Niklas, 2026-12-01):** Space Mono statt Pixelify
  Sans für Status, Datum, Tags, „Neu!“ und Kaomojis
  ([ADR 0006](../docs/adr/0006-space-mono-fuer-kleinkram.md)), CSS-Variable
  `--font-mono`.
- **Spec:** `SPEC-design-r3.md` ist seit 2026-11-19 in `SPEC.md`
  eingearbeitet und nur noch Archiv. Es gilt `SPEC.md`.

## Offene Fragen an Niklas

1. **Buchseite:** Text (`[DEIN TEXT]`), Cover und Links fehlen noch. Die
   Seite ist deshalb seit 2026-11-26 ausgeblendet (`draft: true` in beiden
   Sprachen, Niklas). Zum Veröffentlichen die Zeile entfernen und die
   englische Fassung neu stempeln. Das
   Buch-Repo liegt aktiv auf Codeberg, der GitHub-Spiegel
   `niklastshiang/menschen-halten` ist veraltet (Stand 2026-09-22).

2. **Tab-Scherz von disable-javascript.org (Niklas, 2026-11-26):** Niklas will
   das Skript der Initiative einbauen: Liegt der Tab im Hintergrund, zeigt er
   einen anderen Titel und ein anderes Icon, beim Zurückkommen erklärt ein
   Hinweis den Scherz und verlinkt auf disable-javascript.org. Das ändert V1:
   `SPEC.md` („ohne JavaScript“), Prüfung 2 in `scripts/check`, die
   Content-Security-Policy (`script-src 'self'`, in `docs/security-headers.md`)
   und den Satz im Fuß. Noch nicht gebaut, braucht eine eigene Spec
   (`SPEC-disable-js.md`). Offen: eigene Titel und Icons oder die der Vorlage,
   die Logos fremder Marken zeigt. Das Server-Repo `infra` rechnet schon damit.
3. **Theme säksiboii, eigenes Repo seit 2026-12-01:**
   [`niklastshiang/saeksiboii`](https://github.com/niklastshiang/saeksiboii),
   neuestes Release 6 (`v6.0.0`, 2026-12-15), Demo unter
   https://saeksiboii.tshia.ng/. Versionen zählen wie bei
   Stickler eins hoch (Tags `vN.0.0`).
   „Mein eigenes Theme“ auf der Werkzeuge-Seite verlinkt seit 2026-12-01 auf
   das Theme-Repo (GPL-3.0-or-later). Spec: `SPEC-theme.md`, Niklas hat die acht Fragen am 2026-12-01
   beantwortet (Name `saeksiboii`, GPL wie ADR 0007, Demo auf GitHub Pages,
   Claude schreibt die Demo-Texte; Foto und Name der Demo nach Checkpoint C
   geändert: „Elegant man near a red wall“, CC0, „Mister Säksiboii“). Plan und
   Tasks: `tasks/theme-plan.md`, `tasks/theme-todo.md`. Tasks 1 bis 12 sind
   erledigt (2026-12-01): tshia.ng holt das Theme als Git-Submodul
   `themes/saeksiboii`, seit 2026-12-15 auf `v6.0.0`; Änderungen am Theme gehören
   ins Theme-Repo, danach ein neues Release und das Submodul darauf setzen.
   Klonen mit `git clone --recurse-submodules`. Task 13: PR
   [#864](https://github.com/gohugoio/hugoThemesSiteBuilder/pull/864) an
   themes.gohugo.io ist offen und wartet auf die Maintainer.
   **Release 3 des Themes (2026-12-10):** kleine Neumorphismus-Details nach
   [ADR 0008](../docs/adr/0008-neumorphism-als-kleine-details.md), Zähler als
   Textanzeige, Bluesky-Icon, Code-Blöcke mit Innenabstand. Die Website zeigt
   seitdem das Bluesky-Profil, den Zähler 666 und Sticklers neues Icon. Offen:
   Niklas schaltet GitHub Pages für die alte Demo-Adresse ab. Offene Idee: ein
   Telegram-Kanal, eigenes Projekt „Taaada“ außerhalb dieses Repos.
   **Neumorphism wieder raus (Niklas, 2026-12-10):**
   [ADR 0010](../docs/adr/0010-neumorphism-wieder-raus.md), Release 5 des
   Themes (`v5.0.0`, Aufhänger von Niklas: „This was a short trial: it's flat
   again“). Bluesky-Icon, Code-Blöcke und Projektfarben
   bleiben. Der Zähler bleibt Text, jetzt in einer flachen Anzeige (Niklas).

4. **Projektseite Website, Server und Theme (Niklas, 2026-11-29; das Theme
   säksiboii gehört seit 2026-12-15 dazu, keine eigene Seite):** liegt unter
   `content/projekte/tshia-ng/`, vorerst wieder als Entwurf (`draft: true` in
   beiden Sprachen), damit sie nicht auftaucht. Ohne `draft` steht sie auf der
   Startseite rechts neben Stickler, nicht hervorgehoben. Bilder, Icon („ntt“)
   und die Links auf `tshia.ng`, `infra`, `saeksiboii` und die Theme-Demo sind
   drin; die Bilder außer `theme-*` baut
   `scripts/showcase-website` aus echten Ausgaben neu (scripts/check und die
   Aufgabenliste des Playbooks). Titel und Einzeiler stehen auf Deutsch, der
   Text noch als `[DEIN TEXT]`; Niklas schreibt ihn am Ende neu. Danach
   `draft` in beiden Dateien entfernen und die englische Fassung übersetzen
   und neu stempeln.

5. **Flathub (Niklas, 2026-11-28):** Stickler soll zu Flathub. Aus der App-ID
   `ng.tshia.Stickler` leitet Flathub die Domain `tshia.ng` ab und verlangt,
   dass `https://tshia.ng/` erreichbar ist. Das ist seit dem Server erfüllt
   (geprüft 2026-12-01), die Einreichung kann losgehen. Nach der Annahme kommt das
   Token aus Flathubs Developer Portal entweder nach
   `static/.well-known/org.flathub.VerifiedApps.txt` oder als TXT-Eintrag
   `_flathub.tshia.ng`. Einzelheiten in `SPEC.md`, Abschnitt „Flathub“.

6. **Besucherzähler erklären (Niklas, 2026-11-29):** Ein Klick auf den
   90er-Zähler in der Fußzeile (`themes/saeksiboii/layouts/_partials/counter.html`) führt zu
   einer eigenen Seite, die ihn erklärt: erfundene Zahl, gezählt wird nichts,
   keine Cookies, keine IP-Adressen. Den Text schreibt Niklas. Der kurze Satz
   neben dem Zähler ist dafür entfallen.

7. **Projektfarben von Stickler (Niklas, 2026-12-10, Release 4 des Themes):**
   Entschieden, [ADR 0009](../docs/adr/0009-eigene-farben-pro-projekt.md):
   Stickler bekommt die Farben von stickler.tshia.ng (Nachtblau `#183a63`,
   Text `#ffffff`, Akzenttext hell `#1a5fb4`, dunkel `#99c1f1`) auf der ganzen
   Projektseite samt Rahmen und auf seiner Karte. Alles andere bleibt
   orange. Dafür gibt es im Theme einen vierten Wert `accent_dark`.
   Erledigt 2026-12-10: Release 4 des Themes (`v4.0.0`), das Submodul steht
   darauf, die Seite ist ausgeliefert. Andere Projekte bekommen eigene Farben
   über `colors:` im Front Matter, in jeder Sprachdatei.

8. **Projektseiten als Produktseiten (Niklas, 2026-12-15, Release 6 des Themes):** Stickler und Tiggidy Taggidy haben
   Seiten im Aufbau von stickler.tshia.ng, über `landing:` im Front Matter (`SPEC.md`, Abschnitt „Projekte“).
   Tiggidy Taggidy ist neu, lila (`#5B4AB8`) und trägt „Neu!“, Stickler steht daneben. Die kurzen Texte der
   Tiggidy-Seite hat Claude vorgeschlagen, Niklas hat sie in der Vorschau freigegeben. Sticklers Text ist jetzt der erste
   Blogpost, „Wie Stickler entstand“, unverändert.

9. **Projekte zuerst (Niklas, 2026-12-28):** [ADR 0011](../docs/adr/0011-projekte-zuerst.md). Blog und
   Bannerbild sind aus und lassen sich in `hugo.toml` wieder einschalten, Mastodon und Bluesky sind raus.
   Offen: das Theme als Release 7 veröffentlichen (`v7.0.0` kommt auf den Commit `a4696df` in `main`, auf den
   das Submodul schon zeigt), die Weiterleitungen aus `docs/redirects.md` in `infra` eintragen. Die Buchseite im
   Layout „Leseprobe zuerst“ ist im Theme fertig und wartet auf Text, Cover und Links (Punkt 1).

## Bekannte Platzhalter und Lücken

- **Lizenz (Niklas, 2026-11-29):** Code GPL-3.0-or-later (`LICENSE`), Texte
  CC BY-NC-SA 4.0 (`LICENSE-TEXTS`), Fremdes bleibt unter eigenen Bedingungen,
  siehe [ADR 0005](../docs/adr/0005-lizenz.md) und README. Das Meme
  `content/werkzeuge/memes.jpg` hat keinen bekannten Urheber und ist nicht
  lizenziert; für Niklas ist das erledigt (2026-12-01). `content/hero.jpg`
  ist ein Foto von Demian Pleuler, nur für diese Seite erlaubt.

- **SEO 92 auf dem Server, bleibt so (Niklas, 2026-12-01):** Lighthouse lädt
  `robots.txt` aus der Seite heraus mit `fetch`, die Content-Security-Policy
  (`default-src 'none'`, kein `connect-src`) blockt das, und Lighthouse wertet
  die Datei als ungültig. Die Datei ist in Ordnung, Suchmaschinen holen sie
  direkt. Lokal (ohne CSP) gibt es 100. `connect-src 'self'` würde es
  beheben, ist aber nicht gewollt. Die neue Kategorie „Agentic Browsing“
  (will `llms.txt` und `/.well-known/ard.json`) gehört nicht zur Spec.

- Das Favicon (`static/favicon.svg`, `.ico`, `apple-touch-icon.png`) ist
  „ntt“ in Bitter Bold auf dem Orange der Seite, Variante 1 aus Niklas'
  Logo-Canvas (claude.ai-Artefakt, privat; Artboard
  „Bitter umgekehrt“), von Niklas gewählt am 2026-11-19. Die Buchstaben sind
  Pfade, es wird keine Schrift geladen. Bei 16 px sind sie kaum lesbar, das
  ist bekannt.
- `security.txt` läuft am 2027-11-01 ab. `scripts/check` wird ab Anfang
  Oktober 2027 rot, dann das Datum in `static/.well-known/security.txt` um
  ein Jahr verschieben.
- Datenschutz, Hosting (2026-11-29): Windcloud 4.0 GmbH, Server in
  Deutschland, AV-Vertrag abgeschlossen (Niklas). Kein Zugriffsprotokoll,
  das Systemprotokoll hält 14 Tage (`infra`, base-5). Ändert sich am Server
  etwas davon, muss der Abschnitt mit.
- Bilder im Text laufen über den eigenen Shortcode `figure`
  (`themes/saeksiboii/layouts/_shortcodes/figure.html`) durch das Bild-Partial, so auch
  `memes.jpg` auf der Werkzeuge-Seite.
- `https://stickler.tshia.ng` ist seit 2026-11-26 online (Niklas). Die
  Projektseite steht seitdem auf „Erschienen“, hat einen Download-Link und
  die Bilder der Live-Seite (Stickler 10, Zweig `main`). Summary und
  Fließtext sind unverändert, die schreibt Niklas.
- Solange das Buch ausgeblendet ist, leitet `/book/` auf `/projekte/`
  (`docs/redirects.md`). Erscheint die Buchseite, muss die Regel in `infra`
  auf `/projekte/menschen-halten/` umgestellt werden.
- Die Profile im Fuß haben seit 2026-11-26 Icons (Simple Icons, CC0,
  `themes/saeksiboii/data/icons.yaml`, als Inline-SVG). Ein Profil nennt sein Icon in
  `hugo.toml` mit `icon`.
- Profile: Signal (Link aus der App, seit 2026-11-19), Telegram, GitHub.
  Codeberg ist seit 2026-11-19 nicht mehr dabei.

## Wichtige Orte außerhalb des Repos

- **Design-Canvas:** claude.ai-Artefakt (privat)
  (R3 = `KachelnOben.dc.html`, Runde 10). Erreichbar von überall mit Niklas'
  claude.ai-Konto.
- **Fotos vom Shooting:** `~/Bilder/Fotoshooting (2026-04-11)` auf Niklas'
  Laptop, nicht im Repo. Das Startfoto `LM108918` liegt als `content/hero.jpg`
  im Repo (3200 px, ohne Metadaten), es ist eine Page Resource der Startseite. Niklas darf die Fotos ohne
  Namensnennung nutzen (Fotograf Demian Pleuler; Erlaubnis, keine Lizenz für andere).
- **Altes Zola-Repo** (Quelle der Inhalte): `~/Projekte/Website/zola/testing`.
  Liegt öffentlich auf Codeberg (`niklastshiang/tshia.ng`). Alles Nötige ist
  übernommen. Das `content/book/cover.webp` dort zeigt ein fremdes Buch
  („Bring den Müll raus“), es ist nicht Niklas' Cover und wird nicht verwendet.
- **Stickler** (Screenshots, Icon, Rechtstexte): Repo
  `niklastshiang/stickler`, Bilder unter `site/images/`. Lokal geklont neben
  diesem Repo (`../stickler`). Die verwendeten Bilder liegen als Kopie in
  `content/projekte/stickler/`.

## Arbeitsregeln, die sich ergeben haben

- Niklas schreibt alle Texte auf der Seite selbst. Ausnahmen sind
  Rechtstexte und die englischen Übersetzungen seiner Texte. In Entwürfen
  sind Platzhalter von Claude in Ordnung.
- Claude spricht Deutsch mit Niklas.
- Commits auf Deutsch, `scripts/check` muss vor jedem Commit grün sein.
