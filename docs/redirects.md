# Weiterleitungen alter URLs

Eingabe für die Server-Spec (eigenes Projekt). Die alte Seite war mit Zola
gebaut, nur auf Deutsch, Quelle: `~/Projekte/Website/zola/testing`
(`content/` und `config.toml`). Die neue Seite kann als statische Seite ohne
JavaScript nicht selbst weiterleiten, das macht der Webserver.

## Weiterleiten (301, dauerhaft)

| Alt | Neu | Anmerkung |
|---|---|---|
| `/now/` | `/jetzt/` | |
| `/tools/` | `/werkzeuge/` | |
| `/book/` | `/projekte/menschen-halten/` | Die alte Buchseite zeigte nur dieses Buch. Die neue ist ausgeblendet, bis Text und Cover da sind (2026-11-26): solange nach `/projekte/` leiten. Der Pfad heißt seit 2026-11-29 `menschen-halten`. |
| `/rss.xml` | `/blog/index.xml` | Zolas Feed der ganzen Seite, enthielt nur Blogposts. |
| `/atom.xml` | `/blog/atom.xml` | Zolas Atom-Feed; das neue Blog hat einen eigenen Atom-Feed neben RSS (2026-11-29). |

Solange das Blog ausgeblendet ist ([ADR 0011](adr/0011-projekte-zuerst.md), 2026-12-28), **302** statt 301,
damit die Adressen später wieder frei sind; `/rss.xml` und `/atom.xml` dann weglassen:

| Alt | Neu |
|---|---|
| `/blog/` | `/` |
| `/blog/wie-stickler-entstand/` | `/projekte/stickler/#story` |
| `/en/blog/` | `/en/` |
| `/en/blog/how-stickler-came-about/` | `/en/projects/stickler/#story` |

Jede Regel gilt mit und ohne Schrägstrich am Ende (`/now` und `/now/`).

## Unverändert, keine Weiterleitung nötig

`/`, `/blog/`, `/impressum/`, `/datenschutz/`, `/tags/<tag>/`.

## Entfällt

| Alt | Was passiert |
|---|---|
| `/blog/zzz-code/` | Testpost („Codetest“), nicht übernommen. Antwortet mit 404. |
| `/search_index.de.json` und Zolas Suchskripte | Die neue Seite hat keine Suche. 404. |

## Hinweise für den Server

- Englische Seiten liegen unter `/en/…`. Die alte Seite hatte kein Englisch,
  es gibt dafür keine alten URLs.
- Hugo legt `/de/index.html` an, eine HTML-Weiterleitung auf `/`. Sauberer ist
  eine 301 des Servers von `/de/` auf `/`.
- Die 404-Seiten sind `/404.html` (Deutsch) und `/en/404.html` (für alles
  unter `/en/`).
- Offen: Ob die alte Seite je unter `tshia.ng` öffentlich erreichbar war und
  von außen verlinkt ist, habe ich nicht geprüft. Die Regeln schaden auch
  dann nicht, wenn es keine alten Links gibt.
