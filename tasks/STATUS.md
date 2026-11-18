# Stand und Übergabe

Zuletzt aktualisiert: 2026-11-18, Ende der ersten Session.
Wer hier weitermacht (Mensch oder Claude), liest zuerst diese Datei, dann
`tasks/todo.md`.

## Wo wir stehen

- **Phase 1 und 2 fertig:** Tasks 1–7. Gepinnter Hugo-Build, `scripts/check`
  mit sieben Prüfungen, CI auf GitHub. Design entschieden: R3,
  [ADR 0002](../docs/adr/0002-design-r3.md).
- **Phase 3 läuft:** Task 8 (einfache Seiten) ist gebaut und wartet auf
  Niklas' Abnahme.
- **Änderungs-Spec [`SPEC-design-r3.md`](../SPEC-design-r3.md):** Status
  „proposed“, wartet auf Freigabe. Sie bringt nur dunkel, `highlight` für das
  „Neu!“-Projekt, Teaser und Tags im Blog und neue Größenziele.

## Offene Fragen an Niklas

1. **Werkzeuge-Seite auf Englisch** (`content/werkzeuge/index.en.md`): Passt
   der Ton? Erst danach gilt Task 8 als abgenommen.
2. **Werkzeuge-Seite auf Deutsch:** Die Zeilen „Duckquill Theme für meine
   Website“ und „Codeberg, um meinen Code zu hosten“ sind veraltet. Ändert
   Niklas sie selbst?
3. **Datenschutz:** Den Satz zu Signal und Telegram unter „Wenn du mir
   schreibst“ hat Claude formuliert. Niklas soll ihn gegenlesen.
4. **`SPEC-design-r3.md`** freigeben, danach in `SPEC.md` einarbeiten.
5. **Für Task 9 (Projekte)** fehlen der Einzeiler und die Beschreibung zu
   Stickler.

## Bekannte Platzhalter und Lücken

- Datenschutz: Der Hosting-Abschnitt ist ein Platzhalter, bis der eigene
  Server steht. Die Server-Spec ist ein eigenes Projekt.
- Bilder werden noch unverarbeitet ausgeliefert (`memes.jpg` auf der
  Werkzeuge-Seite). Das Bild-Partial mit `srcset` kommt in Task 9.
- Die Kopfnavigation und das Layout sind noch das Basis-CSS. Das Design R3
  wird in Phase 4 umgesetzt (Tasks 13–15).
- `content/hero.jpg` landet bisher unverarbeitet (1 MB) auch in `public/`. In
  Task 12 bekommt die Startseite `build: publishResources: false`, damit nur die
  verkleinerten Varianten ausgeliefert werden.
- Signal-Link fehlt (`params.profiles` in `hugo.toml`).
- Im Fußmenü steht „Meine Werkzeuge“ (Seitentitel). Ein kürzerer `linkTitle`
  wäre schöner.

## Wichtige Orte außerhalb des Repos

- **Design-Canvas:** https://claude.ai/artifact/6NQf8uQ9AMu28j9AALa5cL
  (R3 = `KachelnOben.dc.html`, Runde 10). Erreichbar von überall mit Niklas'
  claude.ai-Konto.
- **Fotos vom Shooting:** `~/Bilder/Fotoshooting (2026-04-11)` auf Niklas'
  Laptop, nicht im Repo. Das Startfoto `LM108918` liegt als `content/hero.jpg`
  im Repo (3200 px, ohne Metadaten), es ist eine Page Resource der Startseite. Niklas darf die Fotos ohne
  Namensnennung nutzen.
- **Altes Zola-Repo** (Quelle der Inhalte): `~/Projekte/Website/zola/testing`.
  Alles Nötige ist schon übernommen, nur das Buch-Cover
  (`content/book/cover.webp`) kommt in Task 10 noch dazu.
- **Stickler** (Screenshots, Icon, Rechtstexte):
  `~/Projekte/Coding/2026-11-11_Stickler`, dort unter `site/images/`.

## Arbeitsregeln, die sich ergeben haben

- Niklas schreibt alle Texte auf der Seite selbst. Ausnahmen sind
  Rechtstexte und die englischen Übersetzungen seiner Texte. In Entwürfen
  sind Platzhalter von Claude in Ordnung.
- Claude spricht Deutsch mit Niklas.
- Commits auf Deutsch, `scripts/check` muss vor jedem Commit grün sein.
