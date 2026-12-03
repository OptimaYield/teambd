// BANIk AI — 1:1 Legal Center Reader (Privacy Policy + Consumer Terms + Scroll-Spy)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { LEGAL_SECTIONS, LEGAL_BASES_TABLE, DARK_FOOTER_GROUPS } from '../data/legalDocs.js';
import { renderCorporateHeaderHtml, bindCorporateHeader } from './corporateNav.js';

export function renderLegalReader(container, navigate) {
  const isTerms = window.location.pathname.includes('terms');
  const docTitle = isTerms ? 'Consumer Terms of Service' : 'Privacy Policy';
  const docDate = isTerms ? 'Oct 8, 2025' : 'Sep 10, 2026';
  const docType = isTerms ? 'Terms' : 'Policy';

  let activeSec = LEGAL_SECTIONS[0];
  let langIdx = 0;
  const langs = ['English', 'বাংলা (Bangla)', 'Español', 'Français'];

  const renderSectionHtml = (s) => {
    const subsHtml = s.subs ? s.subs.map((sub) => `
      <div id="sec-${sub.id}" style="margin:18px 0 12px;">
        <h3 style="font-family:var(--font-sans);font-size:16px;font-weight:600;margin:0 0 6px;">${sub.title}</h3>
        <p style="margin:0;color:var(--text-secondary);font-size:15px;">BANIk processes ${sub.title.toLowerCase()} strictly under transparent safeguards and user controls.</p>
      </div>`).join('') : '';

    const tableHtml = s.num === '10' ? `
      <div style="overflow-x:auto;margin-top:16px;border:1px solid var(--border-subtle);border-radius:14px;background:var(--bg-subtle);">
        <table style="width:100%;min-width:500px;border-collapse:collapse;font-family:var(--font-sans);font-size:13.5px;text-align:left;">
          <thead>
            <tr style="border-bottom:1px solid var(--border-subtle);color:var(--text-muted);">
              <th style="padding:12px 14px;font-weight:500;width:46%;">Purpose</th>
              <th style="padding:12px 14px;font-weight:500;">Type of Data</th>
            </tr>
          </thead>
          <tbody>
            ${LEGAL_BASES_TABLE.map((row) => `
              <tr style="border-bottom:1px solid var(--border-subtle);vertical-align:top;">
                <td style="padding:14px;color:var(--text-primary);line-height:1.45;">${row.purpose}</td>
                <td style="padding:14px;color:var(--text-secondary);">
                  <ul style="margin:0;padding-left:16px;display:flex;flex-direction:column;gap:4px;">
                    ${row.types.map((t) => `<li>${t}</li>`).join('')}
                  </ul>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>` : '';

    return `
      <section id="sec-${s.num}" data-sec-num="${s.num}" style="margin-bottom:36px;scroll-margin-top:116px;">
        <h2 style="font-family:var(--font-sans);font-size:20px;font-weight:600;margin:0 0 10px;">${Number(s.num)}. ${s.title}</h2>
        <p style="margin:0;line-height:1.68;">${s.body}</p>
        ${subsHtml}${tableHtml}
      </section>`;
  };

  container.innerHTML = `
    <div class="hub-page" style="padding-bottom:0;">
      ${renderCorporateHeaderHtml()}
      <div class="legal-toc-bar" style="top:54px;">
        <button id="lg-toc-btn" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span id="lg-toc-num" style="color:var(--text-muted);margin-right:10px;font-family:var(--font-mono);font-size:13px;">${activeSec.num}</span>
            <span id="lg-toc-title">${activeSec.title}</span>
          </span>
          <span id="lg-toc-chev" style="transition:transform 200ms;">${ICONS.chevDown}</span>
        </button>
      </div>
      <div id="lg-toc-panel" style="display:none;position:sticky;top:100px;z-index:40;max-height:70vh;overflow-y:auto;background:var(--bg-surface);border-bottom:1px solid var(--border-subtle);padding:6px 18px 14px;box-shadow:var(--shadow-card);">
        ${LEGAL_SECTIONS.map((s) => `
          <button class="sheet-row" data-jump="${s.num}" style="padding:10px 4px;font-size:14px;border-bottom:1px solid var(--border-subtle);border-radius:0;">
            <span><strong style="margin-right:10px;color:var(--text-muted);font-family:var(--font-mono);font-weight:500;">${s.num}</strong>${s.title}</span>
          </button>
          ${s.subs ? s.subs.map((sub) => `
            <button class="sheet-row" data-jump-sub="${sub.id}" style="padding:8px 4px 8px 26px;font-size:13.5px;color:var(--text-secondary);">
              <span><span style="margin-right:8px;color:var(--text-muted);font-family:var(--font-mono);font-size:12px;">${sub.id}</span>${sub.title}</span>
            </button>`).join('') : ''}`).join('')}
      </div>
      <main class="landing-container" style="padding-top:24px;">
        <button id="lg-back" style="display:inline-flex;align-items:center;gap:6px;color:var(--text-secondary);font-size:14px;margin-bottom:16px;">
          ${ICONS.arrowLeft}<span>Legal center</span>
        </button>
        <h1 style="font-size:34px;font-weight:600;margin:0 0 18px;letter-spacing:-0.025em;">${docTitle}</h1>
        <button class="btn-primary" id="lg-pdf" style="margin-bottom:22px;"><span>Download PDF</span>${ICONS.download}</button>

        <div class="legal-meta-row"><span style="color:var(--text-secondary);">Effective</span><span>${docDate}</span></div>
        <div class="legal-meta-row"><span style="color:var(--text-secondary);">Type</span><span class="users-pill" style="display:inline-flex;align-items:center;gap:5px;">${ICONS.book} ${docType}</span></div>
        <div class="legal-meta-row"><span style="color:var(--text-secondary);">Audience</span><span class="badge-blue">Individual</span></div>
        <div class="legal-meta-row">
          <span style="color:var(--text-secondary);">Language</span>
          <button class="users-pill" id="lg-lang-btn" style="display:inline-flex;align-items:center;gap:4px;"><span id="lg-lang-txt">${langs[0]}</span>${ICONS.chevDown}</button>
        </div>

        <button class="btn-subtle" id="lg-ver" style="margin:16px 0 10px;">${ICONS.clock}<span>See version history</span></button>
        <div id="lg-ver-box" style="display:none;background:var(--bg-subtle);border-radius:12px;padding:12px 14px;font-size:13.5px;color:var(--text-secondary);margin-bottom:22px;">
          <div><strong>v2.1</strong> &middot; ${docDate} (Current)</div>
          <div style="margin-top:6px;"><button class="link-blue" id="lg-switch-doc">${isTerms ? 'Read Privacy Policy' : 'Read Consumer Terms of Service'}</button></div>
        </div>

        <article class="legal-body" style="margin-top:22px;">
          ${LEGAL_SECTIONS.map(renderSectionHtml).join('')}
        </article>
      </main>

      <footer class="legal-dark-footer">
        <div style="max-width:480px;margin:0 auto;">
          <div style="margin-bottom:22px;">${ICONS.monogram('#FFFFFF', 28)}</div>
          ${DARK_FOOTER_GROUPS.map((g, i) => `
            <div>
              <button class="dark-acc-row" data-dacc="${i}"><span>${g.title}</span>${ICONS.chevDown}</button>
              <div id="dacc-body-${i}" style="display:none;padding:8px 0 12px;font-size:13.5px;color:#D4D2CB;">
                ${g.items.map((it) => `<div style="padding:5px 0;">${it}</div>`).join('')}
              </div>
            </div>`).join('')}
          <div style="margin-top:32px;">
            <div style="font-weight:600;color:#FFF;margin-bottom:6px;">Our mission</div>
            <p style="margin:0 0 22px;font-size:13.5px;color:#A8A69E;line-height:1.55;">
              BANIk is dedicated to the responsible development and maintenance of advanced AI for the long-term benefit of humanity.
            </p>
            <div style="font-weight:600;color:#FFF;margin-bottom:6px;">Log in</div>
            <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:24px;font-size:14px;color:#D4D2CB;">
              <button id="lg-foot-ai" style="text-align:left;color:#D4D2CB;">BANIk.ai &#8599;</button>
              <button id="lg-foot-con" style="text-align:left;color:#D4D2CB;">BANIk console &#8599;</button>
            </div>
            <div style="font-size:12px;color:#7A7873;">&copy; 2026 BANIK AI</div>
          </div>
        </div>
      </footer>
    </div>`;

  bindCorporateHeader(container, navigate);

  const tocPanel = document.getElementById('lg-toc-panel');
  const tocChev = document.getElementById('lg-toc-chev');
  const toggleToc = (force) => {
    const open = force !== undefined ? force : tocPanel.style.display !== 'block';
    tocPanel.style.display = open ? 'block' : 'none';
    if (tocChev) tocChev.style.transform = open ? 'rotate(180deg)' : '';
  };

  document.getElementById('lg-toc-btn').onclick = () => toggleToc();
  document.getElementById('lg-back').onclick = () => navigate(store.isAuthenticated() ? '/new' : '/login');
  document.getElementById('lg-pdf').onclick = () => window.print();
  document.getElementById('lg-lang-btn').onclick = () => {
    langIdx = (langIdx + 1) % langs.length;
    document.getElementById('lg-lang-txt').textContent = langs[langIdx];
  };
  document.getElementById('lg-ver').onclick = () => {
    const vb = document.getElementById('lg-ver-box');
    vb.style.display = vb.style.display === 'none' ? 'block' : 'none';
  };
  document.getElementById('lg-switch-doc').onclick = () => navigate(isTerms ? '/legal/privacy-policy' : '/legal/consumer-terms');
  document.getElementById('lg-foot-ai').onclick = () => navigate(store.isAuthenticated() ? '/new' : '/login');
  document.getElementById('lg-foot-con').onclick = () => navigate('/console');

  container.querySelectorAll('[data-jump]').forEach((b) => {
    b.onclick = () => { toggleToc(false); document.getElementById(`sec-${b.dataset.jump}`)?.scrollIntoView({ behavior: 'smooth' }); };
  });
  container.querySelectorAll('[data-jump-sub]').forEach((b) => {
    b.onclick = () => { toggleToc(false); document.getElementById(`sec-${b.dataset.jumpSub}`)?.scrollIntoView({ behavior: 'smooth' }); };
  });
  container.querySelectorAll('[data-dacc]').forEach((b) => {
    b.onclick = () => { const p = document.getElementById(`dacc-body-${b.dataset.dacc}`); if (p) p.style.display = p.style.display === 'none' ? 'block' : 'none'; };
  });

  const sections = Array.from(container.querySelectorAll('[data-sec-num]'));
  const onScroll = () => {
    if (!container.isConnected) { window.removeEventListener('scroll', onScroll); return; }
    let current = LEGAL_SECTIONS[0];
    for (const el of sections) {
      if (el.getBoundingClientRect().top <= 145) {
        current = LEGAL_SECTIONS.find((s) => s.num === el.dataset.secNum) || current;
      }
    }
    if (current.num !== activeSec.num) {
      activeSec = current;
      const nEl = document.getElementById('lg-toc-num');
      const tEl = document.getElementById('lg-toc-title');
      if (nEl) nEl.textContent = activeSec.num;
      if (tEl) tEl.textContent = activeSec.title;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}
