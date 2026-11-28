# First Class

Offline-first study app (PWA) for the Scouts BSA First Class rank. Sibling of Second Class (RoFo18/trail-ready).

- Teaches and tests only what a Scout needs to pass the First Class knowledge requirements, or the core knowledge for the hands-on ones. `docs/requirements.md` is the source of truth; `docs/audit.csv` ties every question, Learn line and image to an expected sign-off answer; `docs/sources.md` lists every safety source and date.
- Core content (`site/learn.js`, `site/bank.js`) works anywhere. Local content lives in `site/regions/la-jolla.js`, merged by `site/content.js`.
- `site/` is the static app (no build step). Netlify publishes it from `main`.
- Tests: `node tests/order.test.mjs` (order matches the official requirements), `node tests/slots.test.js` (answer-position balance, guessing strategies, banned strings, ordering allowlist, local-term check, images, audit). Netlify runs both on every deploy. Phone smoke test: serve `site/` on :8765, then `python3 tests/smoke.py --stub`.
- Build scripts: `python3 build/diagrams.py` (SVG diagrams), `node build/dump.mjs` (plain content dump for review), `node build/audit-csv.mjs` (rewrites docs/audit.csv).
