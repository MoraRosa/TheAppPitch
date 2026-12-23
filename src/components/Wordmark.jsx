// ─── WORDMARK ─────────────────────────────────────────────────────────────────
// The site's small name mark: the brand name in Manrope ExtraBold with an orange
// full stop. The name comes from brand.js. When the final logo is chosen, a
// static version of it can replace this component in one place.

import { useTheme } from '../context/ThemeContext.jsx';
import { BRAND } from '../data/brand.js';

export default function Wordmark({ size = 24 }) {
  const { theme } = useTheme();
  const t = theme.colors;
  return (
    <span style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: size, letterSpacing: '-0.03em', color: t.text, lineHeight: 1 }}>
      {BRAND.name}<span style={{ color: t.accentFill }}>.</span>
    </span>
  );
}
