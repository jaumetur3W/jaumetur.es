---
draft: false
order: 4
image: { src: "/img/real/firmapresu-lista.webp", alt: "FirmaPresu demo quote list" }
title: "FirmaPresu — Renovation quotes signed on a phone"
subtitle: "For self-employed builders and installers: the quote is made at the client's home and the client signs it from a link."
tagline: "Quote, WhatsApp link and finger signature."
icon: "bx:buildings"
color: "amber"
role: "Full design and development"
year: "2026"
client: "Own project · no customers yet"
badge: "Self-employed · in development"
statLabel: "Status"
statValue: "Demo not published yet"
verificationMethod: "136 automated tests in the repository, run locally on 25/12/2026. Private code."
stack: ["React", "TypeScript", "PWA", "Supabase", "PostgreSQL", "jsPDF"]
---

## Problem

A tradesperson takes measurements on site, writes up the quote at night, sends it by WhatsApp and waits for a “go ahead” with no signature and no record of which version was accepted.

## Solution

### Works today

Built and tested locally, not published:

- Clients and a catalogue of line items, with a phone-first editor.
- VAT per line, exempt and reverse charge.
- PDF generated on the phone itself.
- Private link with expiry to share on WhatsApp.
- The client signs or declines without registering, and there is a record of what was accepted.

### Demo

There is a demo mode with fictitious data that runs without a server. It is not published yet; I will link it here when it is.

### Planned

Publishing the demo and testing it with tradespeople. Invoicing, Verifactu, payments and a native app are outside the first version.

## Screenshots

Screenshots from the demo mode, with fictitious data.

<div class="shots-phone">
<figure>
  <img src="/img/real/firmapresu-lista.webp" alt="FirmaPresu demo quote list" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Quotes and status</figcaption>
</figure>
<figure>
  <img src="/img/real/firmapresu-editor.webp" alt="Quote editor on a phone" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Editor</figcaption>
</figure>
<figure>
  <img src="/img/real/firmapresu-firma.webp" alt="Screen where the client signs with a finger" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Client signature</figcaption>
</figure>
<figure>
  <img src="/img/real/firmapresu-firmado.webp" alt="Accepted quote showing the signature" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Accepted</figcaption>
</figure>
</div>

## What you can check

There is no public link yet. I can show the demo on a video call: [ask for it](/en/contact/).

<details>
<summary>Technical details</summary>

- PWA with React 19, TypeScript and Vite; Supabase (PostgreSQL, email link login and realtime).
- Row-level security separates each business; public access goes through functions that validate a token.
- Amounts in cents, and an accepted quote cannot be changed.
- On signing it stores name, signature, date and the SHA-256 fingerprint of the PDF the client saw.

</details>
