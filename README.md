# Kambrel: Investor Pitch Site

The pitch site for Kambrel, the all-in-one tool for business success. It has the two decks (Investor Pitch and Product Demo), a full-screen presenter with auto play, the business plan, financial projections and downloads. The name, domain, email, tagline and logo all come from `src/data/brand.js`.

## Quick Start

```bash
npm install
npm run dev -- --host 0.0.0.0 --port 4173
```

Open `http://localhost:4173/`

---

## GitHub Pages Deploy

This repo deploys through the GitHub Pages workflow in [./.github/workflows/deploy.yml](.github/workflows/deploy.yml). It does not rely on a local `npm run deploy` script.

### Build locally

```bash
npm run build
```

### Deploy

Push to the `main` branch and GitHub Actions will publish the built site from the `dist` folder.

Your site will be live at:

`https://YOUR_USERNAME.github.io/TheAppPitch/`

### Important note for images

Use relative asset paths such as `./demo-assets/...` instead of `/demo-assets/...` so the images resolve correctly when the site is served from a repo subpath on GitHub Pages.

---

## Project Structure

```
src/
├── data/
│   ├── brand.js        ← Name, domain, email, tagline, logo style. The one place they live.
│   ├── facts.js        ← Every number and claim, with sources.
│   ├── decks/index.js  ← The deck list (Investor Pitch, Product Demo).
│   └── plan.js         ← Business plan content.
├── kambrel/            ← The decks: tokens, presenter, sounds, one file per slide.
│   ├── slides/         ← Investor Pitch slides.
│   └── demo/           ← Product Demo slides.
├── themes/kambrel/     ← The site theme: Day (Warm Ivory) and Night (Deep Midnight).
├── components/         ← Nav, footer, bottom nav, page header, wordmark, animated logo.
├── pages/              ← One file per page.
└── utils/              ← PDF and PowerPoint downloads.
public/
├── brand/              ← Animated logos: <style>-light.svg and <style>-dark.svg.
├── decks/<deck>/NN.jpg ← A picture of each slide, used for previews and downloads.
├── proof/              ← Customer site screenshots for the Traction slide.
└── sound/              ← The deck's notification ping.
```

---

## After Changing a Slide

Refresh the slide pictures so the previews and downloads match:

1. `npm run dev`
2. `npm i -D playwright && npx playwright install chromium` (first time only)
3. `node scripts/deck-stills.mjs`

---

## Swapping the Logo

Set `logoStyle` in `src/data/brand.js` to `'lift'` or `'postmark'`. A new logo needs two files in `public/brand/`: `<style>-light.svg` and `<style>-dark.svg`.

---

## Presenter Keys

| Key | Action |
|-----|--------|
| `→` or `Space` | Next slide |
| `←` | Previous slide |
| `A` | Auto play on or off |
| `S` | Sound on or off |
| `N` | Speaker notes |
| `F` | Full screen |
| `Esc` | Leave the presenter |

Each slide's auto-play time is `autoMs` in `src/kambrel/deck.js` and `src/kambrel/demo/deck.js`.

Deep links: `#/pitch/investor?slide=3` opens slide 3; add `&auto=1&sound=1` to start auto play with sound.
