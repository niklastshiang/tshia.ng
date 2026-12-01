"""Compare two built sites (public/ trees) and print what differs.

Hashes that Hugo puts into file names and references (fingerprinted CSS,
processed images, SRI integrity values) are replaced by placeholders first,
so a moved or rebuilt asset with the same content counts as equal. Several
files can share a normalised name (the photo in ten widths); for those the
set of their contents is compared.

Usage: python3 -I compare_build.py <old public/> <new public/>
Exit status 0 when both trees are equal, 1 otherwise.
"""

import difflib
import hashlib
import re
import sys
from pathlib import Path

TEXT = {".html", ".xml", ".css", ".txt", ".svg", ".json", ".xsl", ".webmanifest"}
PATTERNS = [
    (re.compile(r"sha(?:256|384|512)-[A-Za-z0-9+/=]+"), "sha-INTEGRITY"),
    (re.compile(r"[0-9a-f]{64}"), "HASH64"),
    (re.compile(r"_hu_?[0-9a-f]{8,16}"), "_hu_HASH"),
    # An Atom feed without entries carries the build time.
    (re.compile(r"<updated>[^<]*</updated>"), "<updated>BUILD-TIME</updated>"),
]
MAX_DIFF_LINES = 40


def normalise(text):
    for pattern, placeholder in PATTERNS:
        text = pattern.sub(placeholder, text)
    return text


def tree(root):
    """Map normalised path -> sorted list of (digest, text or None)."""
    files = {}
    for path in sorted(root.rglob("*")):
        if not path.is_file():
            continue
        rel = normalise(path.relative_to(root).as_posix())
        data = path.read_bytes()
        text = None
        if path.suffix in TEXT:
            text = normalise(data.decode("utf-8", errors="replace"))
            data = text.encode("utf-8")
        files.setdefault(rel, []).append((hashlib.sha256(data).hexdigest(), text))
    return {rel: sorted(entries, key=lambda e: e[0]) for rel, entries in files.items()}


def pretty(text):
    """Minified HTML and CSS are one long line; break them for a readable diff."""
    text = re.sub(r">(?=<)", ">\n", text)
    text = re.sub(r"([;{}])(?=\S)", "\\1\n", text)
    return [line if len(line) <= 200 else line[:200] + " …" for line in text.splitlines()]


def main(old_root, new_root):
    old, new = tree(Path(old_root)), tree(Path(new_root))
    differences = 0
    for rel in sorted(old.keys() - new.keys()):
        print(f"only in old: {rel}")
        differences += 1
    for rel in sorted(new.keys() - old.keys()):
        print(f"only in new: {rel}")
        differences += 1
    for rel in sorted(old.keys() & new.keys()):
        a, b = old[rel], new[rel]
        if [d for d, _ in a] == [d for d, _ in b]:
            continue
        differences += 1
        if len(a) == len(b) == 1 and a[0][1] is not None and b[0][1] is not None:
            print(f"changed: {rel}")
            diff = difflib.unified_diff(pretty(a[0][1]), pretty(b[0][1]), lineterm="", n=1)
            for i, line in enumerate(list(diff)[2:]):
                if i == MAX_DIFF_LINES:
                    print("    …")
                    break
                print("    " + line)
        else:
            print(f"changed: {rel} ({len(a)} file(s) before, {len(b)} after, contents differ)")
    if differences:
        print(f"{differences} difference(s).")
        return 1
    print("Builds are equal.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2]))
