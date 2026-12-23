// ─── PRODUCT DEMO SLIDES ──────────────────────────────────────────────────────
// For the owners themselves: what they get, in their words, one idea per slide.

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import QRCode from 'react-qr-code';
import { Split, Phone, Browser, em, K, FONTS, EASE, Rise, serifAccent } from './ui.jsx';
import { DARK, LIGHT_VARS } from '../tokens.js';
import { SlideChrome, Eyebrow, useTimeline } from '../parts.jsx';
import { play } from '../sound.js';
import { BRAND } from '../../data/brand.js';
import { PLANS, FREE_PLAN, SALE_FEE, LIVE_SITES } from '../../data/facts.js';
import { SiteFrame } from '../slides/Traction.jsx';

const card = { background: K.white, borderRadius: 22, border: `1px solid ${K.line}` };
const mono = (size = 16) => ({ fontFamily: FONTS.mono, fontSize: size, letterSpacing: '0.1em', textTransform: 'uppercase', color: K.mute });

// 1 ── Welcome: eight apps fly into one
const BASE = import.meta.env.BASE_URL || './';
// The animated Kip logo (light version), replayed each time the slide opens.
function KipMark() {
  const [src] = useState(() => `${BASE}brand/${BRAND.logoStyle}-light.svg?t=${Date.now()}`);
  const W = 440, H = Math.round(W * 430 / 1080);
  return (
    <div style={{ width: W, height: H, margin: '0 auto', overflow: 'hidden', position: 'relative' }}>
      <img src={src} alt={`${BRAND.name} logo with Kip`} style={{ position: 'absolute', left: 0, top: -Math.round(W * 270 / 1080), width: W }} />
    </div>
  );
}
const APPS = ['Website builder', 'Booking app', 'Payment links', 'Spreadsheet', 'Email app', 'Shipping site', 'Link-in-bio', 'DMs'];
const SPOTS = [[1080, 190], [1460, 250], [1180, 420], [1560, 480], [1040, 640], [1420, 700], [1220, 860], [1600, 880]];
export function Welcome({ index, total }) {
  const [merged, setMerged] = useState(false);
  useTimeline([[3000, () => { setMerged(true); play('resolve', { gain: 0.22 }); }]]);
  return (
    <Split dark index={index} total={total} label="Welcome" title={<>Run your business, {em('not your apps.')}</>}
      body={<>Website, bookings, payments, shipping and customers. <span style={{ color: K.text }}>One login, set up for you.</span></>}>
      {APPS.map((a, i) => (
        <motion.div key={a} initial={{ opacity: 0, scale: 0.8 }}
          animate={merged ? { opacity: 0, scale: 0.4, left: 1340, top: 530 } : { opacity: 1, scale: 1, left: SPOTS[i][0], top: SPOTS[i][1] }}
          transition={merged ? { duration: 0.7, ease: EASE, delay: i * 0.04 } : { duration: 0.5, delay: 0.4 + i * 0.22 }}
          onAnimationStart={() => {}}
          style={{ position: 'absolute', ...card, padding: '18px 26px', fontFamily: FONTS.body, fontSize: 26, whiteSpace: 'nowrap', rotate: (i % 2 ? 3 : -3) }}>
          {a}
        </motion.div>
      ))}
      <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: merged ? 1 : 0, scale: merged ? 1 : 0.7 }} transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
        style={{ position: 'absolute', left: 1130, top: 400, width: 520, padding: '56px 48px', borderRadius: 32, background: K.text, color: K.paper, textAlign: 'center', boxShadow: '0 50px 100px rgba(17,18,21,0.25)' }}>
        {merged && <KipMark />}
        <div style={{ marginTop: 10, ...mono(16), color: '#5A6482' }}>{BRAND.tagline}</div>
      </motion.div>
    </Split>
  );
}

