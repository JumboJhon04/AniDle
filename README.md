# AniDle

[Play AniDle](https://anidle-jumbo04.truecake3.chatgpt.site) · English / Español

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

- The daily puzzle changes at midnight UTC. The server scores guesses and withholds the answer until a win or the sixth guess. This is a casual game with no account or anti-cheat guarantees.
- Compare the first TV entry by premiere year, two curated genre tags, studio, episode count and premiere season. Green means equal, orange means one shared tag and gray means different. Arrows point toward the answer.
- Only wins unlock trivia. Progress and language stay in localStorage on this browser and origin.
- React, TypeScript and Tailwind power the UI. Express serves the bundle and requests Japanese titles from [Jikan](https://docs.api.jikan.moe/) on demand. Gameplay and trivia work without this optional metadata. The smoke test mocks this endpoint.

## Modes and rewards

Infinite mode saves its current round separately from the daily puzzle. Each new round excludes the previous answer. Both modes unlock AniDex entries, but only daily wins count toward the streak. Search your collection, star favorites and use the trophy menu to review six milestones. Progress stays on the current browser.

The collection includes 150 titles. Each title includes a fact in English and Spanish. Japanese titles depend on the optional Jikan endpoint.

## Deployment

Use Node.js 24. The Express server reads PORT and defaults to 3000. The daily mode requires the API. Infinite mode runs in the loaded browser.

```sh
docker build -t anidle .
docker run --rm -p 3000:3000 anidle
```

For a Worker deployment, run `npm run build:worker`. The ESM output in `dist/server/index.js` embeds the static assets and serves the same daily scoring logic.

## Screenshots

![Infinite mode with example clues](docs/desktop.png)

[Mobile layout](docs/mobile.png)
