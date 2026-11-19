"""Checks security.txt in the built site against RFC 9116.

Usage: python3 -I scripts/lib/check_security_txt.py <public dir> <own host>

Contact and Expires are required. Expires must lie in the future, at most a
year ahead (the RFC's recommendation). The check fails 30 days before the
date, as the reminder to renew it in static/.well-known/security.txt.
"""

import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

RENEW_BEFORE = timedelta(days=30)
LONGEST = timedelta(days=366)


def main():
    public, own_host = Path(sys.argv[1]), sys.argv[2]
    path = public / ".well-known" / "security.txt"
    if not path.is_file():
        sys.exit(f"{path}: missing")

    fields = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.strip() and not line.startswith("#") and ":" in line:
            name, value = line.split(":", 1)
            fields.setdefault(name.strip().lower(), []).append(value.strip())

    findings = []
    contacts = fields.get("contact", [])
    if not contacts:
        findings.append("no Contact field")
    for contact in contacts:
        if not contact.startswith(("mailto:", "https://", "tel:")):
            findings.append(f"Contact is not a mailto:, https: or tel: URI: {contact}")

    expires = fields.get("expires", [])
    if len(expires) != 1:
        findings.append(f"exactly one Expires field is required, found {len(expires)}")
    else:
        try:
            date = datetime.fromisoformat(expires[0].replace("Z", "+00:00"))
            left = date - datetime.now(timezone.utc)
            if left < RENEW_BEFORE:
                findings.append(f"Expires {expires[0]} is less than {RENEW_BEFORE.days} days away "
                                "or over: set a new date")
            elif left > LONGEST:
                findings.append(f"Expires {expires[0]} is more than a year away")
        except (ValueError, TypeError):
            findings.append(f"Expires is not a date like 2027-01-31T00:00:00Z: {expires[0]}")

    wanted = f"https://{own_host}/.well-known/security.txt"
    if fields.get("canonical", [wanted]) != [wanted]:
        findings.append(f"Canonical should be {wanted}")

    for finding in findings:
        print(f"{path}: {finding}")
    if not findings:
        print(f"security.txt: valid until {expires[0]}.")
    sys.exit(1 if findings else 0)


if __name__ == "__main__":
    main()
