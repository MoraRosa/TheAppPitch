// ─── SLIDE: THE VISION ────────────────────────────────────────────────────────
// Where the company is going: not another tool, an agent that keeps the
// business running around the clock. One day of a nail tech's business on a
// 24-hour dial; as the hand sweeps past a moment, that line of the log lights up.
// This is the vision, so the slide says so: nothing here is claimed as live.

import { useState, useRef } from 'react';
import { motion, useAnimationFrame } from 'framer-motion';
import { K, FONTS, EASE, DARK } from '../tokens.js';
import { SlideChrome, Rise, Eyebrow, serifAccent } from '../parts.jsx';
import { BRAND } from '../../data/brand.js';
import { play } from '../sound.js';

const R = 290;            // dial radius
const CX = 1090, CY = 560;
const SWEEP_S = 18;       // one full day in 18 seconds
const START = 1.2;        // seconds before the hand starts

// hour (0-24), where it happened, what was done
const MOMENTS = [
  [2.2,  'Instagram DM', 'Booked a Gel-X set and took the $20 deposit'],
  [6.5,  'Text',         "Sent today's appointment reminders"],
  [9.75, 'WhatsApp',     '"Do you ship to Calgary?" Answered and sold'],
  [13.5, 'Website',      'Order paid, shipping label ready'],
  [17.0, 'Reviews',      'Asked a happy client for a review'],
  [21.2, 'Social',       "Scheduled Friday's reel"],
];

const pos = (h, r) => {
  const a = ((h / 24) * 360 - 90) * Math.PI / 180; // midnight at the top
  return [CX + Math.cos(a) * r, CY + Math.sin(a) * r];
};
const clock = (h) => {
  const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
  return `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'AM' : 'PM'}`;
};
// One clock drives the hand and the highlights, so they can never drift apart.
function useDayClock() {
  const [hour, setHour] = useState(-1);
  const last = useRef(0);
  const prevHour = useRef(-1);
  useAnimationFrame((t) => {
    if (t - last.current < 33) return; // ~30 updates a second is plenty
    last.current = t;
    const s = t / 1000 - START;
    const h = s < 0 ? -1 : ((s % SWEEP_S) / SWEEP_S) * 24;
    // A soft tick each time the hand reaches a moment.
    if (h >= 0) MOMENTS.forEach(([mh], i) => {
      const prev = prevHour.current;
      if (prev >= 0 && (prev < mh && h >= mh)) play('tick', { gain: 0.32, rate: 0.9 + i * 0.05 });
    });
    prevHour.current = h;
    setHour(h);
  });
  return hour;
}
// 1 when the hand has just passed this moment, fading back over ~4 hours of dial.
const heat = (hour, h) => {
  if (hour < 0) return 0;
  const since = (hour - h + 24) % 24;
  return since < 4 ? 1 - since / 4 : 0;
};

