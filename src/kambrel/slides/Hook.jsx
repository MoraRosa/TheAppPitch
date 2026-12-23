// ─── SLIDE: THE QUESTION ──────────────────────────────────────────────────────
// Opens on the pain before a word is said. Notifications from the apps a micro
// business juggles land one after another, faster and faster, until the screen
// is buried. Then everything falls quiet and the question appears.
// With sound on, each one lands with a soft chime; the question lands in silence
// after one low bell.

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { K, FONTS, EASE, DARK } from '../tokens.js';
import { SlideChrome, serifAccent } from '../parts.jsx';
import { play } from '../sound.js';

// Generic app types on purpose: the point is the pile, not any one company.
const ALERTS = [
  ['IG', 'Instagram', 'Hi! Is the Saturday 2 PM spot still open?'],
  ['WA', 'WhatsApp', 'How much for a full set?'],
  ['BK', 'Booking app', 'Double-booked: Saturday 2:00 PM'],
  ['$', 'Payments', "Payout doesn't match this week's orders"],
  ['@', 'Email', '3 new enquiries'],
  ['SH', 'Shipping', 'Label failed to print'],
  ['TT', 'TikTok', '"Price?" and 8 more comments'],
  ['FB', 'Facebook', '6 new messages'],
  ['IN', 'Invoices', '2 invoices overdue'],
  ['WB', 'Website builder', 'Your domain renews tomorrow'],
  ['SS', 'Spreadsheet', 'Stock count is wrong. Again.'],
  ['IG', 'Instagram', '"Do you do gift cards?"'],
  ['CL', 'Calendar', 'Reminder was never sent'],
  ['ML', 'Email tool', 'Contact list out of sync'],
  ['🔑', 'Login', 'Password reset, again'],
  ['WA', 'WhatsApp', '"Are you open Sunday?"'],
  ['AC', 'Accounting', '12 receipts missing'],
  ['IG', 'Instagram', '14 unread DMs'],
  ['LB', 'Link in bio', 'A visitor reported a broken link'],
  ['RV', 'Reviews', 'New 3-star review'],
  ['CR', 'Card reader', 'Update required before next sale'],
  ['BK', 'Booking app', 'No-show: 11:00 AM'],
  ['$', 'Payments', 'Dispute opened'],
  ['TT', 'TikTok', '"Link??"'],
  ['WA', 'WhatsApp', '"Hello?"'],
  ['@', 'Email', 'Re: Re: Re: my order'],
  ['IG', 'Instagram', '"Did you see my message?"'],
  ['SH', 'Shipping', 'Customer: where is my parcel?'],
  ['IN', 'Invoices', 'Payment failed'],
  ['FB', 'Facebook', '"Still available?"'],
];
const BADGE = { IG: '#C2477F', WA: '#2E8B57', BK: '#4E6BD8', '$': '#3F7D5C', '@': '#8A6D3B', SH: '#9A5B2E', TT: '#222', FB: '#3B5FA8', IN: '#7A4FB0', WB: '#5B6B7A', SS: '#2F7D4F', CL: '#C0553A', ML: '#B08A1E', '🔑': '#555', AC: '#2F6B7A', LB: '#6B5B95', RV: '#B5862B', CR: '#444' };

// Fixed pseudo-random layout so the pile looks the same every time.
function seeded(i) { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); }
const CELLS = Array.from({ length: 30 }, (_, i) => i).sort((a, b) => seeded(a + 31) - seeded(b + 31));
const PLACES = ALERTS.map((_, i) => {
  if (i < 5) return { x: 760, y: 170 + i * 118, r: 0 };            // a tidy stack first, like a phone
  const c = CELLS[i];                                                // then everywhere: a 6 x 5 grid, jittered
  const col = c % 6, row = Math.floor(c / 6);
  return { x: 30 + col * 290 + (seeded(i) - 0.5) * 120, y: 120 + row * 170 + (seeded(i + 99) - 0.5) * 90, r: (seeded(i + 7) - 0.5) * 8 };
});
// Gaps shrink as the day piles up: calm, then relentless.
const TIMES = (() => { let t = 500; return ALERTS.map((_, i) => { const at = t; t += Math.max(110, 820 * Math.pow(0.86, i)); return at; }); })();
const QUIET_AT = TIMES[TIMES.length - 1] + 1300;

