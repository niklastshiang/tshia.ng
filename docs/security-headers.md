# Sicherheits-Header und Auslieferung

Eingabe für die Server-Spec (eigenes Projekt). Grundlage ist
[SPEC.md](../SPEC.md), Abschnitt „Sicherheit“. Ziel: A+ bei
securityheaders.com und im Mozilla HTTP Observatory, geprüft vor dem ersten
Deploy.

## Header für jede Antwort

```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
Content-Security-Policy: default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
X-Frame-Options: DENY
Permissions-Policy: accelerometer=(), autoplay=(), browsing-topics=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), usb=(), xr-spatial-tracking=()
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
```

Die Header gelten auch für Fehlerseiten (404) und Weiterleitungen. Bei nginx
heißt das `add_header … always`.

## Warum diese Werte

| Header | Begründung |
|---|---|
| `Strict-Transport-Security` | Zwei Jahre. `includeSubDomains` und `preload` sind Bedingung für die HSTS-Preload-Liste (hstspreload.org). |
| `Content-Security-Policy` | Die Seite lädt nur ihr eigenes Stylesheet, eigene Bilder und eigene Schriften. Skripte sind gar nicht erlaubt, auch kein `unsafe-inline`. |
| `X-Content-Type-Options` | Der Browser rät keine Dateitypen. |
| `Referrer-Policy` | Fremde Seiten erfahren nicht, dass ein Besuch von hier kommt (`no-referrer`, seit 2026-11-29; vorher erfuhren sie die Domain). |
| `X-Frame-Options` | Doppelt zu `frame-ancestors 'none'`, für ältere Browser und Prüfdienste wie internet.nl (seit 2026-11-29). |
| `Permissions-Policy` | Die Seite braucht keine Gerätefunktion, alle sind aus. |
| `Cross-Origin-Opener-Policy` | Fremde Fenster bekommen keinen Zugriff auf das Fenster der Seite. |
| `Cross-Origin-Resource-Policy` | Fremde Seiten können Bilder und Schriften nicht einbetten. |

`X-XSS-Protection` ist nicht nötig, der Header ist abgeschafft.

## Was das Repo dafür garantiert

`scripts/check` (Schritte 2 und 3) bricht ab, wenn etwas die CSP verletzen
würde:

- kein `<script>` außer JSON-LD, keine `.js`-Datei, kein `on…=`-Attribut,
- kein `<style>`-Element und kein `style=`-Attribut,
- keine Ressource von fremden Domains, auch nicht im CSS.

Das JSON-LD auf der Startseite (`<script type="application/ld+json">`) ist
ein Datenblock. Der Browser führt ihn nicht aus, die CSP betrifft ihn nicht.

## Vor dem Einschalten prüfen

- **HSTS-Preload ist schwer rückgängig zu machen** und gilt für alle
  Subdomains, also auch für `stickler.tshia.ng` und jede künftige. Erst
  eintragen, wenn alle Subdomains dauerhaft HTTPS können. Bis dahin mit
  kurzem `max-age` (zum Beispiel 300) und ohne `preload` anfangen.
- **`Cross-Origin-Resource-Policy: same-origin` und Link-Vorschauen:** Dienste,
  die das Vorschaubild (`og:image`) über ihren eigenen Server holen, sind nicht
  betroffen. Ein Dienst, der es direkt im Browser von `tshia.ng` lädt, zeigt
  kein Bild. Falls das stört, bekommt nur das Vorschaubild `cross-origin`.
  Nicht getestet, das geht erst mit dem Server.
- **CSP zuerst als `Content-Security-Policy-Report-Only`** ausliefern und die
  Seiten einmal durchklicken, dann scharf schalten.

## Weitere Punkte aus SPEC.md

- Nur HTTPS, TLS 1.2 und 1.3 nach dem Mozilla-Profil „intermediate“
  (ssl-config.mozilla.org). HTTP leitet mit 301 auf HTTPS um.
- Keine Versionsangaben im `Server`-Header, kein Directory Listing.
- `/.well-known/security.txt` nach RFC 9116 wird als `text/plain; charset=utf-8`
  ausgeliefert. Die Datei kommt aus dem Repo (`static/.well-known/`).
- `/.well-known/org.flathub.VerifiedApps.txt` (Flathubs Verifizierung für
  Stickler, `SPEC.md`, Abschnitt „Flathub“) kommt später auf demselben Weg
  dazu und wird genauso als `text/plain` ausgeliefert. Der Server darf
  `/.well-known/` deshalb nicht auf `security.txt` beschränken.
- Der Deploy-Schlüssel darf auf dem Server nur per rsync in das
  Webverzeichnis schreiben (`command="rrsync -wo /pfad/zum/webroot"` in
  `authorized_keys`, dazu `restrict`).

## Gehört in dieselbe Server-Spec, ist aber keine Sicherheit

- Kompression (Brotli oder gzip) für HTML, CSS, SVG und XML. Das Größenbudget
  in `scripts/check` rechnet damit.
- Lange Cache-Zeiten (`Cache-Control: public, max-age=31536000, immutable`)
  für Dateien mit Hash im Namen: `/css/site.min.*.css` und alle Bilder mit
  `_hu_`. Schriften unter `/fonts/` haben keinen Hash im Namen, dafür
  höchstens einige Tage. HTML ohne langen Cache.
- Weiterleitungen alter URLs: [redirects.md](redirects.md).