function Dial({ hour }) {
  const ticks = Array.from({ length: 96 }, (_, i) => i);
  const [tx, ty] = [CX, CY - R + 6];
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="kDialGlow">
          <stop offset="0" stopColor={K.accent} stopOpacity="0.10" />
          <stop offset="1" stopColor={K.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={CX} cy={CY} r={R + 170} fill="url(#kDialGlow)" />
      <motion.circle cx={CX} cy={CY} r={R} fill="none" stroke={K.line} strokeWidth={2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: EASE }} />
      {ticks.map(i => {
        const h = i / 4, major = i % 12 === 0;
        const [x1, y1] = pos(h, R - (major ? 24 : 10));
        const [x2, y2] = pos(h, R - 2);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={major ? K.text : K.line} strokeOpacity={major ? 0.7 : 1} strokeWidth={major ? 3 : 1.5} />;
      })}
      {[0, 6, 12, 18].map(h => {
        const [x, y] = pos(h, R - 58);
        return <text key={h} x={x} y={y + 6} textAnchor="middle" style={{ fontFamily: FONTS.mono, fontSize: 17, fill: K.mute }}>{['12 AM', '6 AM', '12 PM', '6 PM'][h / 6]}</text>;
      })}

      {MOMENTS.map(([h], i) => {
        const [x, y] = pos(h, R);
        return (
          <circle key={i} cx={x} cy={y} r={8 + 6 * heat(hour, h)} fill={K.accent} opacity={0.35 + 0.65 * heat(hour, h)} />
        );
      })}

      {/* The hand: one day, over and over */}
      {hour >= 0 && (
        <g transform={`rotate(${(hour / 24) * 360} ${CX} ${CY})`}>
          <line x1={CX} y1={CY} x2={tx} y2={ty} stroke={K.accent} strokeWidth={4} strokeLinecap="round" />
          <circle cx={tx} cy={ty} r={9} fill={K.accent} />
        </g>
      )}

      <motion.circle cx={CX} cy={CY} r={88} fill="none" stroke={K.accent}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={{ scale: [1, 1.35], opacity: [0.5, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }} />
      <circle cx={CX} cy={CY} r={88} fill={K.white} stroke={K.line} />
      <text x={CX} y={CY - 4} textAnchor="middle" style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 30, fill: K.text, letterSpacing: '-0.02em' }}>{BRAND.name}</text>
      <text x={CX} y={CY + 28} textAnchor="middle" style={{ fontFamily: FONTS.mono, fontSize: 15, fill: K.accent, letterSpacing: '0.14em' }}>ALWAYS ON</text>
    </svg>
  );
}

function Log({ hour }) {
  return (
    <div style={{ position: 'absolute', left: 1480, top: 200, width: 360 }}>
      <Rise style={{ fontFamily: FONTS.mono, fontSize: 16, letterSpacing: '0.14em', textTransform: 'uppercase', color: K.mute, marginBottom: 26 }}>
        One day · a nail tech's business
      </Rise>
      {MOMENTS.map(([h, where, what], i) => (
        <div key={i}
          style={{ padding: '16px 0', borderTop: `1px solid ${K.line}`, opacity: 0.45 + 0.55 * heat(hour, h), transition: 'opacity 0.2s linear' }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, letterSpacing: '0.12em', textTransform: 'uppercase', color: K.accentInk }}>{clock(h)} · {where}</div>
          <div style={{ marginTop: 6, fontFamily: FONTS.body, fontSize: 23, lineHeight: 1.3, color: K.text }}>{what}</div>
        </div>
      ))}
    </div>
  );
}

export default function NeverClocksOut({ index, total }) {
  const hour = useDayClock();
  return (
    <div style={{ ...DARK, position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <Dial hour={hour} />
      <Log hour={hour} />
      <SlideChrome index={index} total={total} />

      <div style={{ position: 'absolute', left: 96, top: 190, width: 640 }}>
        <Eyebrow>The vision</Eyebrow>
        <Rise as="h2" style={{ margin: 0, fontFamily: FONTS.display, fontWeight: 800, fontSize: 76, lineHeight: 0.98, letterSpacing: '-0.04em' }}>
          Not another tool.
        </Rise>
        <Rise delay={0.5} as="h2" style={{ margin: '18px 0 0', fontSize: 80, lineHeight: 1.0, ...serifAccent(K.accent) }}>
          The hand that never clocks out.
        </Rise>
        <Rise delay={1.1} style={{ marginTop: 44, fontFamily: FONTS.body, fontSize: 28, lineHeight: 1.4, color: K.mute, maxWidth: 520 }}>
          An agent for every business, working from the website, the DMs and the inbox. It books, sells, reminds and follows up while the owner sleeps.
        </Rise>
      </div>
      <Rise delay={1.6} style={{ position: 'absolute', left: 96, bottom: 84, fontFamily: FONTS.mono, fontSize: 17, letterSpacing: '0.12em', textTransform: 'uppercase', color: K.mute }}>
        Vision · the agentic platform we are building toward
      </Rise>
    </div>
  );
}
