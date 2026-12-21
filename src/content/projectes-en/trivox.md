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
statValue: "170 tests · 100% on the logic"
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

## A word game on a board of triangles

TRIVOX is a web game for up to four players inspired by the mechanic of closing triangles. The board is a hexagon full of letters: you pick two neighbouring letters, type a Spanish word that starts with the first and ends with the second, and a line in your colour is drawn. Whoever places the third line of a triangle keeps it, even if the other two lines belong to the opponent.

There are no turns: all players move at the same time. If several go for the same line, whoever sends first gets it, and the database makes that call.

## What you can do

- **Online matches against another person:** up to four people can play, and each match is shared in real time between all of them.
- **Matches against a bot:** four levels (easy, medium, hard and expert) that change its speed, vocabulary and whether it hunts for triangles.
- **Match options:** three board sizes (7, 19 or 37 letters), a 1, 3 or 5-minute countdown or play until the board is full, and a minimum word length from 4 to 7 letters.
- **Scoring with nuance:** every letter counts, rare words score more, closing a triangle gives +100, and a golden letter appears near the end of the match worth +50 to whoever uses it first.
- **Weekly speedrun:** an identical board for everyone that changes every Monday. You draw all 12 lines as fast as you can, and the server measures the time. When you finish, a shareable image is generated that does not reveal letters or words.
- **Accounts and rankings:** sign-up with a username and password, plus rankings for the best players and the best times of the week.

## Architecture

The frontend is **vanilla JavaScript** with ES modules, HTML, CSS and SVG, bundled with **Vite**. The backend is **Supabase** (Auth, Postgres and Realtime), but **without its SDK**: communication uses native `fetch` and `WebSocket`.

The code is split into three layers with a clear separation:

- `game/`: pure game logic (board, rules, scoring, bot, speedrun). It never touches the DOM or the network.
- `api/`: communication with Supabase (authentication, Postgres functions and the Realtime client).
- `pages/`: the interface, which only renders.

Functions receive from outside everything they do not control (`fetch`, `WebSocket`, the clock and randomness), so they can be tested without a browser or a server.

### A design decision: store the moves, not the board

To know the state of a match, you start from an empty board and apply its moves in order. Each move is a small `INSERT`, a player who reloads the page recovers the whole match, and all players always reach the same state. The ranking is not stored either: it is computed from finished matches.

### Real time

The WebSocket only announces that there is news; the database is always the source of truth. Clients also poll every 3 seconds in case a notice was lost.

### Database security

The browser never writes directly to the match tables. They have RLS enabled and everything goes through Postgres functions that validate every move (player, letter adjacency, free line, length, unused word). If several players claim the same line at once, the function locks the match row and decides who arrived first.

## Quality and deployment

- **170 unit tests with Vitest.** The game logic and the server communication have 100% coverage, set as a mandatory minimum: if it drops, the tests fail. The interface is not tested.
- **A `pre-push` hook** that runs the tests with coverage before changes are pushed.
- **GitHub Actions:** on every push to `main` it runs the tests again and, only if they pass, applies new migrations to Supabase.
- **Vercel:** runs the tests before building. If they fail, nothing is published.

## Known limits

The dictionary, word rarity and bonus points are decided by the client, as the project brief required. Someone calling the API by hand could claim lines with invented words or award themselves extra points. A safer version would move the dictionary and the bonus calculation into the database `play_move` function.
