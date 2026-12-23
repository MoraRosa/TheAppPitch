// ─── CLIENT-SIDE PDF GENERATOR ────────────────────────────────────────────────
// The business plan and financial projections, drawn in the site theme's colours.

import jsPDF from 'jspdf';
import { PLAN_SECTIONS } from '../data/plan.js';
import { MILESTONES, UNIT_ECONOMICS, FUNDING_BREAKDOWN_SMALL, COMPETITOR_COST_STACK, MERCHANT_GROWTH } from '../data/financials.js';
import { FOUNDER } from '../data/founder.js';
import { COMPANY, COMPETITORS, FOUNDER_INFO, FUNDING, TRACTION, STAGES, MARKET } from '../data/config.js';
import { PRODUCT } from '../data/facts.js';

// Page colour that see-through theme colours (rgba borders) are blended onto.
let PAGE_BG = [255, 255, 255];
const setPageBg = (theme) => { PAGE_BG = hexToRgb(theme.colors.bg); };

// Theme colour (hex, or rgba) to an [r, g, b] jsPDF can draw with.
function hexToRgb(color) {
  const v = color || '#888888';
  const m = v.match(/^rgba?\(([^)]+)\)/);
  if (m) {
    const [r, g, b, a = 1] = m[1].split(',').map(Number);
    return [r, g, b].map((x, i) => Math.round(x * a + PAGE_BG[i] * (1 - a)));
  }
  const c = v.replace('#', '');
  return [parseInt(c.slice(0,2),16), parseInt(c.slice(2,4),16), parseInt(c.slice(4,6),16)];
}

// Splits a brand name across two lines for the big cover-page wordmark.
// Splits at the first space if there is one ("Peak Enterprise" → "Peak" / "Enterprise"),
// otherwise at the midpoint ("Peak Enterprise" → "The" / "App"). No hardcoded name.
function splitBrandName(name) {
  const spaceIdx = name.indexOf(' ');
  if (spaceIdx > -1) return [name.slice(0, spaceIdx), name.slice(spaceIdx + 1)];
  const mid = Math.ceil(name.length / 2);
  return [name.slice(0, mid), name.slice(mid)];
}

function accentRule(doc, x, y, theme) {
  doc.setDrawColor(...hexToRgb(theme.colors.accent));
  doc.setLineWidth(0.7);
  doc.line(x, y, x + 28, y);
  doc.setLineWidth(0.2);
}

function pageFooter(doc, num, total, theme) {
  const y = 195;
  doc.setDrawColor(...hexToRgb(theme.colors.border));
  doc.line(8, y, 289, y);
  doc.setFontSize(6.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...hexToRgb(theme.colors.textFaint));
  doc.text(`${COMPANY.name.toUpperCase()} — INVESTOR PITCH`, 10, y + 4);
  doc.text(`${num} / ${total}`, 287, y + 4, { align: 'right' });
}

// ── Right-side visual renderers for PDF ───────────────────────────────────────

function coverMeta() {
  const now = new Date();
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return {
    long:  `Generated ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`,
    short: `${months[now.getMonth()].toUpperCase()} ${now.getFullYear()}`,
    file:  `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`,
  };
}

// Cover page in the Kambrel look.
function drawCoverBold(doc, theme, meta) {
  const t = theme.colors;
  const W = 210, H = 297;

  // Full page background
  doc.setFillColor(...hexToRgb(t.bg));
  doc.rect(0, 0, W, H, 'F');

  // Deep Midnight band with the name, an orange rule, then the details on the page colour.
  const blockH = H * 0.4;
  doc.setFillColor(...hexToRgb(t.bgDeep));
  doc.rect(0, 0, W, blockH, 'F');
  doc.setFillColor(...hexToRgb(t.accentFill));
  doc.rect(0, blockH, W, 2.5, 'F');

  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...hexToRgb(t.accentFill));
  doc.text('BUSINESS PLAN', 14, 20);

  doc.setFontSize(54);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 244, 227);
  doc.text(COMPANY.name, 14, blockH - 26);
  doc.setFontSize(13);
  doc.setFont('helvetica', 'normal');
  doc.text(`${COMPANY.tagline}.`, 14, blockH - 14);

  const by = blockH + 22;
  doc.setFontSize(7.5);
  doc.setTextColor(...hexToRgb(t.textMuted));
  doc.text(`${FOUNDER_INFO.name}  ·  ${FOUNDER_INFO.title}`, 14, by);
  doc.text(`${COMPANY.location}`, 14, by + 7);
  doc.text(`${COMPANY.url}  ·  Founded ${COMPANY.founded}`, 14, by + 14);

  const sy = by + 34;
  doc.setDrawColor(...hexToRgb(t.border));
  doc.setLineWidth(0.3);
  doc.line(14, sy - 4, 196, sy - 4);
  [
    [`${TRACTION.activeUsers}`, 'BUSINESSES SIGNED UP'],
    [`${TRACTION.paidUsers}`, 'PAYING CUSTOMERS'],
    [`$${TRACTION.mrr}`, 'MONTHLY RECURRING REVENUE'],
  ].forEach(([val, label], i) => {
    const sx = 14 + i * 62;
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...hexToRgb(t.text));
    doc.text(val, sx, sy + 10);
    doc.setFontSize(6.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...hexToRgb(t.accent));
    doc.text(label, sx, sy + 17);
  });
  doc.line(14, sy + 23, 196, sy + 23);

  // Shared footer
  const footY = H - 13;
  doc.setDrawColor(...hexToRgb(t.border));
  doc.setLineWidth(0.3);
  doc.line(14, footY, 196, footY);
  doc.setFontSize(6);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...hexToRgb(t.textFaint || t.textMuted));
  doc.text(`${COMPANY.name.toUpperCase()}  ·  BUSINESS PLAN`, 14, footY + 5);
  doc.text(meta.long.toUpperCase(), 196, footY + 5, { align: 'right' });
}


