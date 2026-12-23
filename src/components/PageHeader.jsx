// ─── PAGE HEADER ──────────────────────────────────────────────────────────────
// The same opening on every page: a small label, a big Manrope headline and an
// optional line under it.

import { useTheme } from '../context/ThemeContext.jsx';
import { useIsMobile } from '../hooks/useIsMobile.js';

export default function PageHeader({ eyebrow, title, lead, children }) {
  const { theme } = useTheme();
  const t = theme.colors;
  const isMobile = useIsMobile();
  const pad = isMobile ? '20px' : theme.space.pagePadding;
  return (
    <header style={{ padding: isMobile ? `36px ${pad} 28px` : `64px ${pad} 40px` }}>
      {eyebrow && (
        <p style={{ fontFamily: theme.fonts.mono, fontSize: theme.type.monoSize, color: t.accent, letterSpacing: theme.type.monoTracking, textTransform: 'uppercase', margin: '0 0 12px' }}>
          {eyebrow}
        </p>
      )}
      <h1 style={{ fontFamily: theme.fonts.display, fontSize: isMobile ? 'clamp(32px, 9vw, 44px)' : 'clamp(40px, 4.6vw, 64px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.04, color: t.text, margin: 0, maxWidth: 980 }}>
        {title}
      </h1>
      {lead && (
        <p style={{ fontFamily: theme.fonts.body, fontSize: isMobile ? 16 : 18, color: t.textMuted, lineHeight: 1.6, margin: '14px 0 0', maxWidth: 620 }}>
          {lead}
        </p>
      )}
      {children}
    </header>
  );
}
