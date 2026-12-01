# ADR 0007: Lizenz des Themes säksiboii, GPL-3.0-or-later

- Status: accepted
- Date: 2026-12-01
- Decided by: Niklas
- Bezug: [SPEC-theme.md](../../SPEC-theme.md), [ADR 0005](0005-lizenz.md)

## Context

Das Design von tshia.ng wird als eigenes Hugo-Theme „säksiboii“ herausgelöst
und bei themes.gohugo.io eingereicht. Dort ist jede Open-Source-Lizenz
erlaubt, die freie Nutzung, Änderung und Weitergabe zulässt. Zur Wahl
standen GPL-3.0-or-later, unter der der Code von tshia.ng schon steht
(ADR 0005), und MIT, die unter Hugo-Themes verbreiteter ist.

## Decision

Das Theme steht unter **GPL-3.0-or-later**, wie der Code von tshia.ng.

## Consequences

- Wer das Theme ändert und die geänderte Fassung weitergibt, muss sie
  ebenfalls unter der GPL veröffentlichen. Eine Seite, die das Theme nur
  benutzt, wird dadurch nicht selbst GPL: Ihre Texte und Bilder sind kein
  abgeleitetes Werk der Templates.
- Code kann ohne Lizenzfrage zwischen tshia.ng und dem Theme wandern.
- Manche Nutzer meiden GPL bei Themes; das nimmt Niklas in Kauf.
- Fremdes behält seine Bedingungen: Schriften OFL, Icons aus Simple Icons
  CC0, das Foto der Beispielseite CC0.
