# Contributing to AniDle

Found a bug or a missing anime? Open an issue with reproduction steps or the title and a reference for its metadata. Avoid posting the answer to today's puzzle.

## Propose a change

1. Fork the repository. GitHub may copy only main, so fetch develop from the upstream repository after cloning your fork.
2. Start a short-lived branch for one change.

```sh
git remote add upstream https://github.com/JumboJhon04/AniDle.git
git fetch upstream develop
git switch -c feature/my-change upstream/develop
npm ci
```

3. Use Node.js 24. Run the checks below, then start the app. For browser changes, run `node smoke.mjs` in a second terminal with CHROME set to your Chromium executable.

```sh
npm run lint
npm run format:check
npm run coverage
npm run build:worker
node verify-worker.mjs
npm start
```

4. Commit with a short Conventional Commit message, push to your fork and open a pull request targeting `JumboJhon04/AniDle:develop`. Include verification steps, relevant screenshots and any limitations.
5. Wait for JumboJhon04 to review and merge. A passing build alone does not publish your changes. Stable releases go from a release branch to main.

## Catalog changes

Preserve existing IDs and order. Include the first TV season, two genre tags, verified credits, a short original fact in Spanish and English, and alternate titles when useful. Cite sources in the PR. Update the daily rotation boundary and regression tests before changing catalog size so old saves remain valid. Use original text and assets you have permission to contribute.
