// ─── SLIDE: THE PROBLEM ───────────────────────────────────────────────────────
// Legacy software hands the owner a kit, not a business. The to-do list it
// takes just to open for business keeps growing, and nothing is ticked off.

import { useState } from 'react';
import { motion } from 'framer-motion';
import { K, FONTS, EASE } from '../tokens.js';
import { SlideChrome, Eyebrow, Headline, Rise, serifAccent, useTimeline } from '../parts.jsx';
import { play } from '../sound.js';

const STEPS = [
  'Pick a template',
  'Drag and drop every section',
  'Buy a domain, fight with the DNS',
  'Install a booking app',
  'Connect payments',
  'Work out shipping rates',
  'Add an email app',
  'Copy orders into a spreadsheet',
  'Make the apps talk to each other',
  'Fix the plugin that broke overnight',
  'Pay six subscriptions',
];

export default function Problem({ index, total }) {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useTimeline([
    ...STEPS.map((_, i) => [900 + i * 520, () => { setN(i + 1); play('tick', { gain: 0.16, rate: 0.9 + i * 0.02 }); }]),
    [900 + STEPS.length * 520 + 600, () => setDone(true)],
  ]);

  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome beat="The problem" index={index} total={total} />

      <div style={{ position: 'absolute', left: 96, top: 230, width: 860 }}>
        <Eyebrow>The problem</Eyebrow>
        <Headline size={96}>
          Micro businesses are being <span style={serifAccent(K.accent)}>brutalized</span> by legacy software.
        </Headline>
        <Rise delay={0.8} style={{ marginTop: 44, fontFamily: FONTS.body, fontSize: 32, lineHeight: 1.4, color: K.mute, maxWidth: 760 }}>
          The tools were built for companies with a tech team. <span style={{ color: K.text }}>In a micro business, the owner is the tech team.</span>
        </Rise>
      </div>

      {/* The never-ending setup list */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
        style={{ position: 'absolute', right: 120, top: 170, width: 660, height: 760, background: K.white, borderRadius: 28, border: `1px solid ${K.line}`, boxShadow: '0 40px 90px rgba(17,18,21,0.12)', overflow: 'hidden' }}>
        <div style={{ padding: '30px 36px 18px', borderBottom: `1px solid ${K.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 30 }}>Before your first sale</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: K.mute }}>0 of {n} done</div>
        </div>
        <div style={{ position: 'relative', height: 640, overflow: 'hidden' }}>
          <motion.div animate={{ y: -Math.max(0, n - 8) * 70 }} transition={{ duration: 0.5, ease: EASE }} style={{ padding: '10px 36px' }}>
            {STEPS.slice(0, n).map((s, i) => (
              <motion.div key={s} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: EASE }}
                style={{ height: 70, display: 'flex', alignItems: 'center', gap: 20, borderBottom: `1px solid ${K.line}` }}>
                <span style={{ width: 28, height: 28, borderRadius: 8, border: `2px solid ${K.text}`, opacity: 0.55, flex: '0 0 28px' }} />
                <span style={{ fontFamily: FONTS.body, fontSize: 27 }}>{s}</span>
              </motion.div>
            ))}
          </motion.div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 60, background: `linear-gradient(${K.white}, rgba(251,250,246,0))` }} />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: done ? 1 : 0 }} transition={{ duration: 0.8 }}
        style={{ position: 'absolute', right: 120, top: 952, width: 660, textAlign: 'right', fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 40, color: K.text }}>
        And it still doesn't work out of the box.
      </motion.div>
    </div>
  );
}
