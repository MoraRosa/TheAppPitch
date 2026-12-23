// ─── SLIDE: MARKET OPPORTUNITY ────────────────────────────────────────────────
// Every Canadian business as a field of dots (one dot = 10,000 businesses).
// The ones nobody builds for light up: sole operators and micro employers.

import { useState } from 'react';
import { motion } from 'framer-motion';
import { K, FONTS, EASE } from '../tokens.js';
import { SlideChrome, Eyebrow, Headline, Rise, Source, serifAccent, useTimeline } from '../parts.jsx';
import { play } from '../sound.js';

// One dot = 10,000 businesses (ISED 2025 + StatCan Dec 2024, rounded).
const GROUPS = [
  { key: 'solo',  n: 348, label: 'Sole operators', sub: '3.48M with revenue over $30K', ours: true },
  { key: 'micro', n: 65,  label: '1-4 employees',  sub: '650K, 59% of employers', ours: true },
  { key: 'small', n: 43,  label: '5-99 employees', sub: '430K', ours: false },
  { key: 'big',   n: 2,   label: '100+',           sub: '20K', ours: false },
];
const COLS = 30, GAP = 27, DOT = 15;
const RANGE = ['Nail techs', 'Dog walkers', 'Babysitters', 'Senior care', 'Massage therapists', 'Painters', 'Bakers', 'Landscapers', 'Counsellors', 'Makers'];

export default function Market({ index, total }) {
  const [lit, setLit] = useState(false);
  const [chips, setChips] = useState(0);
  useTimeline([
    [2400, () => { setLit(true); play('resolve', { gain: 0.22, rate: 1.1 }); }],
    ...RANGE.map((_, i) => [3600 + i * 380, () => { setChips(i + 1); play('tick', { gain: 0.12, rate: 1.1 + i * 0.03 }); }]),
  ]);

  const dots = [];
  GROUPS.forEach(g => { for (let i = 0; i < g.n; i++) dots.push(g); });

  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />

      <div style={{ position: 'absolute', left: 96, top: 170, width: 760 }}>
        <Eyebrow>Market opportunity</Eyebrow>
        <Headline size={88}>The backbone <span style={serifAccent(K.accent)}>nobody builds for.</span></Headline>
        <Rise delay={0.8} style={{ marginTop: 40, fontFamily: FONTS.body, fontSize: 30, lineHeight: 1.4, color: K.mute, maxWidth: 700 }}>
          Small businesses employ <span style={{ color: K.text }}>46.6%</span> of Canada's private-sector workers. Most of them are one person, or a handful.
        </Rise>
        <div style={{ marginTop: 44, display: 'flex', flexWrap: 'wrap', gap: 12, maxWidth: 720 }}>
          {RANGE.slice(0, chips).map(r => (
            <motion.span key={r} initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.45, ease: EASE }}
              style={{ fontFamily: FONTS.body, fontSize: 24, padding: '10px 20px', borderRadius: 999, background: K.white, border: `1px solid ${K.line}` }}>
              {r}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Dot field */}
      <div style={{ position: 'absolute', left: 1000, top: 190, width: COLS * GAP }}>
        <div style={{ position: 'relative', height: Math.ceil(dots.length / COLS) * GAP }}>
          {dots.map((g, i) => (
            <motion.span key={i}
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1, backgroundColor: lit ? (g.ours ? K.accent : 'rgba(17,18,21,0.16)') : 'rgba(17,18,21,0.55)' }}
              transition={{ opacity: { delay: 0.5 + i * 0.0035, duration: 0.3 }, scale: { delay: 0.5 + i * 0.0035, duration: 0.3 }, backgroundColor: { delay: lit ? (i % COLS) * 0.012 : 0, duration: 0.6 } }}
              style={{ position: 'absolute', left: (i % COLS) * GAP, top: Math.floor(i / COLS) * GAP, width: DOT, height: DOT, borderRadius: DOT }} />
          ))}
        </div>
        <div style={{ marginTop: 34, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '22px 40px' }}>
          {GROUPS.map((g, i) => (
            <Rise key={g.key} delay={2.6 + i * 0.12} style={{ display: 'flex', gap: 14, alignItems: 'baseline' }}>
              <span style={{ width: 14, height: 14, borderRadius: 14, background: g.ours ? K.accent : 'rgba(17,18,21,0.25)', flex: '0 0 14px', transform: 'translateY(-2px)' }} />
              <span>
                <span style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 24 }}>{g.label}</span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: K.mute, marginLeft: 12 }}>{g.sub}</span>
              </span>
            </Rise>
          ))}
        </div>
        <Rise delay={3} style={{ marginTop: 20, fontFamily: FONTS.mono, fontSize: 15, letterSpacing: '0.1em', textTransform: 'uppercase', color: K.mute }}>
          One dot = 10,000 Canadian businesses
        </Rise>
      </div>

      <Source delay={3.2}>
        Sources: ISED, Key Small Business Statistics 2025 (employer counts Dec 2024; employment 2024). Statistics Canada, Canadian business counts, Dec 2024 (non-employers with revenue over $30K).
      </Source>
    </div>
  );
}