// 2 ── Sound familiar? DMs pile up
const DMS = ['hi how much for gel x?', 'are u open saturday??', 'do you ship to Edmonton', 'can I pay e-transfer', 'still available?', 'hellooo 👀', 'what time tmrw?'];
export function Familiar({ index, total }) {
  const [n, setN] = useState(0);
  useTimeline(DMS.map((_, i) => [700 + i * 650, () => { setN(i + 1); play('ping', { keep: true, gain: 0.16, rate: [1, 1.03, 0.97][i % 3] }); }]));
  return (
    <Split index={index} total={total} label="Sound familiar?" title={<>Still answering {em('"how much?"')} at midnight?</>}
      body={<>Questions in the DMs, payments in three apps, bookings in your head. <span style={{ color: K.text }}>It's not you. It's your tools.</span></>}>
      <Phone x={1200} y={120} bg="#F7F5F0">
        <div style={{ padding: '80px 22px 0' }}>
          <div style={{ textAlign: 'center', fontFamily: FONTS.display, fontWeight: 700, fontSize: 22 }}>Messages</div>
          <div style={{ marginTop: 22, display: 'grid', gap: 12 }}>
            {DMS.slice(0, n).map((d, i) => (
              <motion.div key={d} initial={{ opacity: 0, x: -20, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.4, ease: EASE }}
                style={{ justifySelf: 'start', maxWidth: 300, padding: '14px 18px', borderRadius: '22px 22px 22px 6px', background: K.white, boxShadow: '0 4px 14px rgba(0,0,0,0.06)', fontFamily: FONTS.body, fontSize: 21 }}>
                {d}
              </motion.div>
            ))}
          </div>
        </div>
      </Phone>
      <motion.div initial={{ scale: 0 }} animate={{ scale: n ? 1 : 0 }} transition={{ duration: 0.3 }}
        style={{ position: 'absolute', left: 1580, top: 100, minWidth: 64, height: 64, padding: '0 16px', borderRadius: 64, background: K.alert, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: FONTS.display, fontWeight: 700, fontSize: 30 }}>
        {n * 4 + 3}
      </motion.div>
    </Split>
  );
}

// 3 ── Built for businesses like yours
const WHO = [['Nail techs', 'Bookings + deposits'], ['Dog walkers', 'Bookings'], ['Bakers', 'Online shop'], ['Counsellors', 'Bookings'], ['Makers', 'Shop + shipping'],
  ['Massage therapists', 'Bookings + deposits'], ['Painters', 'Gallery + contact'], ['Senior care', 'Services + contact'], ['Babysitters', 'Bookings'], ['Landscapers', 'Gallery + bookings']];
export function ForYou({ index, total }) {
  useTimeline(WHO.map((_, i) => [800 + i * 160, () => play('tick', { gain: 0.1, rate: 1 + i * 0.03 })]));
  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />
      <div style={{ position: 'absolute', left: 96, top: 170 }}>
        <Eyebrow>Who it's for</Eyebrow>
        <h2 style={{ margin: 0, fontFamily: FONTS.display, fontWeight: 800, fontSize: 88, letterSpacing: '-0.035em', lineHeight: 1 }}>Built for businesses {em('like yours.')}</h2>
      </div>
      <div style={{ position: 'absolute', left: 96, right: 96, top: 370, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 24 }}>
        {WHO.map(([w, f], i) => (
          <motion.div key={w} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i * 0.16, duration: 0.6, ease: EASE }}
            style={{ ...card, padding: '28px 28px', height: 210, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ width: 54, height: 54, borderRadius: 16, background: i % 3 === 0 ? K.accentSoft : K.paper2, display: 'grid', placeItems: 'center', fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 32, color: K.text }}>{w[0]}</div>
            <div>
              <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em' }}>{w}</div>
              <div style={{ marginTop: 6, ...mono(14) }}>{f}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <Rise delay={2.8} style={{ position: 'absolute', left: 96, bottom: 80, fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 40 }}>
        One person, or a small team. One product, or a hundred.
      </Rise>
    </div>
  );
}

