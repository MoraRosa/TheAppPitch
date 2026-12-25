// ─── SLIDE: BUSINESS MODEL ────────────────────────────────────────────────────
// Free gets people in the door; paying plans are where the problem gets solved.
// Prices and fees come from facts.js.

import { motion } from 'framer-motion';
import { K, FONTS, EASE } from '../tokens.js';
import { SlideChrome, Eyebrow, Headline, Rise, serifAccent, useTimeline } from '../parts.jsx';
import { play } from '../sound.js';
import { PLANS, FREE_PLAN, SALE_FEE, TRACTION_FACTS, TRIAL } from '../../data/facts.js';

const WHAT = {
  free:    ['Beacon digital card', 'Simple landing page', `${SALE_FEE.free}% per sale`],
  starter: ['Full website + shop', 'Bookings and deposits', `${SALE_FEE.paid}% per sale`],
  grow:    ['Everything in Starter', 'More room to grow', `${SALE_FEE.paid}% per sale`],
  pro:     ['Everything in Grow', 'Most capacity', `${SALE_FEE.paid}% per sale`],
};

export default function BusinessModel({ index, total }) {
  const cols = [{ id: 'free', name: FREE_PLAN.name, display: '$0' }, ...PLANS];
  useTimeline(cols.map((_, i) => [700 + i * 260, () => play('tick', { gain: 0.16, rate: 0.95 + i * 0.05 })]));
  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />

      <div style={{ position: 'absolute', left: 96, top: 170, width: 1700 }}>
        <Eyebrow>Business model</Eyebrow>
        <Headline size={92}>Free to start. <span style={serifAccent(K.accent)}>Paid to have it solved.</span></Headline>
      </div>

      <div style={{ position: 'absolute', left: 96, right: 96, top: 420, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
        {cols.map((c, i) => {
          const hot = c.id === 'starter';
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: hot ? -18 : 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.6 + i * 0.26 }}
              style={{ position: 'relative', height: 400, padding: '36px 38px', borderRadius: 26, background: hot ? K.text : K.white, color: hot ? K.paper : K.text,
                border: `1px solid ${hot ? K.text : K.line}`, boxShadow: hot ? '0 40px 80px rgba(17,18,21,0.22)' : 'none' }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 18, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.7 }}>{c.name}</div>
              <div style={{ marginTop: 18, fontFamily: FONTS.display, fontWeight: 800, fontSize: 84, letterSpacing: '-0.045em', lineHeight: 1 }}>
                {c.display}<span style={{ fontSize: 24, fontWeight: 400, opacity: 0.6, letterSpacing: 0 }}> /mo</span>
              </div>
              <div style={{ marginTop: 34, display: 'grid', gap: 14 }}>
                {WHAT[c.id].map(w => <div key={w} style={{ fontFamily: FONTS.body, fontSize: 25, opacity: 0.85 }}>{w}</div>)}
              </div>
              {hot && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.2, duration: 0.5 }}
                  style={{ position: 'absolute', left: 38, bottom: 32, fontFamily: FONTS.mono, fontSize: 16, letterSpacing: '0.1em', textTransform: 'uppercase', color: K.paper, background: K.accent, padding: '8px 14px', borderRadius: 999 }}>
                  All {TRACTION_FACTS.paidUsers} paying customers today
                </motion.div>
              )}
              {TRIAL.plans.some(p => p.toLowerCase() === c.id) && (
                <div style={{ position: 'absolute', left: 38, bottom: 34, fontFamily: FONTS.mono, fontSize: 16, letterSpacing: '0.1em', textTransform: 'uppercase', color: K.mute }}>
                  {TRIAL.days}-day free trial
                </div>
              )}
              {c.id === 'free' && (
                <div style={{ position: 'absolute', left: 38, bottom: 34, fontFamily: FONTS.mono, fontSize: 16, letterSpacing: '0.1em', textTransform: 'uppercase', color: K.mute }}>
                  The way in
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <Rise delay={2.6} style={{ position: 'absolute', left: 96, right: 96, bottom: 90, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 46 }}>People pay more to have the problem solved, not to be handed tools.</div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 17, letterSpacing: '0.1em', textTransform: 'uppercase', color: K.mute }}>Monthly, CAD</div>
      </Rise>
    </div>
  );
}
