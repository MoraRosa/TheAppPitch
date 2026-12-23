// ─── KAMBREL PRESENTER ────────────────────────────────────────────────────────
// Real full screen (the browser's own, like a video player), slides scaled to
// fit, calm crossfades. Keys: → / Space next, ← back, A auto-play, S sound,
// F full screen, N speaker notes, Esc leave. Controls fade when the mouse is still.
// Auto-play turns sound on: the slides' soft pings and ticks play with it.

import { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Stage from './Stage.jsx';
import { K, FONTS } from './tokens.js';
import { setSoundOn } from './sound.js';

export function useDeckFonts() {
  useEffect(() => {
    if (document.getElementById('kambrel-fonts')) return;
    const l = document.createElement('link');
    l.id = 'kambrel-fonts'; l.rel = 'stylesheet'; l.href = FONTS.url;
    document.head.appendChild(l);
  }, []);
}

export default function KambrelPresenter({ slides, controls, startWithSound = false }) {
  useDeckFonts();
  const slide = slides[controls.current];
  const [idle, setIdle] = useState(false);
  const [notes, setNotes] = useState(false);
  const [sound, setSound] = useState(startWithSound);
  const idleTimer = useRef(null);

  useEffect(() => { setSoundOn(sound); }, [sound]);
  useEffect(() => () => setSoundOn(false), []);
  // Auto-play is the full presentation: it brings the sound with it.
  useEffect(() => { if (controls.isAutoPlay) setSound(true); }, [controls.isAutoPlay]);

  // Browser full screen on open; leaving browser full screen closes the presenter.
  useEffect(() => {
    const el = document.documentElement;
    if (el.requestFullscreen && !document.fullscreenElement) el.requestFullscreen().catch(() => {});
    const onChange = () => { if (!document.fullscreenElement) controls.exitFullscreen(); };
    document.addEventListener('fullscreenchange', onChange);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.body.style.overflow = '';
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'f' || e.key === 'F') {
        if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.();
      }
      if (e.key === 'n' || e.key === 'N') setNotes(v => !v);
      if (e.key === 's' || e.key === 'S') setSound(v => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const wake = () => {
    setIdle(false);
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setIdle(true), 2200);
  };
  useEffect(() => { wake(); return () => clearTimeout(idleTimer.current); }, []);

  const S = slide.Component;
  const btn = { background: K.white, color: K.text, border: `1px solid ${K.line}`, borderRadius: 999, padding: '10px 18px', fontFamily: FONTS.mono, fontSize: 12, letterSpacing: '0.12em', cursor: 'pointer', boxShadow: '0 6px 20px rgba(17,18,21,0.08)' };

  return (
    <div onMouseMove={wake} style={{ position: 'fixed', inset: 0, zIndex: 2000, background: K.paper, cursor: idle ? 'none' : 'default' }}>
      <AnimatePresence mode="wait">
        <motion.div key={slide.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}
          style={{ position: 'absolute', inset: 0 }}>
          <Stage background={K.paper}>
            <S index={controls.current + 1} total={slides.length} />
          </Stage>
        </motion.div>
      </AnimatePresence>

      {/* Thin progress line, always visible but quiet */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 3, background: K.line }}>
        <div style={{ height: '100%', width: `${controls.progress}%`, background: K.accent, transition: 'width 0.5s ease' }} />
      </div>

      <div style={{ position: 'absolute', left: '50%', bottom: 24, transform: 'translateX(-50%)', display: 'flex', gap: 10, opacity: idle ? 0 : 1, transition: 'opacity 0.4s ease' }}>
        <button style={btn} onClick={controls.prev} aria-label="Previous slide">←</button>
        <button style={btn} onClick={controls.toggleAutoPlay} aria-pressed={controls.isAutoPlay}>{controls.isAutoPlay ? 'Pause' : 'Auto'}</button>
        <button style={btn} onClick={() => setSound(v => !v)} aria-pressed={sound}>{sound ? 'Sound on' : 'Sound off'}</button>
        <button style={btn} onClick={() => setNotes(v => !v)} aria-pressed={notes}>Notes</button>
        <button style={btn} onClick={controls.exitFullscreen}>Exit</button>
        <button style={btn} onClick={controls.next} aria-label="Next slide">→</button>
      </div>

      {notes && slide.notes && (
        <div role="note" style={{ position: 'absolute', left: 24, right: 24, bottom: 80, maxWidth: 900, margin: '0 auto', background: K.text, color: K.paper, borderRadius: 14, padding: '16px 20px', fontFamily: FONTS.body, fontSize: 18, lineHeight: 1.5 }}>
          {slide.notes}
        </div>
      )}
    </div>
  );
}
