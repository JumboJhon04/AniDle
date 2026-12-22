# AniDle

A bilingual daily anime guessing game. Find the title in six tries, collect trivia in your AniDex and share a spoiler-free grid.

## Run with Node.js 24

```sh
npm ci
npm test
npm run build
npm start
```

Open http://localhost:3000. To run the mobile smoke test against that server, run `node smoke.mjs` in another terminal. Set CHROME to your Chromium executable if it differs from /usr/bin/chromium.

## Rules and design

- The original 24 titles expand to 105 on 21 December 2026. The puzzle changes at midnight UTC. The answer is computed locally and intended for casual play.
- Compare the first TV entry by premiere year, two curated genre tags, studio, episode count and premiere season. Green means equal, orange means one shared tag and gray means different. Arrows point toward the answer.
- Only wins unlock trivia. Progress and language stay in localStorage on this browser and origin.
- React, TypeScript and Tailwind power the UI. Express serves the bundle and requests Japanese titles from [Jikan](https://docs.api.jikan.moe/) on demand. Gameplay and trivia work without this optional metadata. The smoke test mocks this endpoint.

## Modes and rewards

Infinite mode saves its current round separately from the daily puzzle. Each new round excludes the previous answer. Both modes unlock AniDex entries, but only daily wins count toward the streak. Search your collection, star favorites and use the trophy menu to review six milestones. Progress stays on the current browser.

The collection includes 105 titles. The original entries feature trivia and the additional entries credit the creators of the source works. Japanese titles depend on the optional Jikan endpoint.
