// ─── DECK EXPORT (PDF + PPTX) ─────────────────────────────────────────────────
// Every deck in the registry (data/decks/index.js) is downloadable. Each page is
// a picture of the real slide, taken from public/<deck.stills>/NN.jpg, so the
// files look exactly like the deck. The PPTX also carries the speaker notes.
//
// After changing a slide, refresh the pictures with scripts/deck-stills.mjs.
// A missing picture falls back to a plain page with the slide's label and notes.

import jsPDF from 'jspdf';
import PptxGenJS from 'pptxgenjs';
import { BRAND } from '../data/brand.js';
import { BRAND_COLOURS as B } from '../kambrel/tokens.js';

const BASE = import.meta.env.BASE_URL || './';

export const deckFileName = (deck, ext) => {
  const co = BRAND.name.toLowerCase().replace(/\s+/g, '-');
  const stamp = new Date().toISOString().slice(0, 10);
  return `${co}-${deck.id}-${stamp}.${ext}`;
};

export const stillUrl = (deck, i) => `${BASE}${deck.stills}/${String(i + 1).padStart(2, '0')}.jpg`;

async function loadStill(deck, i) {
  try {
    const res = await fetch(stillUrl(deck, i));
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(blob); });
  } catch { return null; }
}

const loadAll = (deck) => Promise.all(deck.slides.map((_, i) => loadStill(deck, i)));
const hex = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));

// ── PDF: 16:9 pages, one per slide ────────────────────────────────────────────
export async function buildDeckPDF(deck) {
  const W = 960, H = 540;
  const doc = new jsPDF({ unit: 'pt', format: [W, H], orientation: 'landscape' });
  const pics = await loadAll(deck);
  deck.slides.forEach((slide, i) => {
    if (i > 0) doc.addPage([W, H], 'landscape');
    if (pics[i]) { doc.addImage(pics[i], 'JPEG', 0, 0, W, H); return; }
    doc.setFillColor(...hex(B.warmIvory)); doc.rect(0, 0, W, H, 'F');
    doc.setTextColor(...hex(B.aviationBlue)); doc.setFont('helvetica', 'bold'); doc.setFontSize(12);
    doc.text((slide.beat || '').toUpperCase(), 56, 72);
    doc.setTextColor(...hex(B.midnightNavy)); doc.setFont('helvetica', 'normal'); doc.setFontSize(18);
    doc.text(doc.splitTextToSize(slide.notes || '', W - 112), 56, 120, { lineHeightFactor: 1.5 });
  });
  doc.setProperties({ title: `${BRAND.name}: ${deck.name}` });
  return doc;
}

export async function downloadDeckPDF(_theme, deck) {
  (await buildDeckPDF(deck)).save(deckFileName(deck, 'pdf'));
}

// ── PPTX: widescreen, picture per slide, notes kept ───────────────────────────
export async function buildDeckPPTX(deck) {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.title = `${BRAND.name}: ${deck.name}`;
  const pics = await loadAll(deck);
  deck.slides.forEach((slide, i) => {
    const s = pptx.addSlide();
    s.background = { color: B.warmIvory.slice(1) };
    if (pics[i]) s.addImage({ data: pics[i], x: 0, y: 0, w: 13.333, h: 7.5 });
    else {
      s.addText((slide.beat || '').toUpperCase(), { x: 0.6, y: 0.5, w: 12, h: 0.5, fontFace: 'Arial', bold: true, fontSize: 14, color: B.aviationBlue.slice(1) });
      s.addText(slide.notes || '', { x: 0.6, y: 1.2, w: 12, h: 5, fontFace: 'Arial', fontSize: 20, color: B.midnightNavy.slice(1), valign: 'top' });
    }
    if (slide.notes) s.addNotes(slide.notes);
  });
  return pptx;
}

export async function downloadDeckPPTX(_theme, deck) {
  await (await buildDeckPPTX(deck)).writeFile({ fileName: deckFileName(deck, 'pptx') });
}
