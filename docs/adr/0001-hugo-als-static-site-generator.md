# ADR 0001: Hugo als Static Site Generator

- Status: accepted
- Date: 2026-11-18
- Decided by: Niklas

## Context

tshia.ng wird neu gebaut und ersetzt die bisherige Zola-Seite mit dem Theme
Duckquill (`Website/zola/testing`). Die Anforderungen stehen in
[docs/intent/website.md](../intent/website.md). Für die Wahl des Tools zählen
diese:

- Im Browser läuft kein JavaScript.
- Alles gibt es auf Deutsch und Englisch. Niklas schreibt Deutsch, Claude
  übersetzt, die Übersetzung liegt als eigene Markdown-Datei daneben.
- Niklas schreibt nur Markdown, Claude baut Templates und CSS.
- Die Seite muss jahrelang stabil bauen, ohne Pflege der Toolchain.
- Fotos und Pixel-Art müssen sauber verarbeitet werden (responsive Größen,
  moderne Formate, Nearest-Neighbor-Skalierung für Pixel-Art).

Die Templates werden ohnehin neu gebaut, weil Duckquill wegfällt. Aus der alten
Seite werden nur die Inhalte übernommen.

## Options

**Astro.** Liefert standardmäßig kein JS aus. Es braucht aber Node und einen
npm-Abhängigkeitsbaum, der regelmäßig gepflegt werden muss. Damit widerspricht
es der Anforderung „ohne Pflege der Toolchain“.

**Zola.** Ein einzelnes Rust-Binary, schlicht, und die Seite läuft heute schon
darauf. Dagegen spricht:

- 0.22 (Januar 2026) und 0.23 (August 2026) haben beide Templates gebrochen.
  In 0.23 kamen Tera 2 und die ersatzlose Entfernung der Shortcodes, ohne
  Ankündigung oder Migrationsanleitung. Die Doku zu entfernten Features
  wurde gelöscht.
- Zola und Tera werden im Kern von einer Person gepflegt.
- Die Mehrsprachigkeit funktioniert, hatte aber noch in 0.23.3 bis 0.23.5
  Bugfixes.

**Hugo.** Ein einzelnes Go-Binary, seit 2013 mit großer Community. Es hat die
ausgereifteste Mehrsprachigkeit der drei: Übersetzungen verknüpfen,
Sprachumschalter, UI-Texte pro Sprache. Dazu kommt eine umfangreiche
Bildverarbeitung. Dagegen spricht, dass sich Hugo häufig ändert, 2025/2026
auch bei den Sprach- und Bild-APIs. Hugo kündigt solche Änderungen aber mit
Deprecation-Warnungen an und entfernt erst Versionen später.

## Decision

Wir nehmen Hugo. Die Hugo-Version wird im Repo fest gepinnt und nur bewusst
angehoben.

## Consequences

- Ein Static Site Generator läuft nur beim Bauen, nicht auf dem Server. Mit
  gepinnter Version baut die Seite deshalb dauerhaft gleich, und ein Update
  ist keine Sicherheitsfrage.
- Ein Update ist ein eigener, bewusster Schritt. Vorher prüfen wir den Build
  mit `--logLevel info` auf Deprecation-Warnungen.
- Die Templates werden in Go-Templates geschrieben. Für Niklas spielt das keine
  Rolle, weil er nur Markdown schreibt.
- Die Inhalte aus `Website/zola/testing/content` werden übernommen. Zola-eigenes
  Front Matter (`[extra]`, Shortcodes) wird dabei umgeschrieben.
- Gepinnt ist Hugo 0.170.1 in der Standardvariante (`scripts/hugo`). Seit
  dieser Version sind Standard und Extended identisch (gleiche Prüfsumme im
  Release). Getestet am 2026-11-18: WebP, AVIF und Nearest-Neighbor-Skalierung
  funktionieren.
- Die alten Hugo-Projekte unter `Website/hugo/` (2020) haben mit dieser Seite
  nichts zu tun und bleiben unangetastet.

## Sources

- Zola CHANGELOG: https://github.com/getzola/zola/blob/master/CHANGELOG.md
- Zola Releases: https://github.com/getzola/zola/releases
- Erfahrungsbericht zu Zola 0.23: https://flufftech.net/posts/updated-thoughts-on-zola/
- Hugo 0.152–0.155 Upgrade Guide (Docsy): https://www.docsy.dev/blog/2026/hugo-0.152.0+/
- Hugo 0.158–0.164 Upgrade Guide (Docsy): https://www.docsy.dev/blog/2026/hugo-0.158.0+/index.md
- Hugo Deprecation-Doku: https://gohugo.io/troubleshooting/deprecation/
