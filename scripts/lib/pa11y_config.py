"""Writes the pa11y-ci config for one colour scheme to stdout.

Usage: python3 -I scripts/lib/pa11y_config.py <base config> <light|dark> <page>...

pa11y-ci drops URLs given as arguments (it runs them through globby), so
they go into a generated copy of .pa11yci.json. Pages are paths relative to
public/, served on localhost:8080 inside the container.
"""

import json
import sys

base, scheme, pages = sys.argv[1], sys.argv[2], sys.argv[3:]
config = json.load(open(base, encoding="utf-8"))
config["urls"] = ["http://localhost:8080/" + page for page in pages]
if scheme == "dark":
    # Blink's PreferredColorScheme: 0 = dark, 1 = light.
    config["defaults"]["chromeLaunchConfig"]["args"].append(
        "--blink-settings=preferredColorScheme=0"
    )
json.dump(config, sys.stdout, indent=2)
