# tshia.ng

Niklas' persönliche Website. Hugo (gepinnt über `scripts/hugo`), DE/EN, ohne JavaScript.

**Zuerst lesen:** `tasks/STATUS.md` (aktueller Stand, offene Fragen), dann `tasks/todo.md`.
Grundlagen: `docs/intent/website.md`, `SPEC.md`, `docs/adr/`.

## Regeln

- Mit Niklas auf Deutsch sprechen.
- Niklas schreibt alle Texte der Seite selbst. Claude schreibt nur Rechtstexte und
  englische Übersetzungen seiner Texte, sonst Platzhalter wie `[DEIN TEXT]`.
- Übersetzungen nach dem Schreiben stempeln: `scripts/check-translations --stamp <datei>.en.md`.
- `scripts/check` muss vor jedem Commit grün sein (braucht podman).
- Commit-Nachrichten auf Englisch (Niklas, 2026-12-01), hier und im Theme-Repo
  `niklastshiang/saeksiboii`. Ältere Commits sind auf Deutsch und bleiben so.
- Skills von Addy Osmani liegen in `.claude/skills/` (Herkunft und Update: `README.md` dort,
  nicht von Hand ändern). Sie gelten auch für Arbeit am Theme. Widerspricht ein Skill diesen
  Regeln, `SPEC.md` oder einer ADR, gelten diese.
