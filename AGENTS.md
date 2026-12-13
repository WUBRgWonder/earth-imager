# Earth Imager: instructions for AI agents

## What this is

A mobile-first, app-like web app for exploring Earth through real satellite imagery: a 3D globe, a gallery/tour of standout satellite shots, a before/after time-machine slider, live satellite tracking, NASA natural events, poles, NYC live, weather, a night-sky view, and geography guessing games. All imagery must be real (no AI-generated or fake images).

Hosted on GitHub Pages from `main` (public repo). Plain HTML/CSS/JS, no build step; libraries load from CDNs.

## Layout

- `index.html` main globe/explorer · `space.html` 3D space view · `poles.html` · `nyc.html` NYC live · `weather.html` · `sky.html` night sky
- `play.html` game hub; games in `where/`, `tradle/`, `blitz/` (Landmark Blitz); `nyc/`
- `nav.js` shared navigation · `orbit-worker.js` satellite orbit math · `sw.js` service worker (offline cache) · `manifest.webmanifest` install as an app
- `.github/workflows/satellites.yml` refreshes satellite data and Earth textures every 6 hours onto the `data` branch. Don't touch it or the `data` branch.

## Extra rules for this repo

- **Pushing to `main` deploys the live site.**
- **Bump the cache version** (`const C=prefix+'vNN'` in `sw.js`) whenever you change a cached file, and add new pages to `SHELL`, or installed copies won't update.
- **Never change hosting or deployment.** It stays on GitHub Pages. Kenneth has been burned by unapproved infrastructure changes.
- **Real data only:** free, public sources (NASA GIBS, CelesTrak, etc.), no API keys in the code.
- Ideas Kenneth wants later, not now: friend challenges with shareable links, live satellite/telescope streams, and a photo guessing game (birds, trees, flowers, landmarks). Don't build these unless asked.

## Tests

No test suite. Open every page you touched on a phone-sized viewport and a desktop viewport, check the browser console for errors, and describe what you checked in the PR.


## Rules for helper agents (Jules, Gemini, Codex, any AI that isn't the lead)

Kenneth owns this project. Claude is the lead developer and reviews every helper change before it merges.

1. **Branch and pull request only.** Never commit or push to `main`. Work on a branch named `<agent>/<short-task>` (for example `jules/mobile-header`) and open a pull request. Kenneth or Claude merges.
2. **Read first.** Read this file and the docs it points to before changing anything. If the task conflicts with a rule here, stop and say so in the PR instead of guessing.
3. **Small, focused changes.** One task per PR. Don't refactor, rename, reformat or "clean up" code the task didn't ask about.
4. **Never touch infrastructure** without Kenneth's explicit OK: hosting, build settings, deploy config, GitHub Actions workflows, domains, secrets, paid plans, dependencies.
5. **No secrets.** Never add API keys, tokens or passwords to code, commits or PR text. Never print or log them.
6. **Prove it works.** Run the project's tests (listed below) and say in the PR what you ran and what you checked by hand. If you couldn't test something, say so plainly.
7. **Don't break the live look.** The site is used by real people. Design direction: clean, sleek, simple, easy to use. On phones, controls collapse so they never block the main view.
8. **Kenneth decides** product rules, thresholds and naming. Propose, don't decide.
9. **PR description:** what changed, why, how you tested it, anything unfinished or risky. Plain English, short.
