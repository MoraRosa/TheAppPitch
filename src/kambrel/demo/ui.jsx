// ─── PRODUCT DEMO: SHARED PIECES ──────────────────────────────────────────────
// A plain slide layout (label + headline on the left, a visual on the right),
// a phone frame and a browser frame. Same paper look as the investor deck.

import { motion } from 'framer-motion';
import { K, FONTS, EASE, DARK } from '../tokens.js';
import { SlideChrome, Eyebrow, Headline, Rise, serifAccent } from '../parts.jsx';

export { K, FONTS, EASE, serifAccent, Rise };

export function Split({ index, total, label, title, body, width = 760, children, top = 230, dark = false }) {
  return (
    <div style={{ ...(dark ? DARK : null), position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />
      <div style={{ position: 'absolute', left: 96, top, width }}>
        <Eyebrow>{label}</Eyebrow>
        <Headline size={88}>{title}</Headline>
        {body && <Rise delay={0.8} style={{ marginTop: 40, fontFamily: FONTS.body, fontSize: 30, lineHeight: 1.45, color: K.mute }}>{body}</Rise>}
      </div>
      {children}
    </div>
  );
}

export const em = (t) => <span style={serifAccent(K.accent)}>{t}</span>;

export function Phone({ x, y, w = 420, h = 860, children, delay = 0.3, bg = K.white }) {
  return (
    <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay }}
      style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 64, background: '#111215', padding: 14, boxShadow: '0 50px 110px rgba(17,18,21,0.22)' }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 52, background: bg, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: '50%', top: 14, width: 120, height: 32, marginLeft: -60, borderRadius: 20, background: '#111215', zIndex: 2 }} />
        {children}
      </div>
    </motion.div>
  );
}

export function Browser({ x, y, w, h, host, children, delay = 0.3 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay }}
      style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 24, overflow: 'hidden', background: K.white, boxShadow: `0 0 0 1px ${K.line}, 0 40px 100px rgba(17,18,21,0.16)` }}>
      <div style={{ height: 52, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', background: K.paper2, borderBottom: `1px solid ${K.line}` }}>
        {[0, 1, 2].map(i => <span key={i} style={{ width: 13, height: 13, borderRadius: 13, background: 'rgba(17,18,21,0.18)' }} />)}
        <div style={{ marginLeft: 18, flex: 1, height: 30, borderRadius: 8, background: K.white, display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: FONTS.mono, fontSize: 16, color: K.mute }}>{host}</div>
      </div>
      <div style={{ position: 'relative', height: h - 52 }}>{children}</div>
    </motion.div>
  );
}
