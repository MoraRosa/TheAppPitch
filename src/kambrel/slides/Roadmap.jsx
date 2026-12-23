// ─── SLIDE: ROADMAP ───────────────────────────────────────────────────────────
// Three lanes on one rail: what is live today, what is next, what comes later.

import { motion } from 'framer-motion';
import { K, FONTS, EASE } from '../tokens.js';
import { SlideChrome, Eyebrow, Headline, serifAccent, useTimeline } from '../parts.jsx';
import { play } from '../sound.js';
import { BRAND } from '../../data/brand.js';

const LANES = [
  { when: 'Now', tag: `Live on ${BRAND.name}`, live: true, items: ['Website and shop', 'Bookings and deposits', 'Payments', 'Shipping labels', 'Custom domains', 'Beacon digital card', '11 website themes'] },
  { when: 'Next', tag: '2027', items: ['Connect: book and buy from DMs, WhatsApp, Instagram', 'Market Report: every market near you, honestly reviewed', 'Social content calendar', 'Compass: run the team'] },
  { when: 'Later', tag: 'Agentic', items: ['An agent for every business', 'Amazon and Walmart for online sellers', 'Mobile app and point of sale'] },
];

export default function Roadmap({ index, total }) {
  useTimeline(LANES.map((_, i) => [900 + i * 900, () => play('tick', { gain: 0.22, rate: 1 + i * 0.08 })]));
  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />
      <div style={{ position: 'absolute', left: 96, top: 170, width: 1700 }}>
        <Eyebrow>Roadmap</Eyebrow>
        <Headline size={92}>Live today. <span style={serifAccent(K.accent)}>Agentic next.</span></Headline>
      </div>

      {/* The rail */}
      <div style={{ position: 'absolute', left: 96, right: 96, top: 440, height: 4 }}>
        <div style={{ position: 'absolute', inset: 0, background: K.line }} />
        <motion.div initial={{ width: 0 }} animate={{ width: '33.3%' }} transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
          style={{ position: 'absolute', left: 0, top: 0, bottom: 0, background: K.accent }} />
      </div>

      <div style={{ position: 'absolute', left: 96, right: 96, top: 420, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 56 }}>
        {LANES.map((l, i) => (
          <div key={l.when}>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9 + i * 0.9, duration: 0.4, ease: EASE }}
              style={{ width: 44, height: 44, borderRadius: 44, background: l.live ? K.accent : K.paper, border: `4px solid ${l.live ? K.accent : K.text}`, boxSizing: 'border-box' }} />
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.9, duration: 0.7, ease: EASE }}>
              <div style={{ marginTop: 26, display: 'flex', alignItems: 'baseline', gap: 18 }}>
                <span style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 56, letterSpacing: '-0.03em' }}>{l.when}</span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 17, letterSpacing: '0.14em', textTransform: 'uppercase', color: l.live ? K.accent : K.mute }}>{l.tag}</span>
              </div>
              <div style={{ marginTop: 22, display: 'grid', gap: 0 }}>
                {l.items.map((it, j) => (
                  <motion.div key={it} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 + i * 0.9 + j * 0.08, duration: 0.5 }}
                    style={{ fontFamily: FONTS.body, fontSize: 27, lineHeight: 1.3, padding: '12px 0', borderBottom: `1px solid ${K.line}`, color: l.live ? K.text : K.text, opacity: l.live ? 1 : 0.8 }}>
                    {it}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
