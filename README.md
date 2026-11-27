# FRIDAY VAULT — Black Friday Deal Finder

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/noestine/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/noestine/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

**FRIDAY VAULT** is a Black Friday deal finder: 36 real Black Friday deals at 6 stores,
each with its product, store, store link, sale price, usual price, discount, and the
time and source where its price was checked — plus an honest signal on every deal
(NEW LOW / STRONG / GOOD / ROUTINE) with its evidence. Search and filters by category,
store and discount work, the list sorts best-deal-first, and the same product at
another store is shown side by side.

Built for the [make.fun](https://make.fun) competition
[black-friday-deal-finder-01](https://make.fun/c/black-friday-deal-finder-01).

SPDX-License-Identifier: MIT

## How it works

- `app/` — the static site. Vanilla JavaScript, no framework, no network requests.
  - `deals.js` — the 36 deals (product, store, sale price, usual price, store link,
    check time, source, verdict evidence).
  - `verdict.js` — discount math and the deal signal (NEW LOW needs price-history
    evidence; a deep cut without it is STRONG).
  - `filters.js` — search, category/store/discount filters, sorting, hash state.
  - `render.js` — the list, deal cards, detail pages and empty states (all escaped).
  - `app.js` — the entry module: hash routing (`#/`, `#/deal/<id>`, `#/?q=…&cat=…`),
    controls, `window.__shotReady`.
  - `style.css` — the dark vault theme (gold on near-black, cream cards).
- `main.ts` — the entrypoint (Node 22, standard library only): copies `app/` and
  `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier`.
- `serve.ts` — a tiny static server for local development.
- `screenshots/` — 4 screenshots of the site running (see `shots.json`).
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## Run it

Requires Node.js 22.18 or later. No install step, no dependencies.

```sh
node serve.ts            # serves app/ at http://localhost:8080
node serve.ts --port 8090
```

Open http://localhost:8080 in desktop Chrome, or at a phone's size (390×844).
Search, filter by category/store/discount, sort, and open a deal with `#/deal/<id>`.

## Build the hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/app/`, `out/screenshots/` and `out/dossier.json`. Run it twice and
diff the outputs — both runs must be byte-identical.

## Tests

Unit tests cover discount math, verdict thresholds, filters, sorting, hash state,
escaping, deal-data validation, the dossier gate and the static gate checks;
integration tests drive the site in headless Chrome over CDP (list, search,
filters, sort, detail route, phone layout, zero external requests). The suite
runs from the build workspace alongside this repo.

## Prices

Prices were read on 27 Nov 2026 from the source named on each deal card
(a deals roundup that names the store). Verify the price at the store before
buying — prices change during Black Friday.