export async function generateBusinessPlanPDF(theme) {
  setPageBg(theme);
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const t = theme.colors;
  const total = PLAN_SECTIONS.length + 1;
  const meta = coverMeta();

  drawCoverBold(doc, theme, meta);

  // Page number on cover
  doc.setFontSize(6);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...hexToRgb(t.textFaint || t.textMuted));
  doc.text(`1 / ${total}`, 196, 284, { align: 'right' });

  // Sections
  PLAN_SECTIONS.forEach((section, idx) => {
    doc.addPage();
    doc.setFillColor(...hexToRgb(t.bg));
    doc.rect(0, 0, 210, 297, 'F');
    doc.setFillColor(...hexToRgb(t.accent));
    doc.rect(0, 0, 210, 2, 'F');

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...hexToRgb(t.accent));
    doc.text(section.number, 14, 18);

    doc.setFontSize(17);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...hexToRgb(t.text));
    doc.text(section.title, 14, 28);

    accentRule(doc, 14, 34, theme);

    let y = 44;

    const addPageIfNeeded = () => {
      if (y > 270) {
        doc.addPage();
        doc.setFillColor(...hexToRgb(t.bg));
        doc.rect(0, 0, 210, 297, 'F');
        y = 20;
      }
    };

    const writePara = (text, fontSize = 9.5, color = t.textMuted, bold = false) => {
      addPageIfNeeded();
      doc.setFontSize(fontSize);
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      doc.setTextColor(...hexToRgb(color));
      const lines = doc.splitTextToSize((text || '').trim(), 182);
      lines.forEach(line => {
        addPageIfNeeded();
        doc.text(line, 14, y);
        y += fontSize * 0.55;
      });
      y += 3;
    };

    if (section.blocks) {
      section.blocks.forEach(block => {
        if (block.type === 'text') {
          writePara(block.text);
        } else if (block.type === 'label') {
          y += 2;
          writePara(block.text.toUpperCase(), 7, t.accent, false);
          y += 1;
        } else if (block.type === 'callout') {
          y += 2;
          doc.setDrawColor(...hexToRgb(t.accent));
          doc.setLineWidth(0.5);
          doc.line(14, y - 2, 14, y + 14);
          writePara(block.text, 9.5, t.text, false);
          y += 2;
        } else if (block.type === 'bullets') {
          block.items.forEach(item => {
            addPageIfNeeded();
            doc.setFontSize(9);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(...hexToRgb(t.accent));
            doc.text('—', 14, y);
            doc.setTextColor(...hexToRgb(t.textMuted));
            const lines = doc.splitTextToSize(item, 170);
            lines.forEach((line, li) => {
              doc.text(line, 22, y + li * 5);
            });
            y += lines.length * 5 + 2;
          });
        } else if (block.type === 'weakness') {
          y += 2;
          writePara(block.title, 10, t.text, true);
          writePara('Challenge: ' + block.challenge, 8.5, t.textMuted);
          writePara('Mitigation: ' + block.mitigation, 8.5, t.textMuted);
          y += 2;
        } else if (block.type === 'swot') {
          const quads = [
            { label: 'Strengths',     items: block.strengths },
            { label: 'Weaknesses',    items: block.weaknesses },
            { label: 'Opportunities', items: block.opportunities },
            { label: 'Threats',       items: block.threats },
          ];
          quads.forEach(q => {
            y += 2;
            writePara(q.label.toUpperCase(), 7, t.accent);
            q.items.forEach(item => writePara('— ' + item, 8.5, t.textMuted));
          });
        } else if (block.type === 'placeholder') {
          y += 2;
          doc.setFontSize(8);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(...hexToRgb(t.textFaint));
          const lines = doc.splitTextToSize('⏳ ' + block.text, 182);
          lines.forEach(line => { doc.text(line, 14, y); y += 4.5; });
          y += 2;
        }
      });
    } else if (section.content) {
      doc.setFontSize(9.5);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...hexToRgb(t.textMuted));
      section.content.split('\n\n').forEach(para => {
        writePara(para);
      });
    }

    // Footer
    doc.setDrawColor(...hexToRgb(t.border));
    doc.line(14, 284, 196, 284);
    doc.setFontSize(6.5);
    doc.setTextColor(...hexToRgb(t.textFaint));
    doc.text(`${COMPANY.name.toUpperCase()} · BUSINESS PLAN`, 14, 289);
    doc.text(`${idx + 2} / ${total}`, 196, 289, { align: 'right' });
  });

  doc.save(`${COMPANY.name.toLowerCase().replace(/\s+/g, '-')}-business-plan-${meta.file}.pdf`);
}

