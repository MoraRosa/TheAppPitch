// ─── SLIDE: COMPETITION ───────────────────────────────────────────────────────
// A map, not a feature table: how much of the business each product covers,
// and who does the work. Positions are our reading of each company's public site.

import { motion } from 'framer-motion';
import { K, FONTS, EASE } from '../tokens.js';
import { SlideChrome, Eyebrow, Headline, Rise, Source, serifAccent, useTimeline } from '../parts.jsx';
import { play } from '../sound.js';
import { BRAND } from '../../data/brand.js';

// x: 0 = one job, 1 = whole business. y: 0 = do it yourself, 1 = done for you.
const PLAYERS = [
  { name: 'Shopify', x: 0.62, y: 0.16, legacy: true },
  { name: 'Wix', x: 0.52, y: 0.28, legacy: true },
  { name: 'Squarespace', x: 0.42, y: 0.2, legacy: true },
  { name: 'Zoho', x: 0.84, y: 0.1, legacy: true },
  { name: 'ManyChat', x: 0.2, y: 0.3 },
  { name: 'Linktree', x: 0.08, y: 0.62 },
  { name: 'Everstall', x: 0.2, y: 0.74 },
  { name: 'Rella', x: 0.36, y: 0.48 },
  { name: 'Khaime', x: 0.5, y: 0.56 },
  { name: 'Durable', x: 0.62, y: 0.72 },
];
const MW = 1040, MH = 640;

export default function Competition({ index, total }) {
  useTimeline([[2400, () => play('ping', { gain: 0.24 })]]);
  const X = (x) => x * MW, Y = (y) => MH - y * MH;
  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />
      <div style={{ position: 'absolute', left: 96, top: 170, width: 600 }}>
        <Eyebrow>Competition</Eyebrow>
        <Headline size={84}>Legacy tools hand you <span style={serifAccent(K.accent)}>a kit.</span></Headline>
        <Rise delay={0.8} style={{ marginTop: 40, fontFamily: FONTS.body, fontSize: 30, lineHeight: 1.4, color: K.mute }}>
          The big names cover a lot, but the owner does the work. The easy ones do one job. <span style={{ color: K.text }}>{BRAND.name} does the whole business, set up for you.</span>
        </Rise>
      </div>

      <div style={{ position: 'absolute', left: 780, top: 200, width: MW, height: MH }}>
        {/* axes */}
        <div style={{ position: 'absolute', left: 0, top: MH / 2, width: MW, height: 1, background: K.line }} />
        <div style={{ position: 'absolute', left: MW / 2, top: 0, width: 1, height: MH, background: K.line }} />
        <div style={{ position: 'absolute', inset: 0, border: `1px solid ${K.line}`, borderRadius: 20 }} />
        {[['One job', 16, MH + 18, 'left'], ['Whole business', MW - 16, MH + 18, 'right']].map(([t, x, y, a]) => (
          <div key={t} style={{ position: 'absolute', top: y, [a]: a === 'left' ? x : MW - x, fontFamily: FONTS.mono, fontSize: 16, letterSpacing: '0.12em', textTransform: 'uppercase', color: K.mute }}>{t}</div>
        ))}
        <div style={{ position: 'absolute', left: -44, top: 0, height: MH, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: FONTS.mono, fontSize: 16, letterSpacing: '0.12em', textTransform: 'uppercase', color: K.mute }}>
          <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Done for you</span>
          <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Do it yourself</span>
        </div>

        {PLAYERS.map((p, i) => (
          <motion.div key={p.name} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + i * 0.1, duration: 0.5, ease: EASE }}
            style={{ position: 'absolute', left: X(p.x), top: Y(p.y), transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 14, height: 14, borderRadius: 14, background: p.legacy ? K.text : K.white, border: `2px solid ${K.text}`, opacity: 0.7 }} />
            <span style={{ fontFamily: FONTS.body, fontSize: 24, color: K.text, opacity: 0.8, whiteSpace: 'nowrap' }}>{p.name}</span>
          </motion.div>
        ))}

        {/* Kambrel */}
        <motion.div initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.4, duration: 0.7, ease: EASE }}
          style={{ position: 'absolute', left: X(0.88), top: Y(0.88), transform: 'translate(-50%,-50%)' }}>
          <motion.span animate={{ scale: [1, 2.6], opacity: [0.45, 0] }} transition={{ delay: 2.6, duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            style={{ position: 'absolute', left: -6, top: -6, width: 40, height: 40, borderRadius: 40, background: K.accent }} />
          <span style={{ position: 'relative', display: 'block', width: 28, height: 28, borderRadius: 28, background: K.accent }} />
          <span style={{ position: 'absolute', right: 44, top: -10, fontFamily: FONTS.display, fontWeight: 700, fontSize: 40, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>{BRAND.name}</span>
        </motion.div>
        <Rise delay={1.2} style={{ position: 'absolute', left: 24, top: 20, fontFamily: FONTS.mono, fontSize: 15, letterSpacing: '0.1em', textTransform: 'uppercase', color: K.mute, display: 'flex', gap: 22 }}>
          <span>● Legacy</span><span>○ Newer, narrower</span>
        </Rise>
      </div>

      <Source delay={2.8}>Positions are our reading of each company's public website and pricing page, December 2026.</Source>
    </div>
  );
}
