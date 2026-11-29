# ADR 0005: Lizenz, Code GPL-3.0-or-later, Texte CC BY-NC-SA 4.0

- Status: accepted
- Date: 2026-11-29
- Decided by: Niklas

## Context

Das Repository ist öffentlich und hatte bisher keine Lizenz. Ohne Lizenz gilt
das Urheberrecht voll: Niemand dürfte den Code nutzen oder die Texte weitergeben.
Im Repository liegen drei Arten von Material: Code, Niklas' Texte und
Fremdes (Schriften, Icons, Fotos, Bilder aus anderen Projekten). Stickler, das
Projekt, das die Seite vorstellt, steht seit Release 5 unter GPL-3.0-or-later.

## Decision

- **Code: GPL-3.0-or-later.** Das sind `layouts/`, `assets/`, `scripts/`,
  `tools/`, `data/kaomoji.yaml`, `i18n/` (Oberflächentexte gehören zu den
  Templates, nicht zu Niklas' Schreiben), `hugo.toml` und `.github/`. Der
  Volltext liegt in `LICENSE`.
- **Texte: CC BY-NC-SA 4.0.** Das sind die Markdown-Dateien unter `content/`
  (Seiten, Blog, Rechtstexte, deutsch und englisch). Der Volltext liegt in
  `LICENSE-TEXTS`. Die Favicons sind Niklas' eigene Arbeit und fallen
  ebenfalls darunter.
- **Fremdes wird nicht umlizenziert** und behält seine Bedingungen:
  - Schriften in `static/fonts/`: SIL OFL 1.1 (Texte liegen daneben).
  - Footer-Icons in `data/icons.yaml`: Simple Icons, CC0.
  - `content/hero.jpg`: Foto von Demian Pleuler. Er erlaubt Niklas die Nutzung
    ohne Namensnennung; das ist eine Erlaubnis für diese Seite, keine Lizenz
    für andere. Alle Rechte vorbehalten.
  - `content/werkzeuge/memes.jpg`: ein Meme aus dem Netz, Urheber unbekannt,
    nicht lizenziert.
  - `content/projekte/stickler/*.png` und `icon.svg`: Screenshots und Icon aus
    dem Stickler-Repository, dort GPL-3.0-or-later (inklusive Dokumentation).
    Sie bleiben unter dieser Lizenz.
- Aufbau: `LICENSE` und `LICENSE-TEXTS` im Wurzelverzeichnis statt des
  REUSE-Layouts (`LICENSES/` mit SPDX-Kennzeichnung in jeder Datei). Das ist
  einfacher, GitHub erkennt `LICENSE` als GPL, und für ein Repository dieser
  Größe reicht die Zuordnung nach Ordnern im README.
- Auf den Seiten der Website steht kein Lizenzhinweis; die Lizenz steht im
  README.

## Consequences

- Die Texte dürfen weitergegeben und bearbeitet werden, mit Namensnennung,
  nicht kommerziell und unter gleichen Bedingungen. CC BY-NC-SA ist keine freie
  Lizenz im Sinne von Open Definition und Debian; das ist gewollt.
- Der Code lässt sich frei nutzen, auch kommerziell. Wer ihn verändert
  weitergibt, muss ihn unter GPL weitergeben.
- Wer das Repository forkt, darf `hero.jpg` und `memes.jpg` nicht mitnehmen.
  Das Meme sollte ersetzt werden, sobald der Urheber bekannt ist oder ein
  eigenes Bild vorliegt.
- Neue fremde Dateien brauchen einen Eintrag im Abschnitt „LICENSE“ des
  READMEs.

## Sources

- https://www.gnu.org/licenses/gpl-3.0.txt
- https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.txt
