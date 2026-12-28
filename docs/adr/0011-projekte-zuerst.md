# ADR 0011: Projekte zuerst, Blog und Bannerbild als Option

- Status: accepted
- Date: 2026-12-28
- Decided by: Niklas
- Ersetzt teilweise: [ADR 0002](0002-design-r3.md) (Vollbild-Foto als erster Bildschirm)
- Bezug: [ADR 0009](0009-eigene-farben-pro-projekt.md)

## Context

Niklas will auf der eigenen Seite mehr in den Hintergrund: kein Blog, kein
Foto, die Projekte und Bücher vorn. Der bisherige Stil samt Schrift bleibt.
Auf Social Media will Niklas sich nicht kümmern müssen.

## Decision

- Die Startseite zeigt die Projekte mit `featured`, gruppiert nach Art. Die
  Arten sind zugleich die Navigation. Der Name steht klein im Kopf, der Satz
  `about` aus `content/_index.*.md` im Fuß.
- Blog und Bannerbild sind Optionen des Themes und hier ausgeschaltet, nicht
  gelöscht (`hugo.toml`):
  - Bannerbild: `params.banner = false`. Mit `true` kommen Foto und
    Kurzvorstellung zurück.
  - Blog: der letzte `[[cascade]]`-Block. Ohne ihn ist das Blog wieder da.
- „Wie Stickler entstand“ gehört über `story:` zu Stickler: Solange das Blog
  aus ist, steht der Text auf der Stickler-Seite, sonst ein Link auf den Post.
- Bücher haben eine eigene Seite: Leseprobe zuerst, dann Klappentext,
  Leserstimmen, Shops und Buchdaten.
- Mastodon und Bluesky fallen als Profile weg.

## Consequences

- `/blog/…`, `/tags/…` und die Feeds des Blogs gibt es vorerst nicht. Was der
  Server weiterleiten soll, steht in [`docs/redirects.md`](../redirects.md).
- Ohne Bannerbild nehmen Link-Vorschauen das Bild des ersten Projekts, und
  JSON-LD nennt kein Foto.
- „Jetzt“ steht im Fuß statt im Kopf.
- Leserstimmen müssen echt sein, und daneben steht, ob und wie sie geprüft
  werden (§ 5b Abs. 3 UWG).
