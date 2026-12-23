// ─── NAV ──────────────────────────────────────────────────────────────────────
// Desktop: wordmark, page links, Day/Night switch.
// Mobile: wordmark + switch only (the bottom nav handles pages).

import { NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useIsMobile } from '../../hooks/useIsMobile.js';
import { BRAND } from '../../data/brand.js';
import Wordmark from '../Wordmark.jsx';

const DESKTOP_LINKS = [
  { to: '/',            label: 'Home'          },
  { to: '/about',       label: 'About'         },
  { to: '/pitch',       label: 'Pitch Deck'    },
  { to: '/plan',        label: 'Business Plan' },
  { to: '/financials',  label: 'Financials'    },
  { to: '/downloads',   label: 'Downloads'     },
];

const Sun = ({ color }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = ({ color }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export function ModeSwitch() {
  const { theme, setThemeId } = useTheme();
  const t = theme.colors;
  const night = !theme.isLight;
  return (
    <button
      onClick={() => setThemeId(night ? 'kambrel' : 'kambrelNight')}
      aria-label={night ? 'Switch to Day' : 'Switch to Night'}
      title={night ? 'Day' : 'Night'}
      style={{
        width: 40, height: 40, borderRadius: 999, cursor: 'pointer',
        display: 'grid', placeItems: 'center',
        background: t.surface, border: `1px solid ${t.border}`,
        transition: 'background 0.3s ease',
      }}>
      {night ? <Sun color={t.text} /> : <Moon color={t.text} />}
    </button>
  );
}

export default function Nav() {
  const { theme } = useTheme();
  const t = theme.colors;
  const isMobile = useIsMobile();

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      height: theme.space.navHeight,
      background: theme.isLight ? 'rgba(255,244,227,0.88)' : 'rgba(16,26,52,0.88)',
      backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
      borderBottom: `1px solid ${t.border}`,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: `0 ${isMobile ? '16px' : theme.space.pagePadding}`,
      zIndex: 100,
      transition: 'background 0.4s ease',
    }}>
      <NavLink to="/" aria-label={`${BRAND.name} home`} style={{ textDecoration: 'none' }}>
        <Wordmark size={isMobile ? 22 : 24} />
      </NavLink>

      {!isMobile && (
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {DESKTOP_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
              textDecoration: 'none',
              fontFamily: theme.fonts.body, fontSize: 15, fontWeight: 500,
              color: isActive ? t.text : t.textMuted,
              background: isActive ? t.surface : 'transparent',
              boxShadow: isActive ? `inset 0 0 0 1px ${t.border}` : 'none',
              padding: '8px 14px', borderRadius: 999,
              transition: 'color 0.2s ease, background 0.2s ease',
            })}>
              {label}
            </NavLink>
          ))}
        </div>
      )}

      <ModeSwitch />
    </nav>
  );
}
