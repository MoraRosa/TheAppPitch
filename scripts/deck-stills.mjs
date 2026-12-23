// ─── DECK STILLS ──────────────────────────────────────────────────────────────
// Takes a 1920 x 1080 picture of the last moment of every slide, for the PDF and
// PPTX downloads (public/decks/<deck>/NN.jpg). Run it after changing a slide:
//
//   1. npm run dev          (leave it running)
//   2. npm i -D playwright && npx playwright install chromium   (first time only)
//   3. node scripts/deck-stills.mjs
//
// Optional: DEV_URL=http://localhost:5173 node scripts/deck-stills.mjs

import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const DEV_URL = process.env.DEV_URL || 'http://localhost:5173';
const DECKS = { investor: 13, demo: 12 };
const WAIT_MS = 9000; // long enough for every slide's animation to finish

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
for (const [id, count] of Object.entries(DECKS)) {
  mkdirSync(`public/decks/${id}`, { recursive: true });
  for (let n = 1; n <= count; n++) {
    await page.goto(`${DEV_URL}/#/pitch/${id}?slide=${n}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(WAIT_MS);
    const file = `public/decks/${id}/${String(n).padStart(2, '0')}.jpg`;
    await page.screenshot({ path: file, type: 'jpeg', quality: 82 });
    console.log('saved', file);
  }
}
await browser.close();
