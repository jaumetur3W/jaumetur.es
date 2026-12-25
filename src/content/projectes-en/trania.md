---
draft: false
title: "TranIA — Gym management and training plans"
subtitle: "An app for gyms and trainers: members, classes, invoices and routines calculated with rules that are explained to the member."
seoTitle: "TranIA: gym management software (SaaS)"
tagline: "Running the gym and coaching the member in one app."
icon: "bx:dumbbell"
color: "emerald"
role: "Full-stack design and development"
year: "2026"
client: "Own project"
badge: "Gyms and trainers"
statLabel: "Status"
statValue: "Online · test payments only"
verificationMethod: "Application available at jaumetur.es/trania and automated tests in a private repository."
liveUrl: "https://jaumetur.es/trania/"
stack: ["React", "TypeScript", "Python · FastAPI", "PostgreSQL", "Expo / React Native"]
order: 2
image: {
  src: "/img/preview-trania.webp",
  alt: "TranIA — Sports management and athletic performance platform"
}
---

## Problem

Many small gyms keep members and fees in one program, bookings in another and training routines on paper or in a spreadsheet.

## Solution

### Works today

- Member records, memberships and CSV import (Glofox, Mindbody or Excel).
- QR code access and a head count based on logged entries and exits.
- Classes with bookings, capacity limits and waiting list.
- Numbered invoices and PDF receipts.
- Staff, shifts, machines, faults and maintenance.
- Routines, load progression and daily adjustment calculated with fixed rules, no generative AI, with the reason for each change.
- The gym's own branding (logo and colours).

### Demo

- **Online payments:** the live version uses a simulator; no real money is charged.
- **Native mobile app:** it exists in the code but is not published in the app stores. It is used from the browser.

### Planned

Not built yet: interactive floor plan, profitability and cash forecast, per-room occupancy with sensors, purchasing and stock, document vault and automatic messages to inactive members.

## Screenshots

<figure>
  <img src="/img/real/trania-preview.webp" alt="TranIA dashboard with active members and classes" width="1200" height="750" loading="lazy" decoding="async" />
  <figcaption>Gym dashboard</figcaption>
</figure>

<figure>
  <img src="/img/real/trania-exercises.webp" alt="TranIA exercise catalogue with muscle groups" width="1200" height="750" loading="lazy" decoding="async" />
  <figcaption>Exercise catalogue</figcaption>
</figure>

## What you can check

The application is online and you can open it: [jaumetur.es/trania](https://jaumetur.es/trania/). I do not claim gym customers or usage figures.

<details>
<summary>Technical details</summary>

- Web frontend in React and Vite; API in Python with FastAPI; PostgreSQL with Alembic migrations.
- Several gyms on one installation, with separate data and role permissions.
- Training engines are plain Python, with no database or interface, and have their own tests. Estimated 1RM uses the Epley formula.
- Data export and erasure to cover GDPR articles 20 and 17.
- Plans defined in the code: Free, Solo (€35/month), Pro (€49/month) and Elite (€99/month).

</details>
