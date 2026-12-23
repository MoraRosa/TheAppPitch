// ─── SLIDE: THE CLOSE ─────────────────────────────────────────────────────────
// Answer the opening question, then the name, the address and a QR code.

import { useState } from 'react';
import { motion } from 'framer-motion';
import QRCode from 'react-qr-code';
import { K, FONTS, EASE, DARK, LIGHT_VARS } from '../tokens.js';
import { SlideChrome, Eyebrow, serifAccent, useTimeline } from '../parts.jsx';
import { play } from '../sound.js';
import { BRAND } from '../../data/brand.js';

const BASE = import.meta.env.BASE_URL || './';
// The animated Kip logo (Kip flies in and lands on the K, the name slides out; 6 s).
// A fresh URL per mount so the animation replays every time the slide opens.
function KipLogo() {
  const [src] = useState(() => `${BASE}brand/${BRAND.logoStyle}-dark.svg?t=${Date.now()}`);
  const W = 760, H = Math.round(W * 430 / 1080);
  return (
    <div style={{ marginTop: 50, marginLeft: -W * 0.1, width: W, height: H, overflow: 'hidden', position: 'relative' }}>
      <img src={src} alt={`${BRAND.name} logo with Kip`} style={{ position: 'absolute', left: 0, top: -Math.round(W * 270 / 1080), width: W }} />
    </div>
  );
}

export default function Close({ index, total }) {
  const [named, setNamed] = useState(false);
  useTimeline([[2200, () => { setNamed(true); play('resolve', { gain: 0.26 }); }]]);
  return (
    <div style={{ ...DARK, position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />
      <div style={{ position: 'absolute', left: 96, top: 200, width: 1300 }}>
        <Eyebrow>The close</Eyebrow>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          style={{ fontFamily: FONTS.body, fontSize: 44, lineHeight: 1.25, color: K.mute, letterSpacing: '-0.015em' }}>
          What does it take to run a micro business today?
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 1.2 }}
          style={{ marginTop: 18, fontSize: 84, lineHeight: 1.0, letterSpacing: '-0.035em', ...serifAccent(K.text) }}>
          One place that does the work.
        </motion.div>
        {named && <KipLogo />}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: named ? 1 : 0 }} transition={{ duration: 1, delay: 4.2 }}
          style={{ marginTop: 18, fontFamily: FONTS.body, fontSize: 36, color: K.mute }}>
          {BRAND.tagline}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: named ? 1 : 0, y: named ? 0 : 30 }} transition={{ duration: 1, ease: EASE, delay: 0.4 }}
        style={{ ...LIGHT_VARS, color: K.text, position: 'absolute', right: 120, bottom: 120, width: 380, padding: 34, borderRadius: 28, background: K.white, border: `1px solid ${K.line}`, textAlign: 'center' }}>
        <QRCode value={BRAND.url} size={300} fgColor={K.text} bgColor={K.white} style={{ width: 300, height: 300 }} />
        <div style={{ marginTop: 22, fontFamily: FONTS.display, fontWeight: 700, fontSize: 32 }}>{BRAND.domain}</div>
        <div style={{ marginTop: 6, fontFamily: FONTS.mono, fontSize: 18, color: K.mute }}>{BRAND.handle} · {BRAND.email}</div>
      </motion.div>
    </div>
  );
}
