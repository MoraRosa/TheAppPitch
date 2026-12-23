// ─── SLIDE: THE SOLUTION ──────────────────────────────────────────────────────
// The name lands here. The scattered apps from the opening fly in and settle
// into one calm panel: everything the business runs on, working from day one.

import { motion } from 'framer-motion';
import { K, FONTS, EASE } from '../tokens.js';
import { SlideChrome, Eyebrow, Headline, Rise, serifAccent, useTimeline } from '../parts.jsx';
import { play } from '../sound.js';
import { BRAND } from '../../data/brand.js';

const MODULES = [
  ['Website', 'Your own site and address, live in minutes'],
  ['Bookings', 'Appointments, deposits and reminders'],
  ['Payments', 'Paid straight to your bank'],
  ['Shipping', 'Rates and labels, built in'],
  ['Customers', 'Everyone who bought or booked'],
  ['Beacon card', 'A free digital business card'],
];
// Where each tile starts (scattered, like the opening) before it settles.
const FROM = [[-700, -380], [520, -420], [760, 120], [-820, 260], [300, 460], [-260, -520]];

export default function Solution({ index, total }) {
  useTimeline([[2300, () => play('resolve', { gain: 0.18 })]]);
  const PW = 1040, TW = 300;
  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome beat="The solution" index={index} total={total} />

      <div style={{ position: 'absolute', left: 96, top: 230, width: 620 }}>
        <Eyebrow>The solution</Eyebrow>
        <Headline size={120} style={{ letterSpacing: '-0.05em' }}>{BRAND.name}.</Headline>
        <Rise delay={0.6} style={{ marginTop: 26, fontFamily: FONTS.display, fontWeight: 700, fontSize: 58, lineHeight: 1.05, letterSpacing: '-0.03em' }}>
          One place. <span style={serifAccent(K.accent)}>Working from day one.</span>
        </Rise>
        <Rise delay={1.2} style={{ marginTop: 40, fontFamily: FONTS.body, fontSize: 30, lineHeight: 1.4, color: K.mute }}>
          No plugins, no integrations, no tech team. Every part shares one system, so nothing needs syncing.
        </Rise>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.6 }}
        style={{ position: 'absolute', left: 780, top: 230, width: PW, height: 640, borderRadius: 36, background: K.white, border: `1px solid ${K.line}`, boxShadow: '0 50px 120px rgba(17,18,21,0.12)' }}>
        <div style={{ position: 'absolute', left: 40, top: 30, fontFamily: FONTS.mono, fontSize: 18, letterSpacing: '0.16em', textTransform: 'uppercase', color: K.mute }}>{BRAND.name} · one login</div>
      </motion.div>

      {MODULES.map(([name, line], i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const x = 780 + 40 + col * (TW + 30), y = 230 + 90 + row * 255;
        return (
          <motion.div key={name}
            initial={{ x: FROM[i][0], y: FROM[i][1], rotate: (i % 2 ? 6 : -6), opacity: 0 }}
            animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.5 + i * 0.12 }}
            style={{ position: 'absolute', left: x, top: y, width: TW, height: 220, borderRadius: 24, background: K.paper, border: `1px solid ${K.line}`, padding: 28, boxSizing: 'border-box' }}>
            <div style={{ width: 46, height: 46, borderRadius: 14, background: K.accentSoft, display: 'grid', placeItems: 'center', fontFamily: FONTS.mono, fontSize: 18, color: K.accentInk }}>{String(i + 1).padStart(2, '0')}</div>
            <div style={{ marginTop: 26, fontFamily: FONTS.display, fontWeight: 700, fontSize: 32, letterSpacing: '-0.02em' }}>{name}</div>
            <div style={{ marginTop: 8, fontFamily: FONTS.body, fontSize: 21, lineHeight: 1.35, color: K.mute }}>{line}</div>
          </motion.div>
        );
      })}
    </div>
  );
}
