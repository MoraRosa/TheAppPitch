// ─── SLIDE: TRACTION AS A PROGRESS MAP ────────────────────────────────────────
// Not a logo wall: the line from the first user to today, every point dated,
// with a real store running on the platform scrolling beside it.

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { K, FONTS, EASE, DARK } from '../tokens.js';
import { SlideChrome, Rise, Eyebrow, serifAccent } from '../parts.jsx';
import { play } from '../sound.js';
import { BRAND } from '../../data/brand.js';
import { USER_SNAPSHOTS, TRACTION_FACTS, LIVE_SITES, PAYING_MERCHANTS, LAUNCH_DATE } from '../../data/facts.js';

const BASE = import.meta.env.BASE_URL || './';
const DAY = 86400000;
const fmt = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });

// Chart box (stage px)
const CW = 900, CH = 280;

// Sign-ups as a line; each paying business pinned on the day it started paying.
function ProgressChart() {
  const pts = USER_SNAPSHOTS.map(s => ({ ...s, t: new Date(s.date + 'T12:00:00').getTime() }));
  const t0 = new Date(LAUNCH_DATE + 'T12:00:00').getTime(), t1 = pts[pts.length - 1].t;
  const maxU = Math.ceil(TRACTION_FACTS.activeUsers / 5) * 5 + 5;
  const X = (t) => ((t - t0) / (t1 - t0)) * CW;
  const Y = (u) => CH - (u / maxU) * CH;
  // Sign-ups on any day, read off the line (for where a pin meets it).
  const usersAt = (t) => {
    for (let i = 1; i < pts.length; i++) if (t <= pts[i].t) {
      const f = (t - pts[i - 1].t) / (pts[i].t - pts[i - 1].t);
      return pts[i - 1].users + f * (pts[i].users - pts[i - 1].users);
    }
    return pts[pts.length - 1].users;
  };
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)},${Y(p.users).toFixed(1)}`).join(' ');
  const area = `${line} L${CW},${CH} L0,${CH} Z`;
  const DRAW = 2.6; // seconds for the line to cross the chart
  const pins = PAYING_MERCHANTS.map(m => ({ ...m, t: new Date(m.since + 'T12:00:00').getTime() }));
  const at = (x) => 0.6 + (x / CW) * DRAW;
  const last = pts[pts.length - 1];

  // A soft tick as each paying business appears on the line.
  useEffect(() => {
    const ts = pins.map((p, i) => setTimeout(() => play('tick', { gain: 0.32, rate: 1 + i * 0.06 }), at(X(p.t)) * 1000));
    return () => ts.forEach(clearTimeout);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const label = { fontFamily: FONTS.mono, fontSize: 17, fill: K.mute, letterSpacing: '0.06em' };
  return (
    <svg width={CW + 40} height={CH + 150} viewBox={`-20 -40 ${CW + 40} ${CH + 150}`} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="kTrFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={K.accent} stopOpacity="0.4" />
          <stop offset="1" stopColor={K.accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.5, 1].map(f => (
        <line key={f} x1={0} x2={CW} y1={CH - f * CH} y2={CH - f * CH} stroke={K.line} strokeDasharray="2 8" />
      ))}
      <line x1={0} x2={CW} y1={CH} y2={CH} stroke={K.text} strokeOpacity="0.5" />
      <motion.path d={area} fill="url(#kTrFill)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }} />
      <motion.path d={line} fill="none" stroke={K.text} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: DRAW, ease: 'linear', delay: 0.6 }} />

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <circle cx={0} cy={Y(pts[0].users)} r={7} fill={K.text} />
        <text x={0} y={CH + 74} style={{ ...label, fill: K.text }}>Launch · {fmt(LAUNCH_DATE)}</text>
      </motion.g>

      {pins.map((p, i) => {
        const x = X(p.t), y = Y(usersAt(p.t));
        const row = i % 2;
        const ly = CH + 40 + row * 34;
        return (
          <motion.g key={p.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: at(x), duration: 0.5 }}>
            <line x1={x} x2={x} y1={y} y2={ly - 18} stroke={K.accent} strokeWidth={2} strokeDasharray="3 5" />
            <circle cx={x} cy={y} r={9} fill={K.accent} stroke={K.paper} strokeWidth={3} />
            <text x={x} y={ly} textAnchor={x > CW - 120 ? 'end' : 'middle'} style={{ fontFamily: FONTS.display, fontSize: 21, fontWeight: 700, fill: K.text }}>
              {p.short}
              <tspan dx={10} style={label}>{p.monthOnly ? 'Dec' : fmt(p.since)}</tspan>
            </text>
          </motion.g>
        );
      })}

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + DRAW }}>
        <circle cx={CW} cy={Y(last.users)} r={7} fill={K.text} />
        <text x={CW} y={Y(last.users) - 22} textAnchor="end" style={{ ...label, fill: K.text }}>Today · {fmt(last.date)} · {last.users} sign-ups</text>
      </motion.g>
    </svg>
  );
}

function Stat({ value, label, delay }) {
  return (
    <Rise delay={delay}>
      <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 64, letterSpacing: '-0.04em', lineHeight: 1 }}>{value}</div>
      <div style={{ marginTop: 10, fontFamily: FONTS.mono, fontSize: 17, letterSpacing: '0.12em', textTransform: 'uppercase', color: K.mute }}>{label}</div>
    </Rise>
  );
}

// A browser frame whose page scrolls slowly through a real full-page screenshot.
// Stepped scroll with long holds, so it reads as calm, not as motion for its own sake.
// With more than one site, the frame fades to the next site after each full scroll.
const SCROLL_S = 16;
export function SiteFrame({ sites }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (sites.length < 2) return;
    const id = setInterval(() => setN(i => (i + 1) % sites.length), SCROLL_S * 1000);
    return () => clearInterval(id);
  }, [sites.length]);
  const site = sites[n];
  const W = 720, VIEW = 700;
  const shotH = site.shotHeight ? (site.shotHeight * W) / 1440 : 3000;
  const travel = Math.max(0, shotH - VIEW);
  const stops = [0, 0, 0.22, 0.22, 0.46, 0.46, 0.7, 0.7, 0, 0];
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateY: -14 }}
      animate={{ opacity: 1, y: 0, rotateY: -9 }}
      transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
      style={{
        position: 'absolute', right: 120, top: 150, width: W,
        borderRadius: 22, overflow: 'hidden', background: K.white,
        boxShadow: `0 0 0 1px ${K.line}, 0 50px 120px rgba(12,13,17,0.28), 0 0 140px ${K.accentGlow}`,
        transformPerspective: 1800,
      }}
    >
      <div style={{ height: 52, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', background: K.paper2, borderBottom: `1px solid ${K.line}` }}>
        {[0, 1, 2].map(i => <span key={i} style={{ width: 13, height: 13, borderRadius: 13, background: 'rgba(12,13,17,0.18)' }} />)}
        <div style={{ marginLeft: 18, flex: 1, height: 30, borderRadius: 8, background: K.white, display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: FONTS.mono, fontSize: 16, color: K.mute }}>
          {site.host}
        </div>
      </div>
      <div style={{ height: VIEW, overflow: 'hidden', position: 'relative', background: K.paper }}>
        <AnimatePresence>
          <motion.div key={site.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}
            style={{ position: 'absolute', inset: 0 }}>
            <motion.img
              src={`${BASE}proof/${site.shot}`} alt={`${site.name} website, running on the platform`}
              style={{ width: W, display: 'block' }}
              initial={{ y: 0 }}
              animate={{ y: stops.map(s => -s * travel) }}
              transition={{ duration: SCROLL_S, times: [0, 0.12, 0.22, 0.34, 0.44, 0.56, 0.66, 0.8, 0.94, 1], ease: 'easeInOut' }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Traction({ index, total }) {
  const sites = LIVE_SITES.filter(s => s.shot);
  const site = sites[0] || null;
  return (
    <div style={{ ...DARK, position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />

      <div style={{ position: 'absolute', left: 96, top: 150, width: 900 }}>
        <Eyebrow>Traction</Eyebrow>
        <Rise as="h2" style={{ margin: 0, fontFamily: FONTS.display, fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: '-0.035em' }}>
          {TRACTION_FACTS.paidUsers} businesses pay us.{' '}
          <span style={serifAccent(K.accent)}>None came from ads.</span>
        </Rise>
      </div>

      <div style={{ position: 'absolute', left: 96, top: 440 }}>
        <ProgressChart />
      </div>

      <div style={{ position: 'absolute', left: 96, bottom: 70, display: 'flex', gap: 84 }}>
        <Stat value={TRACTION_FACTS.activeUsers} label="Sign-ups" delay={2.4} />
        <Stat value={TRACTION_FACTS.paidUsers} label="Paying" delay={2.55} />
        <Stat value={`$${Math.round(TRACTION_FACTS.mrr)}`} label="Monthly revenue" delay={2.7} />
        <Stat value="$0" label="Ad spend" delay={2.85} />
      </div>

      {site && <SiteFrame sites={[...sites.filter(s => s.paying), ...sites.filter(s => !s.paying)]} />}
      {site && (
        <Rise delay={1.6} style={{ position: 'absolute', right: 120, bottom: 84, width: 720, fontFamily: FONTS.mono, fontSize: 17, letterSpacing: '0.1em', textTransform: 'uppercase', color: K.mute, textAlign: 'right' }}>
          {sites.map(s => s.name).join(' · ')} · live on {BRAND.name}
        </Rise>
      )}
    </div>
  );
}
