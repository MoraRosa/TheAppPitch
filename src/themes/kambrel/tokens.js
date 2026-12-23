// ─── SITE THEME: KAMBREL ──────────────────────────────────────────────────────
// The Kambrel x Kip palette (founder, 2026-12-22), the same colours as the decks
// (src/kambrel/tokens.js). Two modes of one theme: Day (Warm Ivory) and
// Night (Deep Midnight).
//
// Colour roles, so orange is never used for small text on ivory:
//   accent      small accent text, links, active nav (blue by day, orange by night)
//   accentFill  brand orange for buttons, bars, rules and big figures
//   onAccent    text on an orange fill (navy, 5.3:1)
//   accentInk   orange for large text (burnt orange by day for contrast)
//   chart       Aviation Blue, for charts and secondary graphics

import { BRAND_COLOURS as B } from '../../kambrel/tokens.js';

const FONTS = {
  display: "'Manrope', system-ui, sans-serif",
  body:    "'DM Sans', system-ui, sans-serif",
  mono:    "'JetBrains Mono', ui-monospace, monospace",
  googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500&display=swap',
};

const TYPE = {
  displaySize:   'clamp(36px, 5.2vw, 76px)',
  displayWeight: 800,
  displayStyle:  'normal',
  headSize:      'clamp(22px, 2.8vw, 38px)',
  headWeight:    800,
  headStyle:     'normal',
  subheadSize:   '17px',
  subheadWeight: 500,
  bodySize:      '16px',
  bodyWeight:    400,
  captionSize:   '12px',
  monoSize:      '12px',
  monoTracking:  '0.14em',
  statWeight:    700,
};

const SPACE = {
  navHeight:   '68px',
  pagePadding: 'clamp(20px, 5vw, 88px)',
  sectionGap:  '96px',
  radius:      '12px',
  radiusLg:    '20px',
};

const MOTION = {
  enter: '0.4s',
  slide: '0.45s cubic-bezier(0.22, 1, 0.36, 1)',
  fade:  '0.3s ease',
  autoSlide: 6000,
};

export const KAMBREL_DAY = {
  id: 'kambrel',
  name: 'Day',
  isLight: true,
  colors: {
    bg:           B.warmIvory,
    bgAlt:        '#F7E7CC',
    bgDeep:       B.deepMidnight,
    surface:      '#FFFBF5',
    border:       'rgba(20,33,70,0.14)',
    borderStrong: B.midnightNavy,
    text:         B.midnightNavy,
    textMuted:    '#4A5576',
    textFaint:    '#6B7591',
    accent:       B.aviationBlue,
    accentDark:   '#0B2BA3',
    accentLight:  '#6F8CFF',
    accentFill:   B.flightOrange,
    onAccent:     B.midnightNavy,
    accentInk:    B.burntOrange,
    accentSoft:   'rgba(255,86,36,0.14)',
    chart:        B.aviationBlue,
    chartSoft:    'rgba(16,58,212,0.12)',
    negative:     '#C42B1F',
    positive:     '#16794A',
    shadow:       'rgba(20,33,70,0.12)',
  },
  fonts: FONTS, type: TYPE, space: SPACE, motion: MOTION,
  slide: { bg: B.warmIvory, accentBar: 'none', eyebrowColor: B.aviationBlue, tagColor: '#6B7591', overlayBg: 'rgba(255,244,227,0.97)', borderLeft: `4px solid ${B.flightOrange}` },
};

export const KAMBREL_NIGHT = {
  id: 'kambrelNight',
  name: 'Night',
  isLight: false,
  colors: {
    bg:           B.deepMidnight,
    bgAlt:        '#18264A',
    bgDeep:       '#0A1226',
    surface:      '#1A2A52',
    border:       'rgba(255,244,227,0.14)',
    borderStrong: B.warmIvory,
    text:         B.warmIvory,
    textMuted:    '#C3C9DA',
    textFaint:    '#98A1BA',
    accent:       '#FF7A4F',
    accentDark:   B.flightOrange,
    accentLight:  '#FFA382',
    accentFill:   B.flightOrange,
    onAccent:     B.midnightNavy,
    accentInk:    '#FF6A3D',
    accentSoft:   'rgba(255,86,36,0.2)',
    chart:        '#6F8CFF',
    chartSoft:    'rgba(111,140,255,0.2)',
    negative:     '#FF7A6B',
    positive:     '#5FD49A',
    shadow:       'rgba(0,0,0,0.4)',
  },
  fonts: FONTS, type: TYPE, space: SPACE, motion: MOTION,
  slide: { bg: B.deepMidnight, accentBar: 'none', eyebrowColor: '#FF7A4F', tagColor: '#98A1BA', overlayBg: 'rgba(16,26,52,0.97)', borderLeft: `4px solid ${B.flightOrange}` },
};
