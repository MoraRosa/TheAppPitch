// ─── STAGE ────────────────────────────────────────────────────────────────────
// Draws a slide on a fixed 1920 x 1080 canvas and scales it to fit whatever box
// it sits in, so text and visuals keep the same proportions on any screen.

import { useLayoutEffect, useRef, useState } from 'react';
import { STAGE } from './tokens.js';

export default function Stage({ children, background = '#000' }) {
  const box = useRef(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      setScale(Math.min(width / STAGE.w, height / STAGE.h));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} style={{ position: 'absolute', inset: 0, background, overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        width: STAGE.w, height: STAGE.h,
        transform: `translate(-50%, -50%) scale(${scale})`,
        transformOrigin: 'center center',
      }}>
        {children}
      </div>
    </div>
  );
}
