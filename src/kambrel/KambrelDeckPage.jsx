// ─── KAMBREL DECK PAGE ────────────────────────────────────────────────────────
// The deck's own page: a grid of slide previews and a Present button.
// Opening with ?slide=N in the address goes straight to that slide.

import { useMemo, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { usePitchControls } from '../hooks/usePitchControls.js';
import KambrelPresenter, { useDeckFonts } from './KambrelPresenter.jsx';
import Stage from './Stage.jsx';
import { K } from './tokens.js';
import { useTheme } from '../context/ThemeContext.jsx';
import { useIsMobile } from '../hooks/useIsMobile.js';
import { stillUrl } from '../utils/deckExport.js';

export default function KambrelDeckPage({ deck }) {
  useDeckFonts();
  const [params] = useSearchParams();
  const start = Math.max(0, (parseInt(params.get('slide'), 10) || 0) - 1);
  const slideMs = useMemo(() => deck.slides.map(s => s.autoMs), [deck]);
  const controls = usePitchControls(deck.slides.length, { deckId: deck.id, defaultAutoSlideMs: 15000, slideMs });

  // Deep link: /pitch/kambrel?slide=2 opens the presenter on slide 2.
  // ?auto=1 also starts auto-play (used to record the deck as a video).
  useMemo(() => { if (params.get('slide')) { controls.goTo(start); controls.enterFullscreen(); } }, []); // eslint-disable-line
  const autoStarted = useRef(false); // once only (React's dev mode runs effects twice)
  useEffect(() => {
    if (params.get('auto') && controls.isFullscreen && !autoStarted.current) { autoStarted.current = true; controls.toggleAutoPlay(); }
  }, [controls.isFullscreen]); // eslint-disable-line

  return (
    <>
      {controls.isFullscreen && <KambrelPresenter slides={deck.slides} controls={controls} startWithSound={!!params.get('sound')} />}
      {/* The preview grid is not drawn while presenting, so its slides never play sounds or use the CPU. */}
      {!controls.isFullscreen && <DeckGrid deck={deck} controls={controls} />}
    </>
  );
}

// The page around the deck follows the site theme (Day or Night); the slides keep their own look.
function DeckGrid({ deck, controls }) {
  const { theme } = useTheme();
  const t = theme.colors;
  const isMobile = useIsMobile();
  const pad = isMobile ? '20px' : theme.space.pagePadding;
  const present = (i) => { controls.goTo(i); controls.enterFullscreen(); };
  return (
    <div style={{ minHeight: '100vh', background: t.bg, color: t.text, padding: `calc(${theme.space.navHeight} + ${isMobile ? '28px' : '48px'}) ${pad} 64px` }}>
      <Link to="/pitch" style={{ fontFamily: theme.fonts.mono, fontSize: 12, letterSpacing: '0.14em', color: t.textMuted, textDecoration: 'none' }}>← ALL DECKS</Link>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'flex-end', flexDirection: isMobile ? 'column' : 'row', margin: '18px 0 36px', gap: 20 }}>
        <div>
          <p style={{ margin: '0 0 10px', fontFamily: theme.fonts.mono, fontSize: 12, letterSpacing: theme.type.monoTracking, textTransform: 'uppercase', color: t.accent }}>
            {deck.audience} · {deck.slides.length} slides
          </p>
          <h1 style={{ margin: 0, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: theme.type.displaySize, lineHeight: 1.02, letterSpacing: '-0.035em' }}>
            {deck.name}
          </h1>
        </div>
        <button onClick={() => present(0)} style={{ background: t.accentFill, color: t.onAccent, border: 'none', borderRadius: 999, padding: '16px 30px', fontFamily: theme.fonts.display, fontSize: 16, fontWeight: 800, cursor: 'pointer', boxShadow: `0 10px 24px ${t.accentSoft}` }}>
          Present ▶
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${isMobile ? '100%' : '400px'}, 1fr))`, gap: isMobile ? 14 : 24 }}>
        {deck.slides.map((s, i) => (
          <button key={s.id} onClick={() => present(i)}
            aria-label={`Present from slide ${i + 1}: ${s.beat}`}
            style={{ display: 'block', textAlign: 'left', border: 'none', padding: 0, cursor: 'pointer', background: 'none', color: t.text }}>
            <div style={{ position: 'relative', aspectRatio: '16 / 9', border: `1px solid ${t.border}`, borderRadius: 16, overflow: 'hidden', boxShadow: `0 8px 24px ${t.shadow}` }}>
              <Preview deck={deck} slide={s} i={i} />
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'baseline', marginTop: 10, fontFamily: theme.fonts.body, fontSize: 15 }}>
              <span style={{ fontFamily: theme.fonts.mono, fontSize: 12, color: t.textFaint }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontWeight: 500 }}>{s.beat}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// A picture of the slide (public/<deck.stills>/NN.jpg) keeps the page light;
// if the picture is missing, the live slide is drawn instead.
function Preview({ deck, slide, i }) {
  const [live, setLive] = useState(!deck.stills);
  if (live) {
    const S = slide.Component;
    return <Stage background={K.paper}><S index={i + 1} total={deck.slides.length} /></Stage>;
  }
  return <img src={stillUrl(deck, i)} alt="" loading="lazy" onError={() => setLive(true)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />;
}
