---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
summary: ""
kind: app            # app | book | website, or any kind_<name> in i18n
status: in-progress  # in-progress | published | discontinued
year: {{ now.Year }}
weight: 50
featured: false      # on the start page
highlight: false     # the one orange card, at most one project
# cover: icon.svg
# links:
#   - label: "Website"
#     url: "https://example.org/"
#     card: true     # also as a button on the card
# gallery:
#   - src: screenshot.png
#     dark: screenshot-dark.png
#     alt: ""
---
