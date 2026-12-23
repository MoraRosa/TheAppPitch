import { useState } from 'react';
import { useIsMobile } from '../hooks/useIsMobile.js';
import { useTheme } from '../context/ThemeContext.jsx';
import { generateBusinessPlanPDF, generateFinancialsPDF } from '../utils/generatePDF.js';
import { downloadDeckPDF, downloadDeckPPTX } from '../utils/deckExport.js';
import { DECK_LIST } from '../data/decks/index.js';
import PageHeader from '../components/PageHeader.jsx';

const IconDocument = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const IconPresentation = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);

const IconChart = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
    <line x1="2" y1="20" x2="22" y2="20"/>
  </svg>
);

const IconDownload = ({ size = 13, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const IconCheck = ({ size = 13, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const IconSpinner = ({ size = 13, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" style={{ animation: 'spin 0.8s linear infinite', transformOrigin: 'center' }}>
    <path d="M12 2a10 10 0 0 1 10 10"/>
  </svg>
);

// ─── DOWNLOAD REGISTRY ─────────────────────────────────────────────────────────
// Deck downloads come FROM the deck registry (data/decks/index.js), so adding a
// deck there adds it here with no edits to this page. Each page of a deck
// download is a picture of the real slide (utils/deckExport.js).
const deckDownloads = DECK_LIST.map((deck) => ({
  id: deck.id, title: deck.name, Icon: IconPresentation,
  desc: `${deck.slides.length} slides for ${deck.audience.toLowerCase()}, exactly as presented. The PowerPoint keeps the speaker notes.`,
  formats: [
    { id: `${deck.id}-pdf`, label: 'PDF', action: (theme) => downloadDeckPDF(theme, deck) },
    { id: `${deck.id}-pptx`, label: 'PowerPoint', action: (theme) => downloadDeckPPTX(theme, deck) },
  ],
}));

const DOWNLOADS = [
  ...deckDownloads,
  {
    id: 'plan', title: 'Business Plan', Icon: IconDocument,
    desc: 'The full business plan, made from the plan page.',
    formats: [{ id: 'plan-pdf', label: 'PDF', action: (theme) => generateBusinessPlanPDF(theme) }],
  },
  {
    id: 'financials', title: 'Financial Projections', Icon: IconChart,
    desc: 'Unit economics, growth stages and how the funding is used.',
    formats: [{ id: 'financials-pdf', label: 'PDF', action: (theme) => generateFinancialsPDF(theme) }],
  },
];

export default function DownloadsPage() {
  const { theme } = useTheme();
  const isMobile = useIsMobile();
  const pad = isMobile ? '20px' : theme.space.pagePadding;
  const t = theme.colors;
  const [loading, setLoading] = useState({});
  const [done, setDone] = useState({});

  const handleDownload = async (f) => {
    setLoading(l => ({ ...l, [f.id]: true }));
    setDone(d => ({ ...d, [f.id]: false }));
    try {
      await f.action(theme);
      setDone(d => ({ ...d, [f.id]: true }));
      setTimeout(() => setDone(d => ({ ...d, [f.id]: false })), 3000);
    } catch (err) {
      console.error('Download failed:', err);
    } finally {
      setLoading(l => ({ ...l, [f.id]: false }));
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: t.bg, paddingTop: theme.space.navHeight }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } .k-dl:hover:not(:disabled) { transform: translateY(-1px); } .k-dl { transition: transform .2s ease, background .2s ease; } .k-dl:focus-visible { outline: 3px solid ${t.accent}; outline-offset: 2px; }`}</style>

      <PageHeader eyebrow="Downloads" title="Take everything with you." lead="Every file is made in your browser from the site's own content, so it always matches what you see here." />

      <div style={{ padding: `8px ${pad} 72px`, display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: isMobile ? 14 : 20, maxWidth: 1080 }}>
        {DOWNLOADS.map((dl) => (
          <div key={dl.id} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: theme.space.radiusLg, padding: isMobile ? '24px 22px' : '30px 30px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ width: 44, height: 44, display: 'grid', placeItems: 'center', background: t.chartSoft, borderRadius: theme.space.radius }}>
              <dl.Icon size={20} color={t.chart} />
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontFamily: theme.fonts.display, fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', color: t.text, margin: '0 0 6px' }}>{dl.title}</h2>
              <p style={{ fontFamily: theme.fonts.body, fontSize: 15, color: t.textMuted, lineHeight: 1.6, margin: 0 }}>{dl.desc}</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {dl.formats.map((f, k) => {
                const isLoading = loading[f.id];
                const isDone = done[f.id];
                const primary = k === 0;
                return (
                  <button key={f.id} className="k-dl" onClick={() => handleDownload(f)} disabled={isLoading}
                    aria-label={`Download ${dl.title} as ${f.label}`}
                    style={{
                      background: isDone ? t.positive : primary ? t.text : 'transparent',
                      color: isDone || primary ? t.bg : t.text,
                      border: primary || isDone ? 'none' : `1px solid ${t.border}`,
                      padding: '12px 20px', borderRadius: 999, cursor: isLoading ? 'wait' : 'pointer',
                      fontFamily: theme.fonts.display, fontSize: 15, fontWeight: 800,
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                    }}>
                    {isLoading ? <><IconSpinner size={14} color="currentColor" /> Preparing…</>
                      : isDone ? <><IconCheck size={14} color="currentColor" /> Downloaded</>
                      : <><IconDownload size={14} color="currentColor" /> {f.label}</>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
