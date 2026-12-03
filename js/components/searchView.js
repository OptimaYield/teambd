// BANIk AI — 1:1 /search Page (Radial Mosaic + Top Searches Pills + Live Filter)
import { ICONS } from '../../assets/icons.js';
import { RESEARCH_CARDS } from '../data/legalDocs.js';
import { openCorporateDrawer } from './corporateNav.js';

const MENU_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';
const TOP_SEARCHES = ['Alignment', 'Cybersecurity', 'Interpretability', 'Life sciences', 'Safeguards', 'Transparency'];
const MOSAIC_COLORS = ['#6E7F74', '#C8A96B', '#4A6FA5', '#D97757', '#7A6C8E', '#8EA899', '#3D4852', '#B58463', '#52796F', '#9A8C98'];

const SEARCH_INDEX = [
  ...RESEARCH_CARDS.map((c) => ({ title: c.title, cat: 'Research', date: c.date, route: '/company' })),
  { title: 'Alignment & Constitutional AI at BANIk', cat: 'Alignment', date: '2026', route: '/company' },
  { title: 'Cybersecurity & Frontier Red Team', cat: 'Cybersecurity', date: '2026', route: '/company' },
  { title: 'Mechanistic Interpretability Overview', cat: 'Interpretability', date: '2026', route: '/company' },
  { title: 'BANIk for Life Sciences & Research', cat: 'Life sciences', date: '2026', route: '/company' },
  { title: 'Safeguards & Responsible Scaling Policy', cat: 'Safeguards', date: '2026', route: '/legal/privacy-policy' },
  { title: 'Transparency & Privacy Policy', cat: 'Transparency', date: 'Sep 10, 2026', route: '/legal/privacy-policy' }
];

function buildRadialMosaic() {
  const dots = [];
  for (let ring = 1; ring <= 4; ring++) {
    const count = ring * 8;
    const radius = ring * 34;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + ring * 0.35;
      const x = 150 + Math.cos(ang) * radius;
      const y = 140 + Math.sin(ang) * radius * 0.92;
      const col = MOSAIC_COLORS[(i + ring * 3) % MOSAIC_COLORS.length];
      dots.push(`<span style="position:absolute;left:${x}px;top:${y}px;width:9px;height:12px;border-radius:2px;background:${col};opacity:${0.45 + ((i % 5) * 0.11)};"></span>`);
    }
  }
  return `<div style="position:relative;width:310px;height:290px;margin:14px auto 22px;">${dots.join('')}</div>`;
}

export function renderSearchView(container, navigate) {
  let q = '';

  container.innerHTML = `
    <div class="hub-page">
      <header class="legal-topbar" style="gap:8px;border-bottom:none;">
        <button id="sr-logo">${ICONS.monogram('var(--text-primary)', 24)}</button>
        <div style="flex:1;display:flex;align-items:center;gap:8px;padding:7px 12px;background:var(--bg-surface);border:2px solid #4F86C6;border-radius:10px;">
          <span style="color:var(--text-muted);display:inline-flex;">${ICONS.search}</span>
          <input id="sr-input" placeholder="Enter search..." style="width:100%;border:none;outline:none;background:transparent;font-size:15px;" />
        </div>
        <button id="sr-clear" style="width:34px;height:34px;border-radius:9px;background:#141413;color:#FFF;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${ICONS.close}</button>
        <button id="sr-menu" class="icon-btn" style="background:var(--bg-subtle);">${MENU_SVG}</button>
      </header>

      <main class="landing-container" style="padding-top:10px;">
        <div id="sr-stage"></div>
        <div style="border-top:1px solid var(--border-subtle);padding-top:20px;">
          <div style="font-weight:600;font-size:15px;margin-bottom:14px;">Top searches</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            ${TOP_SEARCHES.map((t) => `
              <button data-top-q="${t}" style="padding:10px 12px;border-radius:999px;background:var(--bg-subtle);border:1px solid var(--border-subtle);font-size:14px;color:var(--text-secondary);">
                ${t}
              </button>`).join('')}
          </div>
        </div>
      </main>
    </div>`;

  const renderStage = () => {
    const st = document.getElementById('sr-stage');
    if (!st) return;
    if (!q.trim()) { st.innerHTML = buildRadialMosaic(); return; }
    const hits = SEARCH_INDEX.filter((x) => (x.title + ' ' + x.cat).toLowerCase().includes(q.toLowerCase()));
    st.innerHTML = hits.length
      ? `<div style="display:flex;flex-direction:column;gap:10px;margin:12px 0 24px;">
          ${hits.map((h) => `
            <button data-sr-go="${h.route}" class="landing-card" style="margin:0;padding:14px 16px;text-align:left;">
              <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px;">${h.cat} &middot; ${h.date}</div>
              <div style="font-weight:500;font-size:15px;">${h.title}</div>
            </button>`).join('')}
        </div>`
      : `<div style="padding:40px 10px;text-align:center;color:var(--text-muted);font-size:14.5px;">No results found for "${q}"</div>`;
    st.querySelectorAll('[data-sr-go]').forEach((b) => { b.onclick = () => navigate(b.dataset.srGo); });
  };

  renderStage();
  const inp = document.getElementById('sr-input');
  inp.focus();
  inp.oninput = (e) => { q = e.target.value; renderStage(); };
  document.getElementById('sr-logo').onclick = () => navigate('/company');
  document.getElementById('sr-menu').onclick = () => openCorporateDrawer(navigate, false);
  document.getElementById('sr-clear').onclick = () => { if (q) { q = ''; inp.value = ''; renderStage(); inp.focus(); } else navigate('/company'); };
  container.querySelectorAll('[data-top-q]').forEach((b) => {
    b.onclick = () => { q = b.dataset.topQ; inp.value = q; renderStage(); };
  });
}