// ── FINANCIALS PDF ────────────────────────────────────────────────────────────
export async function generateFinancialsPDF(theme) {
  setPageBg(theme);
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const t = theme.colors;

  doc.setFillColor(...hexToRgb(t.bg));
  doc.rect(0, 0, 210, 297, 'F');
  doc.setFillColor(...hexToRgb(t.accent));
  doc.rect(0, 0, 210, 3, 'F');

  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...hexToRgb(t.accent));
  doc.text(`${COMPANY.name.toUpperCase()} — FINANCIAL PROJECTIONS`, 14, 18);

  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...hexToRgb(t.text));
  doc.text('Financial Summary', 14, 34);

  accentRule(doc, 14, 40, theme);

  // Unit economics
  doc.setFontSize(8);
  doc.setTextColor(...hexToRgb(t.accent));
  doc.text('UNIT ECONOMICS', 14, 52);

  const ueRows = [
    ['ARPU / month (modelled)', `$${UNIT_ECONOMICS.arpu}`],
    ['Monthly Churn', `${UNIT_ECONOMICS.monthlyChurn * 100}%`],
    ['Lifetime Value', `$${UNIT_ECONOMICS.ltv.toLocaleString()}`],
    ['Customer Acquisition Cost', UNIT_ECONOMICS.cac == null ? 'Not yet measured' : `$${UNIT_ECONOMICS.cac}`],
    ['LTV : CAC', UNIT_ECONOMICS.ltvCacRatio == null ? 'Target 3:1+' : `${UNIT_ECONOMICS.ltvCacRatio}×`],
    ['Payback Period', UNIT_ECONOMICS.paybackMonths == null ? 'Target under 12 months' : `${UNIT_ECONOMICS.paybackMonths} months`],
  ];

  let y = 60;
  ueRows.forEach(([label, val]) => {
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...hexToRgb(t.textMuted));
    doc.text(label, 14, y);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...hexToRgb(t.text));
    doc.text(val, 130, y);
    doc.setDrawColor(...hexToRgb(t.border));
    doc.line(14, y + 2, 196, y + 2);
    y += 9;
  });

  // Milestones
  y += 8;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...hexToRgb(t.accent));
  doc.text('GROWTH STAGES (PAYING MERCHANTS, MODELLED)', 14, y);
  y += 8;

  MILESTONES.forEach(m => {
    doc.setFillColor(...hexToRgb(t.bgAlt || '#EDE7D9'));
    doc.rect(14, y - 4, 182, 18, 'F');
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...hexToRgb(t.text));
    doc.text(m.label, 20, y + 2);
    doc.setFontSize(9);
    doc.setTextColor(...hexToRgb(t.accent));
    doc.text(`${m.merchants} merchants · $${m.arr.toLocaleString()} ARR`, 20, y + 8);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...hexToRgb(t.textMuted));
    doc.text(m.note, 130, y + 5);
    y += 24;
  });

  doc.setDrawColor(...hexToRgb(t.border));
  doc.line(14, 284, 196, 284);
  doc.setFontSize(6.5);
  doc.setTextColor(...hexToRgb(t.textFaint));
  doc.text(`${COMPANY.name.toUpperCase()} · FINANCIAL PROJECTIONS`, 14, 289);
  doc.text('1 / 1', 196, 289, { align: 'right' });

  const { file: finDateStr } = coverMeta();
  doc.save(`${COMPANY.name.toLowerCase().replace(/\s+/g, '-')}-financials-${finDateStr}.pdf`);
}
