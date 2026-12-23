// ─── SHARED SLIDE PARTS ───────────────────────────────────────────────────────
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { K, FONTS, EASE } from './tokens.js';
import { BRAND } from '../data/brand.js';

// Small running header on every slide: brand on the left, beat label on the right.
export function SlideChrome({ beat, index, total }) {
  const c = K.mute;
  return (
    <>
      <div style={{ position: 'absolute', left: 96, top: 64, fontFamily: FONTS.mono, fontSize: 20, letterSpacing: '0.18em', textTransform: 'uppercase', color: c }}>
        {BRAND.name}
      </div>
      <div style={{ position: 'absolute', right: 96, top: 64, fontFamily: FONTS.mono, fontSize: 20, letterSpacing: '0.18em', textTransform: 'uppercase', color: c, display: 'flex', gap: 24 }}>
                {index != null && <span style={{ opacity: 0.6 }}>{String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>}
      </div>
    </>
  );
}

// Text that rises in, word by word.
export function Rise({ children, delay = 0, as = 'div', style }) {
  const M = motion[as];
  return (
    <M initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay }} style={style}>
      {children}
    </M>
  );
}

// The highlighted words in a headline: Manrope ExtraBold in brand orange (burnt orange on ivory for contrast).
export const serifAccent = (color) => ({ fontFamily: FONTS.display, fontWeight: 800, color: color === K.accent ? K.accentInk : color });

// The short label above a headline ("The problem"), the deck's signposts.
export function Eyebrow({ children, delay = 0, style }) {
  return (
    <Rise delay={delay} style={{ fontFamily: FONTS.mono, fontSize: 22, letterSpacing: '0.18em', textTransform: 'uppercase', color: K.label, marginBottom: 28, ...style }}>
      {children}
    </Rise>
  );
}

// Big slide headline.
export function Headline({ children, size = 92, delay = 0.1, style }) {
  return (
    <Rise delay={delay} as="h2" style={{ margin: 0, fontFamily: FONTS.display, fontWeight: 800, fontSize: size, lineHeight: 1.0, letterSpacing: '-0.035em', color: K.text, ...style }}>
      {children}
    </Rise>
  );
}

// Small print for sources, bottom-left.
export function Source({ children, delay = 1.5 }) {
  return (
    <Rise delay={delay} style={{ position: 'absolute', left: 96, bottom: 56, right: 96, fontFamily: FONTS.mono, fontSize: 15, lineHeight: 1.5, letterSpacing: '0.04em', color: K.mute }}>
      {children}
    </Rise>
  );
}

// Run a few timed effects once (e.g. sounds), cleaned up if the slide leaves early.
export function useTimeline(steps) {
  useEffect(() => {
    const ids = steps.map(([ms, fn]) => setTimeout(fn, ms));
    return () => ids.forEach(clearTimeout);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
