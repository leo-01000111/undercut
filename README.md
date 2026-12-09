# Undercut

Podium predictions for every Grand Prix, scored in public.

Undercut publishes a podium prediction for each race when qualifying ends, then scores it against
the result. The model lives in [F1-Predictor](https://github.com/leo-01000111/F1-Predictor); this
repo is the site, built with [Astro](https://astro.build) and served from GitHub Pages at
`undercut.leongorecki.eu`, in English (`/`) and French (`/fr/`).

## Pages

| Path | Page |
|---|---|
| `/` | Next race, last race, the season so far, every season |
| `/2026/` | Season: score against the starting grid, calibration, every race, standings |
| `/2026/abu-dhabi/` | Race: the call, predicted podium against the result, the field, inputs, market |
| `/how/` | How the model works and how it is tested |

## Data

`data/` is a copy of the F1-Predictor export (`scripts/export_site_json.py` there):

- `data/live.json`: `site/f1-predictions.json` (next race, last race, title odds, model)
- `data/f1/index.json`, `data/f1/YYYY/season.json`, `data/f1/YYYY/RNN.json`: `site/f1/`
- `data/drivers.json`: driver code to full name. Add new drivers here; unknown codes show as the code.

The deploy workflow refreshes `data/` from F1-Predictor's main branch before each build. To do it locally:

```
node scripts/sync-data.mjs ../../2_F1
```

## Develop

```
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Brand

Paper `#F3EEE2`, ink `#1B1814`, red `#B3241B` (`#E8301F` on black), came-true green `#25604A`.
Barlow Condensed for headings and the logo, IBM Plex Sans for text, IBM Plex Mono for numbers only.
The logo is the undercut line (grey lane, red dip, dot) as the u, followed by "ndercut".

Undercut is not affiliated with Formula 1, the FIA or any team.
