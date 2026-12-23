// ─── SLIDE: THE TEAM ──────────────────────────────────────────────────────────
// One founder who built the whole platform, plus the first hires the raise pays for.

import { motion } from 'framer-motion';
import { K, FONTS, EASE } from '../tokens.js';
import { SlideChrome, Eyebrow, Headline, Rise, serifAccent } from '../parts.jsx';
import { FOUNDER_INFO } from '../../data/config.js';
import { BRAND } from '../../data/brand.js';

const PROOF = [
  ['Built solo', `Every line of ${BRAND.name}: database, payments, 11 themes`],
  ['Runs a business', 'Lumina, a live skincare brand: knows the owner side'],
  ['Sells in person', 'Every paying customer so far came from a conversation'],
];
const HIRES = ['Customer success', 'Engineer', 'Marketing and brand'];

export default function Team({ index, total }) {
  const initials = FOUNDER_INFO.name.split(' ').map(w => w[0]).join('').replace('.', '');
  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />
      <div style={{ position: 'absolute', left: 96, top: 170, width: 1700 }}>
        <Eyebrow>The team</Eyebrow>
        <Headline size={92}>One founder. <span style={serifAccent(K.accent)}>A whole platform.</span></Headline>
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9, ease: EASE }}
        style={{ position: 'absolute', left: 96, top: 420, width: 1060, boxSizing: 'border-box', padding: 48, borderRadius: 28, background: K.white, border: `1px solid ${K.line}`, display: 'flex', gap: 48 }}>
        <div style={{ width: 200, height: 200, borderRadius: 200, background: K.paper2, display: 'grid', placeItems: 'center', fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 96, flex: '0 0 200px' }}>{initials}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 52, letterSpacing: '-0.03em' }}>{FOUNDER_INFO.name}</div>
          <div style={{ marginTop: 6, fontFamily: FONTS.mono, fontSize: 18, letterSpacing: '0.12em', textTransform: 'uppercase', color: K.mute }}>Founder · full-stack developer · Calgary</div>
          <div style={{ marginTop: 30, display: 'grid', gap: 18 }}>
            {PROOF.map(([a, b], i) => (
              <Rise key={a} delay={1 + i * 0.25} style={{ fontFamily: FONTS.body, fontSize: 27, lineHeight: 1.35 }}>
                <span style={{ fontWeight: 700 }}>{a}.</span> <span style={{ color: K.mute }}>{b}</span>
              </Rise>
            ))}
          </div>
        </div>
      </motion.div>

      <div style={{ position: 'absolute', left: 1230, top: 420, width: 594 }}>
        <Rise delay={1.8} style={{ fontFamily: FONTS.mono, fontSize: 18, letterSpacing: '0.14em', textTransform: 'uppercase', color: K.mute }}>First hires, with this raise</Rise>
        <div style={{ marginTop: 22, display: 'grid', gap: 18 }}>
          {HIRES.map((r, i) => (
            <motion.div key={r} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2 + i * 0.2, duration: 0.6, ease: EASE }}
              style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '22px 28px', borderRadius: 20, border: `2px dashed ${K.line}` }}>
              <span style={{ width: 56, height: 56, borderRadius: 56, border: `2px dashed ${K.mute}`, flex: '0 0 56px' }} />
              <span style={{ fontFamily: FONTS.body, fontSize: 30 }}>{r}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
