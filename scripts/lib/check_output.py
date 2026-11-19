"""Checks the built site in public/ for JavaScript and external resources.

Usage: python3 -I scripts/lib/check_output.py <public dir> <own host>

SPEC.md promises visitors no JavaScript and no requests to third parties.
It also plans a Content-Security-Policy without 'unsafe-inline', so inline
styles are findings too, and links that open a new window need
rel="noopener" (SPEC.md, "Sicherheit").
Grepping minified HTML is unreliable (attributes lose their quotes), so the
HTML is parsed with the standard library. Exits 1 and lists every finding.
"""

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

# <link rel=...> values that make the browser fetch something.
FETCHING_RELS = {
    "stylesheet", "icon", "shortcut", "apple-touch-icon", "mask-icon",
    "preload", "prefetch", "modulepreload", "manifest", "preconnect",
    "dns-prefetch",
}
# Attributes that make the browser fetch something, per element.
FETCHING_ATTRS = {"src", "srcset", "poster", "data", "background"}
CSS_URL = re.compile(r"""(?:url\(\s*['"]?|@import\s+['"])([^'")\s]+)""")


def urls_in_srcset(value):
    return [part.strip().split()[0] for part in value.split(",") if part.strip()]


def is_external(url, own_host):
    parts = urlsplit(url)
    if parts.scheme in ("", "data") and not url.startswith("//"):
        return False
    return parts.hostname not in (own_host, None)


class Checker(HTMLParser):
    def __init__(self, path, own_host, findings):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.own_host = own_host
        self.findings = findings

    def report(self, message):
        line, _ = self.getpos()
        self.findings.append(f"{self.path}:{line}: {message}")

    def handle_starttag(self, tag, attrs):
        attrs = {name: (value or "") for name, value in attrs}

        if tag == "script" and attrs.get("type", "").lower() != "application/ld+json":
            self.report(f"<script> found (type={attrs.get('type', 'none')!r})")

        if tag == "style":
            self.report("<style> element (the CSP allows only the stylesheet file)")
        if "style" in attrs:
            self.report(f"style= attribute on <{tag}> (the CSP allows only the stylesheet file)")
        if tag in ("a", "area", "form") and attrs.get("target", "").lower() == "_blank":
            if "noopener" not in attrs.get("rel", "").lower().split():
                self.report(f'<{tag} target="_blank"> without rel="noopener"')

        for name, value in attrs.items():
            if name.startswith("on"):
                self.report(f"event handler attribute {name}= on <{tag}>")
            if value.strip().lower().startswith("javascript:"):
                self.report(f"javascript: URL in {name}= on <{tag}>")

        urls = []
        for name in FETCHING_ATTRS & attrs.keys():
            value = attrs[name]
            urls += urls_in_srcset(value) if name == "srcset" else [value]
        if tag == "link" and FETCHING_RELS & set(attrs.get("rel", "").lower().split()):
            urls.append(attrs.get("href", ""))
        if "style" in attrs:
            urls += CSS_URL.findall(attrs["style"])

        for url in urls:
            if is_external(url, self.own_host):
                self.report(f"external resource on <{tag}>: {url}")


def main():
    public, own_host = Path(sys.argv[1]), sys.argv[2]
    findings = []

    for path in sorted(public.rglob("*")):
        if path.suffix in (".js", ".mjs"):
            findings.append(f"{path}: JavaScript file in output")
        elif path.suffix == ".html":
            Checker(path, own_host, findings).feed(path.read_text(encoding="utf-8"))
        elif path.suffix == ".css":
            for url in CSS_URL.findall(path.read_text(encoding="utf-8")):
                if is_external(url, own_host):
                    findings.append(f"{path}: external resource in CSS: {url}")

    for finding in findings:
        print(finding)
    sys.exit(1 if findings else 0)


if __name__ == "__main__":
    main()
