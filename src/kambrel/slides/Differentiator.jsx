// ─── SLIDE: THE DIFFERENTIATOR ────────────────────────────────────────────────
// Done for you, not do-it-yourself. On the left the owner answers a few plain
// questions; on the right their business appears, ready to take bookings.

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { K, FONTS, EASE } from '../tokens.js';
import { SlideChrome, Eyebrow, Headline, Rise, serifAccent, useTimeline } from '../parts.jsx';
import { play } from '../sound.js';

const ANSWERS = [
  ['Business name', 'Gloss by Nia'],
  ['What do you offer?', 'Gel-X full set · $65'],
  ['Where are you?', 'Calgary, Alberta'],
];
const TYPE_MS = 55;

function useTyping() {
  const [typed, setTyped] = useState(['', '', '']);
  const [live, setLive] = useState(0); // how much of the site has appeared (0-3)
  const steps = [];
  let t = 1200;
  ANSWERS.forEach(([, v], f) => {
    for (let c = 1; c <= v.length; c++) {
      steps.push([t, () => setTyped(p => p.map((s, j) => (j === f ? v.slice(0, c) : s)))]);
      t += TYPE_MS;
    }
    t += 350;
    steps.push([t, () => setLive(f + 1)]);
    t += 400;
  });
  steps.push([t + 200, () => play('ping', { gain: 0.2 })]);
  useTimeline(steps);
  return { typed, live };
}

export default function Differentiator({ index, total }) {
  const { typed, live } = useTyping();
  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome beat="The differentiator" index={index} total={total} />

      <div style={{ position: 'absolute', left: 96, top: 170, width: 1700 }}>
        <Eyebrow>The differentiator</Eyebrow>
        <Headline size={88}>Done for you. <span style={serifAccent(K.accent)}>Not do-it-yourself.</span></Headline>
      </div>

      {/* The form */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
        style={{ position: 'absolute', left: 96, top: 420, width: 660, background: K.white, borderRadius: 28, border: `1px solid ${K.line}`, padding: '36px 40px', boxShadow: '0 30px 70px rgba(17,18,21,0.10)' }}>
        {ANSWERS.map(([q], i) => (
          <div key={q} style={{ marginBottom: i < 2 ? 30 : 0 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 16, letterSpacing: '0.12em', textTransform: 'uppercase', color: K.mute }}>{q}</div>
            <div style={{ marginTop: 10, height: 64, borderRadius: 14, border: `1.5px solid ${typed[i] && typed[i].length < ANSWERS[i][1].length ? K.accent : K.line}`, display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: FONTS.body, fontSize: 28 }}>
              {typed[i]}
              {typed[i] && typed[i].length < ANSWERS[i][1].length && <span style={{ width: 2, height: 30, background: K.accent, marginLeft: 2 }} />}
            </div>
          </div>
        ))}
      </motion.div>
      <Rise delay={0.9} style={{ position: 'absolute', left: 96, top: 900, width: 660, fontFamily: FONTS.body, fontSize: 30, lineHeight: 1.4, color: K.mute }}>
        If you can fill out a form, <span style={{ color: K.text }}>you can run your business here.</span>
      </Rise>

      {/* The arrow between */}
      <Rise delay={1} style={{ position: 'absolute', left: 800, top: 600, fontFamily: FONTS.body, fontSize: 64, color: K.accentInk }}>→</Rise>

      {/* The business that appears */}
      <div style={{ position: 'absolute', left: 900, top: 420, width: 920, height: 560, borderRadius: 28, background: K.white, border: `1px solid ${K.line}`, overflow: 'hidden', boxShadow: '0 40px 90px rgba(17,18,21,0.12)' }}>
        <div style={{ height: 50, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', background: K.paper2 }}>
          {[0, 1, 2].map(i => <span key={i} style={{ width: 12, height: 12, borderRadius: 12, background: 'rgba(17,18,21,0.18)' }} />)}
          <div style={{ marginLeft: 16, fontFamily: FONTS.mono, fontSize: 16, color: K.mute }}>{live >= 1 ? 'glossbynia.kambrel.com' : ''}</div>
        </div>
        <AnimatePresence>
          {live >= 1 && (
            <motion.div key="hero" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
              style={{ position: 'absolute', left: 0, right: 0, top: 50, height: 230, background: 'linear-gradient(135deg, #F6DCE3, #EFE4F3)', padding: '56px 48px', boxSizing: 'border-box' }}>
              <div style={{ fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 66, color: '#3A1F2B' }}>{ANSWERS[0][1]}</div>
              {live >= 3 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: 6, fontFamily: FONTS.mono, fontSize: 17, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6B4A57' }}>Nail studio · {ANSWERS[2][1]}</motion.div>}
            </motion.div>
          )}
          {live >= 2 && (
            <motion.div key="service" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
              style={{ position: 'absolute', left: 48, top: 320, width: 520, borderRadius: 20, border: `1px solid ${K.line}`, padding: '26px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 30 }}>Gel-X full set</div>
                <div style={{ marginTop: 6, fontFamily: FONTS.body, fontSize: 22, color: K.mute }}>90 min · $65 · $20 deposit</div>
              </div>
              <div style={{ background: '#3A1F2B', color: '#fff', borderRadius: 999, padding: '14px 24px', fontFamily: FONTS.display, fontWeight: 700, fontSize: 21 }}>Book</div>
            </motion.div>
          )}
          {live >= 3 && (
            <motion.div key="live" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
              style={{ position: 'absolute', right: 48, top: 96, width: 300, borderRadius: 20, background: K.text, color: K.paper, padding: '24px 26px' }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 15, letterSpacing: '0.14em', color: '#9FE3B0' }}>● LIVE</div>
              <div style={{ marginTop: 10, fontFamily: FONTS.body, fontSize: 23, lineHeight: 1.35 }}>Taking bookings and deposits</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
