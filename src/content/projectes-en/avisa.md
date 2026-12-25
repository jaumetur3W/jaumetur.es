---
draft: false
title: "AVISA — Get quotes for repairs and home jobs"
subtitle: "An installable web app to post a job and receive quotes from tradespeople. My DAW final project."
tagline: "Post the problem and compare quotes from your phone."
icon: "bx:wrench"
color: "red"
role: "Full-stack development: Angular and Spring Boot"
year: "2025 – 2026"
client: "DAW final project"
badge: "Trades and home services · PWA"
statLabel: "Status"
statValue: "Online · installable on phones"
verificationMethod: "Application available at jaumetur.es/avisa. Frontend and backend in private repositories; I can show them."
liveUrl: "https://jaumetur.es/avisa/inici"
stack: ["Angular 18", "TypeScript", "Spring Boot", "PostgreSQL", "JWT", "PWA"]
order: 1
image: {
  src: "/img/avisa-logo.png",
  alt: "AVISA professional services, home tasks, and renovation platform"
}
---

## Problem

For a breakdown or a small renovation it is hard to find someone local and compare quotes without a round of phone calls.

## Solution

### Works today

- Sign up as customer or tradesperson, with email confirmation and password recovery.
- Posting jobs, sending and accepting quotes.
- Service offers published by tradespeople and tracking of each task.
- Reviews, in-app notices and contact through WhatsApp.
- Admin panel, with verification requests and approval for tradespeople.
- Installs on the phone from the browser.

### Demo

This is a live portfolio project. I do not present real users, tradespeople or jobs as results.

### Planned

No features are announced for a next version.

## Screenshots

<figure class="shot-single">
  <img src="/img/real/avisa-app-comunidad.webp" alt="AVISA mobile screen for customers and communities" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Mobile view</figcaption>
</figure>

<figure class="shot-single">
  <img src="/img/real/avisa-app-tareas.webp" alt="AVISA mobile task list" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Tasks</figcaption>
</figure>

## What you can check

The application is online: [jaumetur.es/avisa](https://jaumetur.es/avisa/inici). I can show the code and its history [on request](/en/contact/).

<details>
<summary>Technical details</summary>

- Angular 18 with standalone components, lazy loading and a service worker.
- REST API in Java with Spring Boot, PostgreSQL and JWT authentication with roles.
- Interface in Valencian, Spanish and English.
- Frontend, API and database on one Google Cloud virtual machine, with nginx and HTTPS.

</details>
