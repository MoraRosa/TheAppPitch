import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';
import { useIsMobile } from '../hooks/useIsMobile.js';
import { TRACTION } from '../data/config.js';
import { LAUNCH_DATE } from '../data/facts.js';
import { BRAND } from '../data/brand.js';
import BrandLogo from '../components/BrandLogo.jsx';

const EASE = [0.22, 1, 0.36, 1];
const launched = new Date(`${LAUNCH_DATE}T12:00:00`).toLocaleDateString('en-CA', { month: 'long', year: 'numeric' });

export default function HomePage() {
  const { theme } = useTheme();
  const t = theme.colors;
  const isMobile = useIsMobile();
  const pad = isMobile ? '20px' : theme.space.pagePadding;

  // The tagline, with its last two words in orange.
  const words = BRAND.tagline.split(' ');
  const lead = words.slice(0, -2).join(' ');
  const tail = words.slice(-2).join(' ');

  const stats = [
    { value: String(TRACTION.activeUsers), label: 'Businesses signed up' },
    { value: String(TRACTION.paidUsers), label: 'Paying customers, all met in person' },
    { value: `$${TRACTION.mrr}`, label: 'Monthly recurring revenue' },
    { value: launched, label: 'Launched', small: true },
  ];

  const btn = { textDecoration: 'none', padding: isMobile ? '13px 22px' : '15px 28px', borderRadius: 999, fontFamily: theme.fonts.display, fontSize: 16, fontWeight: 800, display: 'inline-block' };

  return (
    <div style={{ minHeight: '100vh', background: t.bg, paddingTop: theme.space.navHeight }}>
      <section style={{
        minHeight: isMobile ? 'auto' : `calc(78vh - ${theme.space.navHeight})`,
        padding: isMobile ? `44px ${pad} 40px` : `clamp(56px, 10vh, 120px) ${pad}`,
        display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.15fr 1fr', alignItems: 'center', gap: isMobile ? 32 : 48,
      }}>
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}
            style={{ fontFamily: theme.fonts.mono, fontSize: theme.type.monoSize, color: t.accent, letterSpacing: theme.type.monoTracking, textTransform: 'uppercase', margin: '0 0 22px' }}>
            Investor pitch · Calgary, Canada · {new Date().getFullYear()}
          </motion.p>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            style={{ fontFamily: theme.fonts.display, fontSize: isMobile ? 'clamp(36px, 10vw, 52px)' : theme.type.displaySize, fontWeight: 800, letterSpacing: '-0.04em', color: t.text, lineHeight: 1.02, margin: '0 0 26px', maxWidth: 760 }}>
            {lead} <span style={{ color: t.accentInk }}>{tail}.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
            style={{ fontFamily: theme.fonts.body, fontSize: isMobile ? 17 : 20, color: t.textMuted, lineHeight: 1.55, maxWidth: 580, margin: '0 0 36px' }}>
            {BRAND.name} runs the whole business for micro businesses: website, bookings, payments, shipping and customers, in one place and working from day one. No plugins, no integrations, no tech team.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <Link to="/pitch" style={{ ...btn, background: t.accentFill, color: t.onAccent, boxShadow: `0 10px 24px ${t.accentSoft}` }}>View the pitch decks</Link>
            <Link to="/plan" style={{ ...btn, background: t.surface, color: t.text, boxShadow: `inset 0 0 0 1px ${t.border}` }}>Business plan</Link>
            <Link to="/downloads" style={{ ...btn, color: t.textMuted, fontWeight: 700, padding: '15px 12px' }}>Downloads ↓</Link>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
          style={{ display: 'flex', justifyContent: isMobile ? 'flex-start' : 'center' }}>
          <BrandLogo width={isMobile ? 340 : 600} />
        </motion.div>
      </section>

      <section style={{ padding: `0 ${pad} ${isMobile ? '48px' : '88px'}` }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: isMobile ? 12 : 20 }}>
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.08, ease: EASE }}
              style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: theme.space.radiusLg, padding: isMobile ? '20px 18px' : '30px 30px' }}>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: stat.small ? (isMobile ? 22 : 30) : (isMobile ? 34 : 52), letterSpacing: '-0.03em', color: t.text, lineHeight: 1, marginBottom: 10, minHeight: isMobile ? 0 : 52, display: 'flex', alignItems: 'flex-end' }}>
                {stat.value}
              </div>
              <div style={{ fontFamily: theme.fonts.body, fontSize: isMobile ? 13 : 15, color: t.textMuted, lineHeight: 1.4 }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: 12, color: t.textFaint, letterSpacing: '0.06em', margin: '16px 0 0' }}>
          As of {new Date(`${TRACTION.asOf}T12:00:00`).toLocaleDateString('en-CA', { day: 'numeric', month: 'long', year: 'numeric' })}. Revenue is subscriptions only.
        </p>
      </section>
    </div>
  );
}