function Note({ badge, app, text, place }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE }}
      style={{
        position: 'absolute', left: place.x, top: place.y, width: 400, rotate: place.r,
        display: 'flex', gap: 16, alignItems: 'flex-start',
        background: K.white, border: `1px solid ${K.line}`, borderRadius: 22, padding: '18px 20px',
        boxShadow: '0 18px 40px rgba(17,18,21,0.10), 0 2px 6px rgba(17,18,21,0.06)',
      }}
    >
      <div style={{ flex: '0 0 44px', height: 44, borderRadius: 12, background: BADGE[badge] || '#555', color: '#fff', display: 'grid', placeItems: 'center', fontFamily: FONTS.mono, fontSize: 15, fontWeight: 500 }}>{badge}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONTS.mono, fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', color: K.mute }}>
          <span>{app}</span><span style={{ textTransform: 'none', letterSpacing: 0 }}>now</span>
        </div>
        <div style={{ marginTop: 6, fontFamily: FONTS.body, fontSize: 23, lineHeight: 1.3, color: K.text }}>{text}</div>
      </div>
    </motion.div>
  );
}

export default function Hook({ index, total }) {
  const [shown, setShown] = useState(0);
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    const timers = TIMES.map((at, i) => setTimeout(() => {
      setShown(i + 1);
      // Softer as they speed up, with a little pitch variety so it never drones.
      play('ping', { keep: true, gain: Math.max(0.06, 0.2 - i * 0.005), rate: [1, 1.03, 0.97, 1.05][i % 4] });
    }, at));
    timers.push(setTimeout(() => { setQuiet(true); play('resolve', { gain: 0.22 }); }, QUIET_AT));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div style={{ ...DARK, position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <motion.div
        animate={quiet ? { opacity: 0.16, filter: 'blur(6px)', scale: 0.985 } : { opacity: 1, filter: 'blur(0px)', scale: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        style={{ position: 'absolute', inset: 0 }}
      >
        {ALERTS.slice(0, shown).map(([badge, app, text], i) => (
          <Note key={i} badge={badge} app={app} text={text} place={PLACES[i]} />
        ))}
      </motion.div>

      <SlideChrome index={index} total={total} />

      {/* The unread count climbs with every notification */}
      <AnimatePresence>
        {!quiet && shown > 0 && (
          <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.6 }}
            style={{ position: 'absolute', right: 96, bottom: 70, textAlign: 'right' }}>
            <div style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 120, lineHeight: 1, letterSpacing: '-0.05em', color: K.text }}>{shown * 3 + 2}</div>
            <div style={{ marginTop: 8, fontFamily: FONTS.mono, fontSize: 18, letterSpacing: '0.14em', textTransform: 'uppercase', color: K.mute }}>unread, before 10 AM</div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {quiet && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', padding: '0 240px' }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }}
              style={{ fontFamily: FONTS.mono, fontSize: 22, letterSpacing: '0.18em', textTransform: 'uppercase', color: K.label, marginBottom: 32 }}>
              Introduction
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
              style={{ margin: 0, fontFamily: FONTS.display, fontWeight: 800, fontSize: 118, lineHeight: 1.0, letterSpacing: '-0.035em' }}>
              What does it take to run a <span style={serifAccent(K.accent)}>micro business</span> today?
            </motion.h1>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 2.2 }}
              style={{ marginTop: 56, fontFamily: FONTS.body, fontSize: 38, color: K.mute, letterSpacing: '-0.01em' }}>
              Six to ten apps. <span style={{ color: K.text }}>None of them talk to each other.</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
