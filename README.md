# AniDle

[Play AniDle](https://anidle-jumbo04.truecake3.chatgpt.site) · English / Español

A bilingual daily anime guessing game. Find the title in six tries, collect trivia in your AniDex and share a spoiler-free grid.

In Duel, pick the earlier premiere in five pairs of shows. Your best score stays on this device and your daily streak is unaffected.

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

## Architecture

The React client renders the clue board, discovery cards and AniDex from `components/`. It sends the UTC day and an ordered list of guesses to the API. Both Express and the Worker call the same HTTP handlers.

| Module                   | Responsibility                                                                   |
| ------------------------ | -------------------------------------------------------------------------------- |
| `api/routes.ts`          | Match requests and inject the title service                                      |
| `api/controllers.ts`     | Validate JSON requests, enforce a 128 KiB limit and map errors to HTTP responses |
| `daily.ts` and `game.ts` | Select the daily answer, compare clues and calculate streaks                     |
| `api/titles.ts`          | Fetch Japanese titles with a timeout and cache successful responses              |

## Explore the API

Start the server and visit [Swagger UI](http://localhost:3000/docs/). The [OpenAPI contract](public/openapi.json) is checked during tests. Call `GET /api/daily` to get the current UTC day, then send that day and an array of unique catalog IDs to `POST /api/play`. The following example uses Node.js 24.

```js
const base = "http://localhost:3000/api";
const { day } = await fetch(base + "/daily").then((r) => r.json());
const response = await fetch(base + "/play", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ day, ids: [20] }),
});
console.log(await response.json());
```

## Quality checks

Run `npm run lint`, `npm run format:check` and `npm run coverage`. Coverage measures the modules exercised by Node tests. The separate Chrome smoke test covers gameplay and API docs. CI builds and checks the Worker and uploads a seven-day artifact after the tests pass. Publishing to Sites is a separate step.

See the [changelog](CHANGELOG.md) for release history.

## Contributing

See [the contribution guide](CONTRIBUTING.md) for the fork workflow, validation commands and review process. External contributors do not need write access.
