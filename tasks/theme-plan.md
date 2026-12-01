# Implementation Plan: Theme säksiboii

Source spec: [SPEC-theme.md](../SPEC-theme.md)
Tasks: [tasks/theme-todo.md](theme-todo.md)

## Overview

Das Design von tshia.ng wird zum Hugo-Theme `saeksiboii`, bekommt eine
Beispielseite und ein eigenes Repo und wird bei themes.gohugo.io
eingereicht. tshia.ng nutzt danach selbst das Theme und sieht genauso aus
wie vorher.

## Architecture Decisions

- **Erst umziehen, dann verallgemeinern, dann abspalten.** Das Theme
  entsteht zuerst als Ordner `themes/saeksiboii/` in diesem Repo. So läuft
  jeder Schritt gegen die echte Seite und `scripts/check`, und es gibt noch
  kein zweites Repo, das man synchron halten muss. Erst wenn Theme und
  Beispielseite fertig sind, wird der Ordner samt Git-Historie in das eigene
  Repo abgespalten (`git subtree split`) und hier durch ein Submodul ersetzt.
- **Gleicher Build als Sicherheitsnetz.** Vor dem ersten Umbau entsteht
  `scripts/compare-build`: Es baut den Stand von `main` und den aktuellen
  Stand und vergleicht `public/`, wobei die Hashes in Dateinamen
  herausgerechnet werden. Jede Task in Phase 1 und 2 endet mit „keine
  Unterschiede“ oder mit genau den gewollten.
- **Voreinstellungen der Seite statt im Theme ändern.** Wo das Theme etwas
  anders voreinstellt als tshia.ng heute (Zähler, Terminal-Fassung), setzt
  tshia.ng den Wert ausdrücklich in seiner `hugo.toml`. Für Besucher ändert
  sich nichts.
- **Prüfungen teilen, nicht kopieren, solange beides im selben Repo liegt.**
  Das Prüfskript des Themes entsteht aus `scripts/check` und läuft gegen
  `exampleSite/`. Beim Abspalten wandert es mit; tshia.ng behält seine
  eigenen Prüfungen.
- **Alles, was nach außen geht, braucht Niklas' Freigabe:** Repo anlegen,
  erstes Release, Pages einschalten, PR an themes.gohugo.io.

## Phasen

1. **Umzug:** Tasks 1 und 2, danach Checkpoint A
2. **Verallgemeinern:** Tasks 3 bis 6, danach Checkpoint B
3. **Beispielseite, Prüfungen, Bilder:** Tasks 7 bis 10, danach Checkpoint C
4. **Eigenes Repo und Submodul:** Tasks 11 und 12, danach Checkpoint D
5. **Einreichung:** Task 13, danach Checkpoint E

## Risks and Mitigations

| Risiko | Wirkung | Gegenmaßnahme |
|---|---|---|
| Hugo übernimmt nicht jede Einstellung aus der `hugo.toml` eines Themes (z. B. `outputs`, `cascade`, `disableKinds`) | Mittel | Task 2 prüft per Build-Vergleich, was greift. Was nicht greift, bleibt in der Seite und steht im README des Themes als Pflichtzeile. |
| Absolute Pfade (`/fonts/…`, Favicons) brechen unter einem Unterpfad wie `github.io/saeksiboii/` | Hoch | Task 5 macht alle Pfade relativ zur `baseURL`; Task 8 baut die Beispielseite mit Unterpfad und prüft die Links. |
| Die Mindestversion von Hugo ist unklar (`hugo.Data`, neues Template-System) | Mittel | Task 9 baut die Beispielseite mit älteren Versionen, bis es bricht, und trägt die erste funktionierende ein. |
| Das Startfoto der Beispielseite ist hell in der Mitte, Text darauf wird schwer lesbar | Mittel | Kontrastprüfung (Prüfung 8) läuft auch im Theme; der Platz des Textes wird danach gewählt. |
| `git subtree split` verliert Historie von Dateien, die vorher woanders lagen | Niedrig | Die Historie vor dem Umzug bleibt in tshia.ng; das Theme-Repo verweist im README darauf. |
| themes.gohugo.io findet die Bilder nicht, weil sie nach dem Release dazukamen | Niedrig | Bilder vor dem ersten Release-Tag; die Vorschau im PR wird geprüft. |
| Dependabot-Updates für das Submodul ändern das Aussehen von tshia.ng unbemerkt | Niedrig | `scripts/check` läuft auf jedem Dependabot-PR; Updates werden nicht automatisch gemergt. |

## Open Questions

Keine. Die Entscheidungen stehen in SPEC-theme.md.
