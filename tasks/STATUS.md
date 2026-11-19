# Stand und Übergabe

Zuletzt aktualisiert: 2026-11-19, zweite Session.
Wer hier weitermacht (Mensch oder Claude), liest zuerst diese Datei, dann
`tasks/todo.md`.

## Wo wir stehen

- **Phase 1 und 2 fertig:** Tasks 1–7. Gepinnter Hugo-Build, `scripts/check`
  mit sieben Prüfungen, CI auf GitHub. Design entschieden: R3,
  [ADR 0002](../docs/adr/0002-design-r3.md).
- **Phase 3 läuft:** Task 8 (einfache Seiten) ist abgenommen (2026-11-19).
  Als Nächstes kommt Task 9 (Projekte).
- **Änderungs-Spec [`SPEC-design-r3.md`](../SPEC-design-r3.md):** freigegeben
  (2026-11-19), mit Hell und Dunkel statt „nur dunkel“, siehe
  [ADR 0003](../docs/adr/0003-hell-und-dunkel.md). Sie muss noch in `SPEC.md`
  eingearbeitet werden.

## Offene Fragen an Niklas

1. **Für Task 9 (Projekte)** fehlen der Einzeiler und die Beschreibung zu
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
- Signal-Link fehlt (`params.profiles` in `hugo.toml`). Codeberg ist seit
  2026-11-19 nicht mehr unter den Profilen.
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
