import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DECK_LIST } from '../data/decks/index.js';
import { useTheme } from '../context/ThemeContext.jsx';
import { useIsMobile } from '../hooks/useIsMobile.js';
import { stillUrl } from '../utils/deckExport.js';

export default function PitchLandingPage() {
  const { theme } = useTheme();
  const t = theme.colors;
  const isMobile = useIsMobile();
  const pad = isMobile ? '20px' : theme.space.pagePadding;

  return (
    <div style={{ minHeight: '100vh', background: t.bg, paddingTop: theme.space.navHeight }}>
      <div style={{ padding: isMobile ? `36px ${pad} 8px` : `64px ${pad} 16px` }}>
        <p style={{ fontFamily: theme.fonts.mono, fontSize: theme.type.monoSize, color: t.accent, letterSpacing: theme.type.monoTracking, textTransform: 'uppercase', margin: '0 0 12px' }}>
          Pitch decks
        </p>
        <h1 style={{ fontFamily: theme.fonts.display, fontSize: theme.type.displaySize, fontWeight: 800, letterSpacing: '-0.04em', color: t.text, lineHeight: 1.02, margin: 0 }}>
          Pick a deck.
        </h1>
        <p style={{ fontFamily: theme.fonts.body, fontSize: isMobile ? 17 : 19, color: t.textMuted, margin: '14px 0 0', maxWidth: 560, lineHeight: 1.55 }}>
          One for investors, one for owners. Each one presents full screen, with or without auto play.
        </p>
      </div>

      <div style={{ padding: `32px ${pad} 72px`, display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: isMobile ? 20 : 28, maxWidth: 1400 }}>
        {DECK_LIST.map((deck, i) => (
          <motion.div key={deck.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.45 }}>
            <Link to={`/pitch/${deck.id}`} className="k-card" style={{
              display: 'block', textDecoration: 'none', color: t.text,
              background: t.surface, border: `1px solid ${t.border}`, borderRadius: theme.space.radiusLg,
              overflow: 'hidden', boxShadow: `0 10px 30px ${t.shadow}`,
            }}>
              <div style={{ aspectRatio: '16 / 9', background: t.bgAlt, borderBottom: `1px solid ${t.border}` }}>
                <img src={stillUrl(deck, 0)} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              </div>
              <div style={{ padding: isMobile ? '20px 20px 22px' : '26px 30px 30px' }}>
                <p style={{ fontFamily: theme.fonts.mono, fontSize: 12, color: t.accent, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 10px' }}>
                  {deck.audience} · {deck.slides.length} slides
                </p>
                <h2 style={{ fontFamily: theme.fonts.display, fontSize: theme.type.headSize, fontWeight: 800, letterSpacing: '-0.03em', margin: '0 0 8px' }}>
                  {deck.name}
                </h2>
                <p style={{ fontFamily: theme.fonts.body, fontSize: 16, color: t.textMuted, lineHeight: 1.55, margin: 0 }}>
                  {deck.tagline}
                </p>
                <span style={{ display: 'inline-block', marginTop: 20, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 15, color: t.onAccent, background: t.accentFill, borderRadius: 999, padding: '10px 18px' }}>
                  Open deck →
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      <style>{`.k-card { transition: transform .25s cubic-bezier(.22,1,.36,1), box-shadow .25s ease; } .k-card:hover { transform: translateY(-4px); } .k-card:focus-visible { outline: 3px solid ${t.accent}; outline-offset: 3px; }`}</style>
    </div>
  );
}
