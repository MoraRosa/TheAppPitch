// ─── SLIDE: THE ASK ───────────────────────────────────────────────────────────
// What we are raising and what it buys: three steps of paying businesses.

import { motion } from 'framer-motion';
import { K, FONTS, EASE } from '../tokens.js';
import { SlideChrome, Eyebrow, Headline, Rise, serifAccent, useTimeline } from '../parts.jsx';
import { play } from '../sound.js';
import { ASK, stageLadder, USE_OF_FUNDS, TRACTION_FACTS } from '../../data/facts.js';

const money = (n) => n >= 1e6 ? `$${(n / 1e6).toFixed(n % 1e6 ? 1 : 0)}M` : n >= 1000 ? `$${Math.round(n / 1000)}K` : `$${Math.round(n)}`;

export default function Ask({ index, total }) {
  const stages = stageLadder();
  useTimeline(stages.map((_, i) => [1500 + i * 600, () => play('tick', { gain: 0.24, rate: 1 + i * 0.1 })]).concat([[3600, () => play('resolve', { gain: 0.2 })]]));
  const steps = [{ label: 'Today', payingUsers: TRACTION_FACTS.paidUsers, mrrLow: TRACTION_FACTS.mrr, today: true }, ...stages];
  const maxH = 430;
  const h = (n) => 40 + (Math.log10(n) / Math.log10(4000)) * (maxH - 40);
  return (
    <div style={{ position: 'absolute', inset: 0, background: K.paper, color: K.text }}>
      <SlideChrome index={index} total={total} />
      <div style={{ position: 'absolute', left: 96, top: 170, width: 760 }}>
        <Eyebrow>The ask</Eyebrow>
        <Headline size={88}>From 5 businesses <span style={serifAccent(K.accent)}>to 4,000.</span></Headline>

        <div style={{ marginTop: 64, display: 'grid', gap: 34 }}>
          {[
            [money(ASK.grants), 'in grants', USE_OF_FUNDS.grants.goal, USE_OF_FUNDS.grants.items],
            [money(ASK.investment), 'pre-seed', USE_OF_FUNDS.investment.goal, null],
          ].map(([amt, kind, goal, items], i) => (
            <Rise key={kind} delay={0.7 + i * 0.3} style={{ borderTop: `2px solid ${K.text}`, paddingTop: 20 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
                <span style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 88, letterSpacing: '-0.045em', lineHeight: 1 }}>{amt}</span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 19, letterSpacing: '0.14em', textTransform: 'uppercase', color: K.mute }}>{kind}</span>
              </div>
              <div style={{ marginTop: 10, fontFamily: FONTS.body, fontSize: 26, color: K.mute }}>{goal}</div>
              {items && (
                <div style={{ marginTop: 14, display: 'flex', height: 12, borderRadius: 12, overflow: 'hidden', width: 640 }}>
                  {items.map((it, j) => <div key={it.label} title={it.label} style={{ width: `${it.pct}%`, background: K.blue, opacity: 1 - j * 0.3 }} />)}
                </div>
              )}
              {items && (
                <div style={{ marginTop: 10, display: 'flex', gap: 24, fontFamily: FONTS.mono, fontSize: 15, color: K.mute }}>
                  {items.map(it => <span key={it.label}>{it.pct}% {it.label.split(' (')[0].toLowerCase()}</span>)}
                </div>
              )}
            </Rise>
          ))}
        </div>
      </div>

      {/* Staircase of paying businesses */}
      <div style={{ position: 'absolute', left: 980, right: 96, bottom: 150, height: maxH + 140, display: 'flex', alignItems: 'flex-end', gap: 26 }}>
        {steps.map((s, i) => (
          <div key={s.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
            <Rise delay={1.4 + i * 0.6}>
              <div style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 58, letterSpacing: '-0.04em', lineHeight: 1 }}>{s.payingUsers.toLocaleString('en-CA')}</div>
              <div style={{ marginTop: 6, fontFamily: FONTS.mono, fontSize: 15, letterSpacing: '0.08em', color: K.mute }}>{money(s.mrrLow)}+/mo</div>
            </Rise>
            <motion.div initial={{ height: 0 }} animate={{ height: h(s.payingUsers) }} transition={{ delay: 1.3 + i * 0.6, duration: 0.9, ease: EASE }}
              style={{ marginTop: 16, borderRadius: '14px 14px 0 0', background: s.today ? K.text : K.blue, opacity: s.today ? 1 : 0.55 + i * 0.15 }} />
            <div style={{ marginTop: 14, fontFamily: FONTS.mono, fontSize: 16, letterSpacing: '0.14em', textTransform: 'uppercase', color: K.mute }}>{s.label}</div>
          </div>
        ))}
      </div>
      <Rise delay={3.6} style={{ position: 'absolute', left: 980, right: 96, bottom: 72, fontFamily: FONTS.mono, fontSize: 15, lineHeight: 1.5, color: K.mute }}>
        Paying businesses. Monthly revenue shown at today's Starter price; investment split is a draft.
      </Rise>
    </div>
  );
}
