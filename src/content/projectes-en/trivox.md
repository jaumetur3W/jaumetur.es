---
draft: false
title: "TRIVOX — Real-time word game for up to four players"
subtitle: "Multiplayer web game: two to four people play at the same time, joining neighbouring letters with Spanish words to close triangles, with online opponents, a bot and a weekly speedrun."
tagline: "Join letters with words, close triangles and win. No turns, real time, with rankings."
icon: "bx:joystick"
color: "violet"
role: "Full design and development: interface, game logic, database and deployment"
year: "2026"
client: "Personal project · web game"
badge: "Web game · Real-time multiplayer"
statLabel: "Test coverage"
statValue: "Play in your browser, nothing to install"
verificationMethod: "Playable match on the published site and a Vitest test suite with a mandatory coverage threshold set in the project configuration"
liveUrl: "https://projecte-joc-vanilla.vercel.app"
githubUrl: "https://github.com/jaumetur3W/trivox"
stack: ["Vanilla JavaScript", "Vite", "Supabase", "PostgreSQL", "Realtime (WebSocket)", "Vitest", "Vercel", "GitHub Actions"]
order: 8
image: {
  src: "/img/preview-trivox.webp",
  alt: "TRIVOX hexagonal board with coloured letters during a match against the bot"
}
---

## Problem

In a turn-based word game, whoever is waiting has nothing to do. The challenge was letting several people play at once without clashing.

## Solution

Web game for two to four players: join neighbouring letters with Spanish words to close triangles. It has online matches, a bot with four levels, a weekly speedrun, accounts and a ranking. If two people go for the same line, the database decides.

## Screenshots

<figure>
  <img src="/img/preview-trivox.webp" alt="TRIVOX board during a match against the bot" width="1200" height="750" loading="lazy" decoding="async" />
  <figcaption>Match against the bot</figcaption>
</figure>

## What you can check

You can [play the published game](https://projecte-joc-vanilla.vercel.app) and [read the code](https://github.com/jaumetur3W/trivox). On 25/12/2026 all 190 tests passed, with 100% coverage of game logic and communication; the interface is not tested.

<details>
<summary>Technical details</summary>

- JavaScript without frameworks, Vite and SVG. Supabase (Auth, PostgreSQL and Realtime) used through `fetch` and `WebSocket`, without its SDK.
- Moves are stored and the board is rebuilt from them.
- Tables use row-level security and a PostgreSQL function validates each move.
- Known limit: the dictionary and bonus points are decided by the browser, so someone could cheat by calling the API directly.

</details>
