"""Checks the variants of the demo that scripts/check builds.

Usage: python3 -I scripts/lib/check_variants.py <one-language dir> <extras-off dir>

one-language: a site with one language has no language switch and no
hreflang. extras-off: with every extra switched off, nothing of them is left
(no element, no CSS rule, no attribute), and params.colors reaches the CSS.
Exits 1 and lists every finding.
"""

import re
import sys
from pathlib import Path

findings = []


def text_files(root, suffixes=(".html", ".css", ".xml", ".txt")):
    for path in sorted(Path(root).rglob("*")):
        if path.is_file() and path.suffix in suffixes:
            yield path, path.read_text(encoding="utf-8", errors="replace")


def none_of(root, pattern, what):
    hits = [str(p.relative_to(root)) for p, t in text_files(root) if re.search(pattern, t)]
    if hits:
        findings.append(f"{what}: {', '.join(hits[:5])}")


one, off = sys.argv[1], sys.argv[2]

none_of(one, r"hreflang=", "one language, but hreflang")
none_of(one, r'class="?language-switch', "one language, but a language switch")

none_of(off, r'class="?kaomoji|¯\\_\(ツ\)_/¯|\\\(\^-\^\)/', "kaomoji switched off, but found")
none_of(off, r"disable-javascript\.org", "nojs_badge switched off, but found")
none_of(off, r'class="?counter|counter\.[0-9a-f]*\.?svg', "no counter set, but found")
none_of(off, r"data-print-note|print-note", "print_note switched off, but found")
none_of(off, r"href\^=http", "external_arrow switched off, but its CSS rule is there")
css = "".join(t for p, t in text_files(off, (".css",)) if p.name.startswith("site."))
if "--orange:#2f6fdf" not in css:
    findings.append("params.colors.accent did not reach the CSS")

for finding in findings:
    print("FAIL " + finding)
if findings:
    sys.exit(1)
print("Variants are fine.")
