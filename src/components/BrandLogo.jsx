// ─── ANIMATED BRAND LOGO ──────────────────────────────────────────────────────
// Kip flies in, lands on the K, and the name slides out (about 6 seconds).
// The file is public/brand/<BRAND.logoStyle>-light.svg or -dark.svg, so swapping
// the logo is one setting in brand.js. A fresh address on every mount makes the
// animation replay each time the page opens.

import { useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { BRAND } from '../data/brand.js';

const BASE = import.meta.env.BASE_URL || './';

export default function BrandLogo({ width = 560 }) {
  const { theme } = useTheme();
  const mode = theme.isLight ? 'light' : 'dark';
  const [stamp] = useState(() => Date.now());
  // The drawing sits in the middle band of a 1080-wide canvas; crop to that band.
  const H = Math.round(width * 430 / 1080);
  return (
    <div style={{ width, maxWidth: '100%', height: H, overflow: 'hidden', position: 'relative' }}>
      <img key={mode} src={`${BASE}brand/${BRAND.logoStyle}-${mode}.svg?t=${stamp}`} alt={`${BRAND.name} logo`}
        style={{ position: 'absolute', left: 0, top: -Math.round(width * 270 / 1080), width }} />
    </div>
  );
}
