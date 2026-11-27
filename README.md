# Black Friday Deal Finder 2026

[![Competition](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/irfanirawan1108-spec/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/irfanirawan1108-spec/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Entry for the [make.fun](https://make.fun/bounty/black-friday-deal-finder-01) competition **“Build the best real Black Friday deal finder”**.

## What it does

A static deal-finder site of **33 real Black Friday and Cyber Monday deals**,
checked on Black Friday, November 27, 2026, at Amazon, Best Buy, Walmart and
Target. Every deal shows its product, store, store link, sale price, usual
price, discount, the time its price was checked and the source that reported
it — plus an honest verdict: **NEW LOW** (lowest price ever), **STRONG DEAL**
(25%+ off) or **ROUTINE SALE** (a small cut, listed honestly, not hyped).

Search and filters work: search by product, filter by category, store and
minimum discount, sort by biggest discount, biggest $ saving, price or name.
Each deal has its own page on a hash route (`#/deal/<id>`). The layout works
on desktop and on a phone. The site loads nothing from the network — all
deals live in its own files.

## Run

```sh
node serve.ts
# open http://localhost:8080
```

Hand the entry in (writes `out/` with `app/`, `screenshots/` and
`dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` needs Node 22 or later and uses only the standard library.

## Layout

- `main.ts` — entrypoint: copies `app/` + `screenshots/` to the output dir and writes `dossier.json` with the vendored make.fun library.
- `app/index.html` — the page shell: hero stats, search/filter controls, footer with the verdict legend.
- `app/data.js` — the 33 deals, each with store, prices, verdict, evidence and source.
- `app/filters.js` — discount math, filtering and sorting (pure functions).
- `app/views.js` — the deal card, list view and single-deal view.
- `app/main.js` — wiring: controls, hash routes, rendering.
- `app/style.css` — the whole look, responsive down to a phone.
- `screenshots/` — 3 real renders of the site (see `shots.json`).
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## License

MIT — see [LICENSE](LICENSE).