// 4 ── Your website: one store, many looks
const LOOKS = [
  { name: 'Soft', bg: 'linear-gradient(135deg,#F6DCE3,#EFE4F3)', ink: '#3A1F2B', font: FONTS.serif, italic: true, btn: '#3A1F2B', radius: 999 },
  { name: 'Bold', bg: '#FFE14D', ink: '#111215', font: FONTS.display, italic: false, btn: '#111215', radius: 0 },
  { name: 'Editorial', bg: '#1D1B19', ink: '#F3EEE6', font: FONTS.serif, italic: false, btn: '#C9A46A', radius: 6 },
  { name: 'Clean', bg: '#EEF3F8', ink: '#0F2A43', font: FONTS.display, italic: false, btn: '#2F6BFF', radius: 14 },
];
export function Website({ index, total }) {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => { setI(v => (v + 1) % LOOKS.length); play('tick', { gain: 0.14 }); }, 2400); return () => clearInterval(id); }, []);
  const L = LOOKS[i];
  return (
    <Split index={index} total={total} label="Your website" width={640} title={<>A website that {em('looks like you.')}</>}
      body={<>Pick a look, add your logo and colours. Switch any time, nothing breaks. <span style={{ color: K.text }}>11 looks to choose from.</span></>}>
      <Browser x={820} y={200} w={1000} h={700} host={`glossbynia.${BRAND.domain}`}>
        <AnimatePresence mode="wait">
          <motion.div key={L.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
            style={{ position: 'absolute', inset: 0, background: '#fff' }}>
            <div style={{ height: 380, background: L.bg, color: L.ink, padding: '80px 64px' }}>
              <div style={{ fontFamily: L.font, fontStyle: L.italic ? 'italic' : 'normal', fontWeight: L.font === FONTS.display ? 700 : 400, fontSize: 84, letterSpacing: '-0.03em', lineHeight: 1 }}>Gloss by Nia</div>
              <div style={{ marginTop: 18, ...mono(17), color: L.ink, opacity: 0.75 }}>Nail studio · Calgary</div>
              <div style={{ marginTop: 40, display: 'inline-block', padding: '16px 34px', borderRadius: L.radius, background: L.btn, color: L.btn === '#FFE14D' ? '#111' : (L.name === 'Editorial' ? '#1D1B19' : '#fff'), fontFamily: FONTS.display, fontWeight: 700, fontSize: 22 }}>Book a set</div>
            </div>
            <div style={{ padding: '36px 64px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }}>
              {['Gel-X full set · $65', 'Fill · $45', 'Nail art add-on · $10'].map(s => (
                <div key={s} style={{ height: 150, borderRadius: Math.min(L.radius, 18), border: `1px solid ${K.line}`, padding: 22, fontFamily: FONTS.body, fontSize: 21, display: 'flex', alignItems: 'flex-end' }}>{s}</div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </Browser>
      <div style={{ position: 'absolute', left: 820, top: 930, display: 'flex', gap: 14 }}>
        {LOOKS.map((l, j) => <span key={l.name} style={{ padding: '10px 20px', borderRadius: 999, fontFamily: FONTS.body, fontSize: 20, background: j === i ? K.text : K.white, color: j === i ? K.paper : K.text, border: `1px solid ${K.line}`, transition: 'all .3s' }}>{l.name}</span>)}
      </div>
    </Split>
  );
}

// 5 ── Bookings and deposits
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SLOTS = [[0, 1], [1, 0], [1, 2], [2, 1], [3, 0], [3, 2], [4, 1], [5, 0], [5, 1], [5, 2]];
export function Bookings({ index, total }) {
  const [n, setN] = useState(0);
  useTimeline(SLOTS.map((_, i) => [900 + i * 380, () => { setN(i + 1); play('tick', { gain: 0.16, rate: 1 + (i % 4) * 0.05 }); }]));
  return (
    <Split index={index} total={total} label="Bookings" width={640} title={<>Bookings that {em('pay before they arrive.')}</>}
      body={<>Clients pick a time and pay a deposit. Reminders go out on their own. <span style={{ color: K.text }}>Fewer no-shows, no back and forth.</span></>}>
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        style={{ position: 'absolute', left: 820, top: 200, width: 1000, ...card, padding: 36 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 32 }}>This week</div>
          <div style={mono(16)}>{n} bookings · ${n * 20} in deposits</div>
        </div>
        <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 14 }}>
          {DAYS.map((d, di) => (
            <div key={d}>
              <div style={{ ...mono(15), marginBottom: 12 }}>{d}</div>
              {[0, 1, 2].map(r => {
                const k = SLOTS.findIndex(([a, b]) => a === di && b === r);
                const on = k > -1 && k < n;
                return (
                  <div key={r} style={{ height: 130, marginBottom: 12, borderRadius: 16, border: `1px dashed ${K.line}`, position: 'relative' }}>
                    <AnimatePresence>{on && (
                      <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease: EASE }}
                        style={{ position: 'absolute', inset: 0, borderRadius: 16, background: K.accentSoft, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 18 }}>{['10:00', '1:00', '4:00'][r]}</div>
                        <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: K.accentInk }}>$20 paid</div>
                      </motion.div>)}</AnimatePresence>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </motion.div>
    </Split>
  );
}

// 6 ── Sell and ship
const STEPS = [['Order paid', 'Cuticle oil set · $48'], ['Label printed', 'Rates compared for you'], ['On its way', 'Tracking sent to your customer']];
export function Ship({ index, total }) {
  const [n, setN] = useState(0);
  useTimeline(STEPS.map((_, i) => [1000 + i * 1300, () => { setN(i + 1); play(i === 2 ? 'resolve' : 'tick', { gain: 0.2 }); }]));
  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />
      <div style={{ position: 'absolute', left: 96, top: 170 }}>
        <Eyebrow>Sell and ship</Eyebrow>
        <h2 style={{ margin: 0, fontFamily: FONTS.display, fontWeight: 800, fontSize: 88, letterSpacing: '-0.035em', lineHeight: 1 }}>Sell it. Ship it. {em('Done.')}</h2>
        <Rise delay={0.8} style={{ marginTop: 34, fontFamily: FONTS.body, fontSize: 30, color: K.mute, maxWidth: 1100, lineHeight: 1.45 }}>Products, stock and shipping labels live in the same place as everything else. No copying orders between sites.</Rise>
      </div>
      <div style={{ position: 'absolute', left: 96, right: 96, top: 600 }}>
        <div style={{ position: 'absolute', left: 60, right: 60, top: 40, height: 4, background: K.line }} />
        <motion.div animate={{ width: `${Math.max(0, n - 1) * 50}%` }} transition={{ duration: 1, ease: EASE }} style={{ position: 'absolute', left: 60, top: 40, height: 4, background: K.accent, maxWidth: 'calc(100% - 120px)' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)' }}>
          {STEPS.map(([t, s], i) => (
            <div key={t} style={{ textAlign: i === 0 ? 'left' : i === 2 ? 'right' : 'center', display: 'flex', flexDirection: 'column', alignItems: i === 0 ? 'flex-start' : i === 2 ? 'flex-end' : 'center' }}>
              <motion.div animate={{ scale: n > i ? 1 : 0.7, background: n > i ? K.accent : K.paper }} transition={{ duration: 0.4 }}
                style={{ width: 84, height: 84, borderRadius: 84, border: `4px solid ${n > i ? K.accent : K.text}`, boxSizing: 'border-box', display: 'grid', placeItems: 'center', color: '#fff', fontFamily: FONTS.display, fontWeight: 700, fontSize: 34, marginLeft: i === 0 ? 20 : 0, marginRight: i === 2 ? 20 : 0 }}>
                {n > i ? '✓' : ''}
              </motion.div>
              <motion.div animate={{ opacity: n > i ? 1 : 0.35 }} style={{ marginTop: 30 }}>
                <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 44, letterSpacing: '-0.02em' }}>{t}</div>
                <div style={{ marginTop: 8, fontFamily: FONTS.body, fontSize: 26, color: K.mute }}>{s}</div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 7 ── Get paid
export function Paid({ index, total }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t0 = performance.now() + 800; let raf;
    const tick = (t) => { const f = Math.min(1, Math.max(0, (t - t0) / 2200)); setV(Math.round(1240 * (1 - Math.pow(1 - f, 3)))); if (f < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); const s = setTimeout(() => play('resolve', { gain: 0.2 }), 3100);
    return () => { cancelAnimationFrame(raf); clearTimeout(s); };
  }, []);
  return (
    <Split index={index} total={total} label="Get paid" width={700} title={<>Keep what {em('you earn.')}</>}
      body={<>Cards, Apple Pay and Google Pay, paid out to your bank. <span style={{ color: K.text }}>{SALE_FEE.paid}% {BRAND.name} fee on every paid plan.</span></>}>
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        style={{ position: 'absolute', left: 900, top: 240, width: 860, ...card, padding: 56 }}>
        <div style={mono(17)}>Sales this month</div>
        <div style={{ marginTop: 14, fontFamily: FONTS.display, fontWeight: 800, fontSize: 168, letterSpacing: '-0.06em', lineHeight: 1 }}>${v.toLocaleString('en-CA')}</div>
        <div style={{ marginTop: 46, display: 'grid', gap: 0 }}>
          {[[`${BRAND.name} fee`, '$0'], ['Card processing', 'standard rate'], ['Paid out to', 'your bank']].map(([a, b], i) => (
            <Rise key={a} delay={1.6 + i * 0.2} style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 0', borderTop: `1px solid ${K.line}`, fontFamily: FONTS.body, fontSize: 28 }}>
              <span style={{ color: K.mute }}>{a}</span><span style={{ fontWeight: 700, color: i === 0 ? K.accent : K.text }}>{b}</span>
            </Rise>
          ))}
        </div>
      </motion.div>
    </Split>
  );
}

// 8 ── Beacon card
export function Beacon({ index, total }) {
  useTimeline([[1600, () => play('ping', { gain: 0.2 })]]);
  return (
    <Split index={index} total={total} label="Beacon card" width={720} title={<>Your free digital card. {em('Hand it out anywhere.')}</>}
      body={<>One link and a QR code for markets, salons and Instagram bios. Free forever, <span style={{ color: K.text }}>and it grows into your full website.</span></>}>
      <Phone x={1240} y={110} bg={K.white}>
        <div style={{ height: 250, background: 'linear-gradient(135deg,#F6DCE3,#E7E2F5)' }} />
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.9, duration: 0.6, ease: EASE }}
          style={{ position: 'absolute', left: 30, top: 190, width: 120, height: 120, borderRadius: 120, background: '#3A1F2B', color: '#fff', display: 'grid', placeItems: 'center', fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 54, border: '6px solid #fff' }}>N</motion.div>
        <div style={{ padding: '80px 30px 0' }}>
          <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 34 }}>Gloss by Nia</div>
          <div style={{ ...mono(14), marginTop: 6 }}>Nail studio · Calgary</div>
          <div style={{ marginTop: 26, display: 'grid', gap: 12 }}>
            {['Book a set', 'Call', 'Instagram', 'Save contact'].map((b, i) => (
              <motion.div key={b} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 + i * 0.15 }}
                style={{ padding: '16px 20px', borderRadius: 16, background: i === 0 ? '#3A1F2B' : K.paper, color: i === 0 ? '#fff' : K.text, fontFamily: FONTS.display, fontWeight: 700, fontSize: 21, textAlign: 'center' }}>{b}</motion.div>
            ))}
          </div>
        </div>
      </Phone>
      <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.6, duration: 0.7, ease: EASE }}
        style={{ position: 'absolute', left: 1690, top: 560, ...card, padding: 18, boxShadow: '0 30px 60px rgba(17,18,21,0.15)' }}>
        <QRCode value={`https://glossbynia.${BRAND.domain}/beacon`} size={150} fgColor={K.text} bgColor={K.white} />
      </motion.div>
    </Split>
  );
}

