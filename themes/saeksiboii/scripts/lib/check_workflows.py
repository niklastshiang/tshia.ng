"""Checks the GitHub workflows: actions pinned by commit, minimal permissions.

Usage: python3 -I scripts/lib/check_workflows.py <workflow dir>

- Every action is pinned to a full commit SHA. A tag or branch can be moved
  to other code later, a SHA cannot.
- Every workflow sets top-level `permissions`, so no job gets the
  repository's default token rights by accident.

The files are read as text on purpose: the standard library has no YAML
parser, and nothing gets installed for a check. Exits 1 and lists every
finding.
"""

import re
import sys
from pathlib import Path

USES = re.compile(r"^\s*(?:-\s*)?uses:\s*['\"]?([^'\"\s#]+)")
PINNED = re.compile(r"@[0-9a-f]{40}$")
PERMISSIONS = re.compile(r"^permissions:", re.MULTILINE)


def main():
    directory = Path(sys.argv[1])
    findings = []
    workflows = sorted([*directory.glob("*.yml"), *directory.glob("*.yaml")])
    for path in workflows:
        text = path.read_text(encoding="utf-8")
        for number, line in enumerate(text.splitlines(), start=1):
            match = USES.match(line)
            if not match:
                continue
            action = match.group(1)
            # Actions inside this repository change only with the repository.
            if action.startswith("./"):
                continue
            if not PINNED.search(action):
                findings.append(f"{path}:{number}: action not pinned to a commit SHA: {action}")
        if not PERMISSIONS.search(text):
            findings.append(f"{path}: no top-level permissions")

    for finding in findings:
        print(finding)
    if not findings:
        print(f"{len(workflows)} workflow(s): actions pinned, permissions set.")
    sys.exit(1 if findings else 0)


if __name__ == "__main__":
    main()
