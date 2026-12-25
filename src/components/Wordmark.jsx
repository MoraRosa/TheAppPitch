// ─── WORDMARK ─────────────────────────────────────────────────────────────────
// The Kambrel logo: the drawn K with its orange wing, then the drawn letters.
// Same shapes as the app's shared logo (see ./logo/glyphs.js). The letters take
// the theme's text colour; the wing is always orange. If the brand name can't be
// drawn with these letters, the name is shown as text instead.

import { useTheme } from '../context/ThemeContext.jsx';
import { BRAND } from '../data/brand.js';
import { INITIAL, WING_COLOR } from './logo/glyphs.js';
import { layoutWordmark } from './logo/layoutWordmark.js';

// `size` keeps its old meaning (the text size it replaces); the drawn logo is a
// little taller than the letters so it reads at the same weight.
export default function Wordmark({ size = 24 }) {
  const { theme } = useTheme();
  const t = theme.colors;
  const layout = layoutWordmark(BRAND.name);

  if (!layout) {
    return (
      <span style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: size, letterSpacing: '-0.03em', color: t.text, lineHeight: 1 }}>
        {BRAND.name}
      </span>
    );
  }

  return (
    <svg
      role="img"
      aria-label={BRAND.name}
      viewBox={layout.viewBox}
      fill="currentColor"
      fillRule="evenodd"
      focusable="false"
      style={{ height: Math.round(size * 1.15), width: 'auto', color: t.text, display: 'block' }}
    >
      <path d={INITIAL.body} />
      <path d={INITIAL.wing} fill={WING_COLOR} />
      {layout.letters.map(({ x, path }) => (
        <path key={x} d={path} transform={`translate(${x} 0)`} />
      ))}
    </svg>
  );
}
