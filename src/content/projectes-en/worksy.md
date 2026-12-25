---
draft: false
title: "Worksy — Team, time clock and leave for small companies"
subtitle: "An app to manage staff, working hours and holidays. In development: it runs locally and is not published yet."
tagline: "Team, time records and leave in one place."
icon: "bx:buildings"
color: "indigo"
role: "Full-stack design and development"
year: "2026"
client: "Own project · in development"
badge: "Team management · in development"
statLabel: "Status"
statValue: "In development · not published"
verificationMethod: "The repository's automated tests, including tests against PostgreSQL, run locally on 24/12/2026. Private code; I can show it."
stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "Docker"]
order: 3
image: {
  src: "/img/preview-worksy.webp",
  alt: "Worksy — All-in-One Enterprise Management, HR & Productivity SaaS"
}
---

## Problem

In a small company, clock-ins often live on paper or in a spreadsheet, holidays go through WhatsApp and staff details sit somewhere else. Reconciling it all at month end takes time and leaves doubts about who changed what.

## Solution

### Works today

Built and tested locally, not published online:

- Company sign-up, login, two-step verification and password recovery.
- Roles and permissions, with each company's data separated in the database.
- Team directory, single-use invitation links and offboarding that revokes access.
- Clock in, breaks and clock out, with CSV export.
- Time corrections with a reason and approval, keeping the original record.
- Holidays and absences: requests, approvals, balances and public holidays per workplace.

### Demo

The other screens (tasks, shifts, calendar, mail, documents, payroll, assistant and integrations) are a prototype with sample data: you can browse them, but they save and connect nothing. There is also a demo mode with a fictitious company, not published yet.

### Planned

- Documents, pre-payroll and compliance.
- Plans and subscription billing.
- Legal review of the time record, security audit and publication.
- External integrations (Google, Microsoft and similar) have not been built.

## Screenshots

Screenshots come from the prototype, with sample data.

<figure>
  <img src="/img/real/worksy-dashboard.webp" alt="Worksy prototype overview with sample hours, tasks and holidays" width="1200" height="750" loading="lazy" decoding="async" />
  <figcaption>Daily overview (prototype)</figcaption>
</figure>

<figure>
  <img src="/img/real/worksy-time-tracking.webp" alt="Worksy prototype time clock with sample records" width="1200" height="750" loading="lazy" decoding="async" />
  <figcaption>Time tracking (prototype)</figcaption>
</figure>

## What you can check

There is no public link and there are no customers. What I can show on a video call is the app running, its tests and the code history: [ask me for a walkthrough](/en/contact/).

<details>
<summary>Technical details</summary>

- Frontend: React, TypeScript, Vite and Tailwind CSS.
- API: Node.js and Express with Zod validation; background jobs with BullMQ and Redis.
- Data: PostgreSQL with Prisma and row-level security to separate companies.
- Sessions with `HttpOnly` cookies, rotating refresh and CSRF protection.
- Tests with Vitest and Playwright.

</details>
