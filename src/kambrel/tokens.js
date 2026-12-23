// ─── KAMBREL DECKS: DESIGN TOKENS ─────────────────────────────────────────────
// The one place the decks' look lives: the Kambrel x Kip palette (2026-12-22).
// Colours are CSS variables, so a slide can switch to the dark (Deep Midnight)
// set by spreading DARK into its root style. Light is the default everywhere.
// Slides are drawn on a fixed 1920 x 1080 stage, so sizes are stage pixels.

export const STAGE = { w: 1920, h: 1080 };

// Brand palette (founder's choice). Orange is for emphasis and fills, never body text.
export const BRAND_COLOURS = {
  midnightNavy: '#142146',  // headings, text, wordmark
  flightOrange: '#FF5624',  // accents, highlights, key figures
  aviationBlue: '#103AD4',  // charts, graphics, secondary accents
  warmIvory:    '#FFF4E3',  // light slide backgrounds
  deepMidnight: '#101A34',  // dark statement slides
  burntOrange:  '#E94A06',  // orange text on ivory (passes 3:1 at headline sizes)
};

const LIGHT = {
  paper: BRAND_COLOURS.warmIvory, paper2: '#F7E7CC', white: '#FFFBF5',
  text: BRAND_COLOURS.midnightNavy, mute: '#5A6482', line: 'rgba(20,33,70,0.14)',
  accent: BRAND_COLOURS.flightOrange, accentInk: BRAND_COLOURS.burntOrange, accentSoft: 'rgba(255,86,36,0.14)', accentGlow: 'rgba(255,86,36,0.2)',
  blue: BRAND_COLOURS.aviationBlue, blueSoft: 'rgba(16,58,212,0.12)', label: BRAND_COLOURS.aviationBlue,
  alert: '#E5372A', shadow: 'rgba(20,33,70,0.16)',
};
const DARK_SET = {
  paper: BRAND_COLOURS.deepMidnight, paper2: '#18264A', white: '#1A2A52',
  text: BRAND_COLOURS.warmIvory, mute: '#AEB6CC', line: 'rgba(255,244,227,0.16)',
  accent: BRAND_COLOURS.flightOrange, accentInk: '#FF6A3D', accentSoft: 'rgba(255,86,36,0.2)', accentGlow: 'rgba(255,86,36,0.28)',
  blue: '#6F8CFF', blueSoft: 'rgba(111,140,255,0.2)', label: '#FF6A3D',
  alert: '#FF5624', shadow: 'rgba(0,0,0,0.4)',
};

const vars = (set) => Object.fromEntries(Object.keys(set).map(k => [`--k-${k}`, set[k]]));
// Spread into a slide's root style to make that slide dark.
export const DARK = vars(DARK_SET);
// Spread into an element's style to force the light set (e.g. a QR card on a dark slide).
export const LIGHT_VARS = vars(LIGHT);
// K.* are var() references, so they follow whichever set is in scope.
export const K = Object.fromEntries(Object.keys(LIGHT).map(k => [k, `var(--k-${k})`]));

if (typeof document !== 'undefined' && !document.getElementById('k-tokens')) {
  const el = document.createElement('style');
  el.id = 'k-tokens';
  el.textContent = `:root{${Object.entries(vars(LIGHT)).map(([k, v]) => `${k}:${v}`).join(';')}}`;
  document.head.appendChild(el);
}

export const FONTS = {
  display: "'Manrope', system-ui, sans-serif",  // headings (ExtraBold) and stats (Bold)
  body:    "'DM Sans', system-ui, sans-serif",   // body text
  serif:   "'DM Sans', system-ui, sans-serif",   // quiet italic lines (DM Sans italic)
  mono:    "'JetBrains Mono', ui-monospace, monospace", // small labels
  url: 'https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;1,9..40,400;1,9..40,500&family=JetBrains+Mono:wght@400;500&display=swap',
};

export const EASE = [0.16, 1, 0.3, 1];