// 9 ── Customers
const PEOPLE = [['Maya R.', 'Booked 4 times', 'Gel-X regular'], ['Jordan K.', 'Bought 2 orders', 'Cuticle oil'], ['Priya S.', 'Booked 1 time', 'From your Beacon card'], ['Alex M.', 'Bought 1 order', 'Gift card'], ['Sam T.', 'Booked 6 times', 'Every 3 weeks']];
export function Customers({ index, total }) {
  useTimeline(PEOPLE.map((_, i) => [900 + i * 330, () => play('tick', { gain: 0.12, rate: 1 + i * 0.05 })]));
  return (
    <Split index={index} total={total} label="Your customers" width={680} title={<>Every customer, {em('in one list.')}</>}
      body={<>Whoever booked or bought, with their history in one place. <span style={{ color: K.text }}>Know your regulars by name.</span></>}>
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        style={{ position: 'absolute', left: 880, top: 200, width: 940, ...card, padding: '20px 40px' }}>
        {PEOPLE.map(([n, a, b], i) => (
          <motion.div key={n} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.33, duration: 0.5, ease: EASE }}
            style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '26px 0', borderBottom: i < PEOPLE.length - 1 ? `1px solid ${K.line}` : 'none' }}>
            <div style={{ width: 70, height: 70, borderRadius: 70, background: i % 2 ? K.paper2 : K.accentSoft, display: 'grid', placeItems: 'center', fontFamily: FONTS.display, fontWeight: 700, fontSize: 26 }}>{n.split(' ').map(w => w[0]).join('')}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 30 }}>{n}</div>
              <div style={{ marginTop: 4, fontFamily: FONTS.body, fontSize: 22, color: K.mute }}>{b}</div>
            </div>
            <div style={{ ...mono(15), color: K.text }}>{a}</div>
          </motion.div>
        ))}
      </motion.div>
    </Split>
  );
}

