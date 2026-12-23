// ─── FOOTER ───────────────────────────────────────────────────────────────────
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useIsMobile } from '../../hooks/useIsMobile.js';
import { FOUNDER } from '../../data/founder.js';
import { FOUNDER_INFO } from '../../data/config.js';
import { BRAND } from '../../data/brand.js';
import Wordmark from '../Wordmark.jsx';

export default function Footer() {
  const { theme } = useTheme();
  const t = theme.colors;
  const isMobile = useIsMobile();

  if (isMobile) {
    // Compact single-line footer on mobile
    return (
      <footer style={{
        borderTop: `1px solid ${t.border}`,
        background: t.bg,
        padding: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <Wordmark size={17} />
        <span style={{ fontFamily: theme.fonts.mono, fontSize: '11px', color: t.textFaint, letterSpacing: '0.1em' }}>
          © {new Date().getFullYear()} {FOUNDER.name}
        </span>
        <a href={FOUNDER_INFO.github} target="_blank" rel="noreferrer" style={{ fontFamily: theme.fonts.body, fontSize: '14px', fontWeight: 500, color: t.accent, textDecoration: 'none' }}>
          GitHub →
        </a>
      </footer>
    );
  }

  return (
    <footer style={{
      borderTop: `1px solid ${t.border}`,
      background: t.bg,
      padding: `36px ${theme.space.pagePadding}`,
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      alignItems: 'center',
      gap: '24px',
    }}>
      {/* Left */}
      <div>
        <Wordmark size={20} />
        <div style={{ fontFamily: theme.fonts.body, fontSize: '14px', color: t.textMuted, marginTop: '6px' }}>
          {BRAND.tagline}.
        </div>
      </div>

      {/* Center links */}
      <div style={{ display: 'flex', gap: '24px' }}>
        {[
          { to: '/pitch',      label: 'Pitch'       },
          { to: '/plan',       label: 'Plan'         },
          { to: '/financials', label: 'Financials'   },
          { to: '/downloads',  label: 'Downloads'    },
        ].map(({ to, label }) => (
          <Link key={to} to={to} style={{
            fontFamily: theme.fonts.body, fontSize: '14px', fontWeight: 500,
            color: t.textMuted, textDecoration: 'none',
            transition: 'color 0.15s',
          }}
            onMouseEnter={e => e.target.style.color = t.accent}
            onMouseLeave={e => e.target.style.color = t.textMuted}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Right */}
      <div style={{ textAlign: 'right' }}>
        <span style={{ fontFamily: theme.fonts.body, fontSize: '14px', color: t.textMuted }}>
          Built by {FOUNDER.name} ·{' '}
        </span>
        <a href={FOUNDER_INFO.github} target="_blank" rel="noreferrer" style={{ fontFamily: theme.fonts.body, fontSize: '14px', fontWeight: 500, color: t.accent, textDecoration: 'none' }}>
          GitHub →
        </a>
      </div>
    </footer>
  );
}
