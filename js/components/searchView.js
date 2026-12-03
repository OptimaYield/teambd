// BANIk AI — /search Page with 7.6s 60fps Kinetic "B.ai" Block-Morphing Animation
import { ICONS } from '../../assets/icons.js';
import { RESEARCH_CARDS } from '../data/legalDocs.js';
import { openCorporateDrawer } from './corporateNav.js';

const MENU_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';
const TOP_SEARCHES = ['Alignment', 'Cybersecurity', 'Interpretability', 'Life sciences', 'Safeguards', 'Transparency'];
const PALETTE = ['#D97757', '#6E7F74', '#C8A96B', '#4A6FA5', '#7A6C8E', '#3D4852', '#8EA899', '#B58463'];

const SEARCH_INDEX = [
  ...RESEARCH_CARDS.map((c) => ({ title: c.title, cat: 'Research', date: c.date, route: '/company' })),
  { title: 'Alignment & Constitutional AI at BANIk', cat: 'Alignment', date: '2026', route: '/company' },
  { title: 'Cybersecurity & Frontier Red Team', cat: 'Cybersecurity', date: '2026', route: '/company' },
  { title: 'Mechanistic Interpretability Overview', cat: 'Interpretability', date: '2026', route: '/company' },
  { title: 'BANIk for Life Sciences & Research', cat: 'Life sciences', date: '2026', route: '/company' },
  { title: 'Safeguards & Responsible Scaling Policy', cat: 'Safeguards', date: '2026', route: '/legal/privacy-policy' },
  { title: 'Transparency & Privacy Policy', cat: 'Transparency', date: 'Sep 10, 2026', route: '/legal/privacy-policy' }
];

const BAI_GRID = [
  '11110000000000',
  '10001000000001',
  '10001000011000',
  '11110000000101',
  '10001000011101',
  '10001000100101',
  '11110010011101'
];

function startBaiBlockMovie(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const W = 320, H = 260;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  const targets = [];
  for (let r = 0; r < BAI_GRID.length; r++) {
    for (let c = 0; c < BAI_GRID[r].length; c++) {
      if (BAI_GRID[r][c] === '1') {
        const isAccent = (c === 6 && r === 6) || (c === 13 && r === 1);
        targets.push({ tx: 36 + c * 18.5, ty: 66 + r * 20, isAccent, colIdx: c });
      }
    }
  }

  const total = targets.length + 36;
  const blocks = Array.from({ length: total }, (_, i) => {
    const ring = (i % 4) + 1;
    const baseAngle = (i / total) * Math.PI * 2 + ring * 0.55;
    const radius = 26 + ring * 24;
    const t = targets[i] || null;
    return {
      ring, baseAngle, radius,
      tx: t ? t.tx : W / 2 + Math.cos(baseAngle) * (radius + 16),
      ty: t ? t.ty : H / 2 + Math.sin(baseAngle) * (radius + 8),
      isLetter: Boolean(t),
      isAccent: t ? t.isAccent : false,
      colIdx: t ? t.colIdx : i % 14,
      color: t && t.isAccent ? '#D97757' : PALETTE[i % PALETTE.length],
      delay: (i % 12) * 0.028
    };
  });
  const ease = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const LOOP_MS = 7600;
  const start = performance.now();

  const frame = (now) => {
    if (!canvas.isConnected) return;
    const elapsed = (now - start) % LOOP_MS;
    const tSec = elapsed / 1000;
    ctx.clearRect(0, 0, W, H);

    let morph = 0;
    if (tSec >= 1.5 && tSec < 3.4) morph = (tSec - 1.5) / 1.9;
    else if (tSec >= 3.4 && tSec < 5.9) morph = 1;
    else if (tSec >= 5.9 && tSec < 7.2) morph = 1 - (tSec - 5.9) / 1.3;

    const shimmerPos = tSec >= 3.6 && tSec <= 5.6 ? ((tSec - 3.6) / 2.0) * 16 - 1 : -99;

    for (const b of blocks) {
      const m = ease(Math.max(0, Math.min(1, (morph - b.delay) / (1 - b.delay))));
      const spin = tSec * (0.42 - b.ring * 0.05);
      const rx = W / 2 + Math.cos(b.baseAngle + spin) * b.radius;
      const ry = H / 2 + Math.sin(b.baseAngle + spin) * b.radius * 0.88;
      const x = rx + (b.tx - rx) * m;
      const y = ry + (b.ty - ry) * m;
      const w = b.isLetter ? 10 + 3.5 * m : 9;
      const h = b.isLetter ? 12 + 3.5 * m : 11;
      const alpha = b.isLetter ? 0.65 + 0.35 * m : 0.62 - 0.48 * m;
      const nearShimmer = b.isLetter && Math.abs(b.colIdx - shimmerPos) < 1.8;

      ctx.globalAlpha = Math.max(0.1, alpha);
      ctx.fillStyle = nearShimmer ? '#D97757' : (b.isLetter && m > 0.65 && !b.isAccent ? '#1F1E1C' : b.color);
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h / 2, w, h, 3);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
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

      <main class="landing-container" style="padding-top:8px;">
        <div id="sr-stage"></div>
        <div style="border-top:1px solid var(--border-subtle);padding-top:20px;">
          <div style="font-weight:600;font-size:15px;margin-bottom:14px;">Top searches</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            ${TOP_SEARCHES.map((t) => `
              <button data-top-q="${t}" style="padding:10px 12px;border-radius:999px;background:var(--bg-subtle);border:1px solid var(--border-subtle);font-size:14px;color:var(--text-secondary);">${t}</button>`).join('')}
          </div>
        </div>
      </main>
    </div>`;

  const renderStage = () => {
    const st = document.getElementById('sr-stage');
    if (!st) return;
    if (!q.trim()) {
      st.innerHTML = `<div style="display:flex;justify-content:center;padding:6px 0 18px;"><canvas id="bai-movie-canvas" style="width:320px;height:260px;display:block;"></canvas></div>`;
      startBaiBlockMovie(document.getElementById('bai-movie-canvas'));
      return;
    }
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
  inp.oninput = (e) => { q = e.target.value; renderStage(); };
  document.getElementById('sr-logo').onclick = () => navigate('/company');
  document.getElementById('sr-menu').onclick = () => openCorporateDrawer(navigate);
  document.getElementById('sr-clear').onclick = () => { if (q) { q = ''; inp.value = ''; renderStage(); inp.focus(); } else navigate('/company'); };
  container.querySelectorAll('[data-top-q]').forEach((b) => { b.onclick = () => { q = b.dataset.topQ; inp.value = q; renderStage(); }; });
}