// 10 ── Pricing for owners
export function Pricing({ index, total }) {
  const cols = [{ id: 'free', name: FREE_PLAN.name, display: '$0', what: ['Beacon digital card', 'Simple landing page', `${SALE_FEE.free}% per sale`] },
    ...PLANS.map((p, i) => ({ ...p, what: [['Full website + shop', 'Bookings and deposits'], ['Everything in Starter', 'More room to grow'], ['Everything in Grow', 'Most capacity']][i].concat(`${SALE_FEE.paid}% per sale`) }))];
  useTimeline(cols.map((_, i) => [700 + i * 240, () => play('tick', { gain: 0.14, rate: 0.95 + i * 0.05 })]));
  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />
      <div style={{ position: 'absolute', left: 96, top: 170 }}>
        <Eyebrow>Pricing</Eyebrow>
        <h2 style={{ margin: 0, fontFamily: FONTS.display, fontWeight: 800, fontSize: 88, letterSpacing: '-0.035em', lineHeight: 1 }}>Start free. {em('Grow when you\'re ready.')}</h2>
      </div>
      <div style={{ position: 'absolute', left: 96, right: 96, top: 420, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 28 }}>
        {cols.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.24, duration: 0.8, ease: EASE }}
            style={{ ...card, padding: '36px 38px', height: 400, background: c.id === 'starter' ? K.text : K.white, color: c.id === 'starter' ? K.paper : K.text }}>
            <div style={{ ...mono(18), color: 'inherit', opacity: 0.7 }}>{c.name}</div>
            <div style={{ marginTop: 18, fontFamily: FONTS.display, fontWeight: 800, fontSize: 84, letterSpacing: '-0.045em', lineHeight: 1 }}>{c.display}<span style={{ fontSize: 24, fontWeight: 400, opacity: 0.6, letterSpacing: 0 }}> /mo</span></div>
            <div style={{ marginTop: 34, display: 'grid', gap: 14 }}>{c.what.map(w => <div key={w} style={{ fontFamily: FONTS.body, fontSize: 25, opacity: 0.85 }}>{w}</div>)}</div>
          </motion.div>
        ))}
      </div>
      <Rise delay={2} style={{ position: 'absolute', left: 96, bottom: 90, ...mono(17) }}>Monthly, CAD · cancel any time · card processing billed by Stripe at the standard rate</Rise>
    </div>
  );
}

