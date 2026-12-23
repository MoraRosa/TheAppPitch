// ─── THEME REGISTRY ───────────────────────────────────────────────────────────
// One brand theme in two modes (founder, 2026-12-22: the five old site themes
// are gone). To add a mode, add it here; nothing else needs to change.

import { KAMBREL_DAY, KAMBREL_NIGHT } from './kambrel/tokens.js';

export { KAMBREL_DAY, KAMBREL_NIGHT };

export const THEMES = {
  kambrel:      KAMBREL_DAY,
  kambrelNight: KAMBREL_NIGHT,
};

export const THEME_LIST = [
  { id: 'kambrel',      label: 'Day',   note: 'Warm Ivory' },
  { id: 'kambrelNight', label: 'Night', note: 'Deep Midnight' },
];

export const DEFAULT_THEME = 'kambrel';
