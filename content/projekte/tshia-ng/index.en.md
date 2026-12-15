---
title: "Website, Server & Theme"
kind: website
draft: true
status: published
year: 2026
summary: "Three projects, one goal: setting up my own website."
cover: icon.svg
image: showcase.png
weight: 20
featured: true
highlight: false
# Only the processed variants go to public/, not the original PNGs.
build:
  publishResources: false
links:
  - label: "Website code"
    url: "https://github.com/niklastshiang/tshia.ng"
  - label: "Server code"
    url: "https://github.com/niklastshiang/infra"
  - label: "Theme code"
    url: "https://github.com/niklastshiang/saeksiboii"
  - label: "Theme demo"
    url: "https://saeksiboii.tshia.ng/"
credit: "Photo in the theme demo: [“Elegant man near a red wall”](https://commons.wikimedia.org/wiki/File:Elegant_man_near_a_red_wall_(Unsplash).jpg) by Ayo Ogunseinde, [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en)."
# scripts/showcase-website rebuilds the pictures, except theme-*: taken from the theme's demo on 2026-12-15.
gallery:
  - src: showcase.png
    dark: showcase-dark.png
    alt: "Three overlapping windows: at the top the checks of the static site and the tasks of the Ansible playbook that sets up the server, in front the home page of tshia.ng"
  - src: home.png
    dark: home-dark.png
    alt: "The home page: Niklas against an orange wall, next to him his name and the jump links Projects, Blog and Now"
  - src: check.png
    alt: "A terminal with scripts/check: build without warnings, no JavaScript, translations, links, valid HTML, accessibility, size budget, security, and at the end: All checks passed"
  - src: ansible.png
    alt: "A terminal with the tasks of the Ansible playbook: firewall, SELinux, updates, Caddy in a sandbox, one upload account per site for rsync, CIS hardening"
  - src: theme-home.jpg
    alt: "The start page of the theme demo: a man in a dark suit and sunglasses in front of a dark red wall, next to him in large type the name Mister Säksiboii and the jump links Projects, Blog and Now"
  - src: theme-projects.png
    dark: theme-projects-dark.png
    alt: "The projects of the theme demo as big cards: a synthesizer on lilac with a “New!” badge, next to it a book with a teal stripe"
source_hash: "b8ac1e9fbc54d90ceb24fff00e8e127f5fe9f5352817287580cd49ae3ae0bc9b"
---


## [DEINE ÜBERSCHRIFT]

[DEIN TEXT]