// 11 ── Real businesses
export function RealSites({ index, total }) {
  const sites = LIVE_SITES.filter(s => s.shot);
  return (
    <Split index={index} total={total} label="Live today" width={760} title={<>Real businesses, {em(`live on ${BRAND.name}.`)}</>}
      body={<>{sites.map(s => s.name).join(' and ')}, scrolling here in real time. <span style={{ color: K.text }}>Your site could be next.</span></>}>
      <SiteFrame sites={sites} />
    </Split>
  );
}

// 12 ── Get started
export function Start({ index, total }) {
  useTimeline([[1800, () => play('resolve', { gain: 0.24 })]]);
  return (
    <div style={{ ...DARK, position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />
      <div style={{ position: 'absolute', left: 96, top: 230, width: 1100 }}>
        <Eyebrow>Get started</Eyebrow>
        <h2 style={{ margin: 0, fontFamily: FONTS.display, fontWeight: 800, fontSize: 120, letterSpacing: '-0.045em', lineHeight: 0.98 }}>Fill out a form.<br />{em("We'll do the rest.")}</h2>
        <Rise delay={1} style={{ marginTop: 50, fontFamily: FONTS.display, fontSize: 34, color: K.mute }}>Start free at <span style={{ color: K.text, fontWeight: 700 }}>{BRAND.domain}</span></Rise>
        <Rise delay={1.4} style={{ marginTop: 14, ...mono(18), color: K.label }}>{BRAND.name} · {BRAND.tagline}</Rise>
      </div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 1.4 }}
        style={{ ...LIGHT_VARS, position: 'absolute', right: 120, bottom: 140, width: 380, ...card, background: K.white, color: K.text, padding: 34, textAlign: 'center' }}>
        <QRCode value={BRAND.url} size={300} fgColor={K.text} bgColor={K.white} style={{ width: 300, height: 300 }} />
        <div style={{ marginTop: 22, fontFamily: FONTS.display, fontWeight: 700, fontSize: 32 }}>{BRAND.domain}</div>
        <div style={{ marginTop: 6, fontFamily: FONTS.mono, fontSize: 18, color: K.mute }}>{BRAND.handle}</div>
      </motion.div>
    </div>
  );
}
