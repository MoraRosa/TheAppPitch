// ─── DECK REGISTRY ─────────────────────────────────────────────────────────────
// Add new decks here. Nothing else in the app needs to change.
// Each deck draws its own slides on a 1920 x 1080 stage (src/kambrel/) and uses
// the Kambrel presenter. The old Peak-era decks were removed on 2026-12-22.

import { KAMBREL_SLIDES } from '../../kambrel/deck.js';
import { KAMBREL_DEMO_SLIDES } from '../../kambrel/demo/deck.js';

export const DECKS = {
  investor: {
    id: 'investor',
    name: 'Investor Pitch',
    tagline: 'The question, the business, the traction and the vision.',
    audience: 'Investors and grant reviewers',
    slides: KAMBREL_SLIDES,
    stills: 'decks/investor',   // public/decks/investor/NN.jpg, used for downloads
    custom: true,
  },
  demo: {
    id: 'demo',
    name: 'Product Demo',
    tagline: 'For owners: what you get, one idea per slide.',
    audience: 'Micro business owners',
    slides: KAMBREL_DEMO_SLIDES,
    stills: 'decks/demo',
    custom: true,
  },
};

// Old addresses still open the right deck (links already shared).
export const DECK_ALIASES = { kambrel: 'investor', kambrelDemo: 'demo' };

export const DECK_LIST = [DECKS.investor, DECKS.demo];

export const DEFAULT_DECK = 'investor';
