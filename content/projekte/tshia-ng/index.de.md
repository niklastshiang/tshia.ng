---
title: "Website & Server"
kind: website
draft: true
status: erschienen
year: 2026
summary: "Zwei Projekte und ein Ziel: meine eigene Website aufsetzen."
cover: icon.svg
image: showcase.png
weight: 20
featured: true
highlight: false
# Only the processed variants go to public/, not the original PNGs.
build:
  publishResources: false
links:
  - label: "Website-Code"
    url: "https://github.com/niklastshiang/tshia.ng"
  - label: "Server-Code"
    url: "https://github.com/niklastshiang/infra"
# Die Bilder baut scripts/showcase-website neu.
gallery:
  - src: showcase.png
    dark: showcase-dark.png
    alt: "Drei überlappende Fenster: oben die Prüfungen der statischen Seite und die Aufgaben des Ansible-Playbooks, das den Server aufsetzt, davor die Startseite von tshia.ng"
  - src: home.png
    dark: home-dark.png
    alt: "Die Startseite: Niklas an einer orangen Wand, daneben sein Name und die Sprungmarken Projekte, Blog und Jetzt"
  - src: check.png
    alt: "Ein Terminal mit scripts/check: Build ohne Warnungen, kein JavaScript, Übersetzungen, Links, gültiges HTML, Barrierefreiheit, Größenbudget, Sicherheit, am Ende: All checks passed"
  - src: ansible.png
    alt: "Ein Terminal mit den Aufgaben des Ansible-Playbooks: Firewall, SELinux, Updates, Caddy in einer Sandbox, ein Upload-Konto pro Seite für rsync, Härtung nach CIS"
---


## [DEINE ÜBERSCHRIFT]

[DEIN TEXT]
