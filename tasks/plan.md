# Implementation Plan: tshia.ng V1

Source spec: [SPEC.md](../SPEC.md)
Tasks: [tasks/todo.md](todo.md)

## Overview

Neubau von tshia.ng mit Hugo: zweisprachig, ohne JavaScript, mit
Projektübersicht, Blog und eigenem Design. Erst kommt das Fundament, also
gepinnter Build, Prüfskript und CI. Danach folgen Seitengerüst und
Design-Entscheidung, dann die Inhalte als vertikale Scheiben (je Seitentyp
Template, Inhalt und Übersetzung zusammen). Zum Schluss werden Design und
Feinschliff umgesetzt.

## Architecture Decisions

- **Prüfungen von Anfang an.** `scripts/check` entsteht in Phase 1 und wächst
  mit. So fällt jedes `<script>` oder jede externe Ressource sofort auf und
  nicht erst am Ende.
- **Markup vor Optik.** Die Templates entstehen semantisch und mit einem
  minimalen Basis-CSS. Das eigentliche Design kommt nach der Entscheidung in
  Task 7 als Schicht aus Custom Properties und Komponenten-CSS. Dadurch hängen
  die Inhaltsscheiben nicht am Design.
- **Die Design-Entscheidung kommt früh.** Sie ist das größte Geschmacksrisiko.
  Der Entwurf (Task 7) läuft deshalb schon in Phase 2, die Umsetzung folgt in
  Phase 4.
- **Deploy vorbereitet, nicht aktiv.** Der CI-Workflow enthält den rsync-Job,
  deaktiviert über eine Bedingung, bis Server und Secret existieren.

## Phasen

1. **Fundament:** Tasks 1 bis 3, danach Checkpoint A
2. **Gerüst und Design-Entscheidung:** Tasks 4 bis 7, danach Checkpoint B
3. **Inhalte:** Tasks 8 bis 12, danach Checkpoint C
4. **Design umsetzen:** Tasks 13 bis 15, danach Checkpoint D
5. **Abnahme:** Task 16, danach Checkpoint E (V1 fertig, bis auf das Deployment)

## Risks and Mitigations

| Risiko | Wirkung | Gegenmaßnahme |
|---|---|---|
| Die Standardvariante von Hugo kann kein WebP oder AVIF erzeugen | Mittel | Wird in Task 1 geprüft. Notfalls kommt die Extended-Variante, das wird im ADR nachgetragen. |
| pa11y-ci braucht Chromium im Container, das ist groß und in CI langsam | Niedrig | Image pinnen, in CI cachen. Notfalls läuft es nur auf `main`. |
| Der Design-Entwurf trifft Niklas' Geschmack nicht | Hoch | Zwei bis drei klar unterschiedliche Richtungen als Mockup zeigen, nicht nur eine. |
| Die englische Übersetzung klingt nicht nach Niklas | Mittel | Erste Übersetzung (Werkzeuge-Seite) gemeinsam prüfen, bevor der Rest übersetzt wird. |
| Lighthouse 100 scheitert an Schrift- oder Fotogröße | Mittel | Größenbudget in `scripts/check` (Task 16). Schriften subsetten, Foto mit `srcset`. |
| Es gibt noch keinen Inhalt für Stickler und das Buch | Niedrig | Platzhalter mit Status `in-arbeit`. Das blockiert nichts. |

## Open Questions

- **Stickler:** Einzeiler, Beschreibung, Links und Icon. Wird in Task 9 gebraucht.
- **Fotos und Pixel-Avatar:** werden später geklärt. Bis dahin gibt es
  Platzhalter (Task 12, Task 15).
