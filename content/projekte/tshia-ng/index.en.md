---
title: "Website & Server"
kind: website
draft: true
status: erschienen
year: 2026
summary: "Two projects, one goal: setting up my own website."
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
# scripts/showcase-website rebuilds the pictures.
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
source_hash: "f6075cdecff7afdd4973a192368c8ef1f0dd7fa98a76a45adf7d5c4fe9b9e6d3"
---


## [DEINE ÜBERSCHRIFT]

[DEIN TEXT]
