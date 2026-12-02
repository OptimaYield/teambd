// BANIk AI — Legal Center Policy Reader & Dark Corporate Footer
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { LEGAL_SECTIONS, DARK_FOOTER_GROUPS } from '../data/legalDocs.js';

export function renderLegalReader(container, navigate) {
  let activeSec = LEGAL_SECTIONS[0];
  let tocOpen = false;

  const render = () => {
    container.innerHTML = `
      <div class="hub-page" style="padding-bottom:0;">
        <header class="legal-topbar">
          <button id="lg-home">${ICONS.monogram('var(--text-primary)', 26)}</button>
          <div style="display:flex;align-items:center;gap:8px;">
            <button class="sticky-try-pill" id="lg-try" style="display:inline-flex;align-items:center;gap:4px;">Try BANIk ${ICONS.chevDown}</button>
          </div>
        </header>

        <div class="legal-toc-bar">
          <button id="lg-toc-btn" style="width:100%;display:flex;align-items:center;justify-content:space-between;">
            <span><span style="color:var(--text-muted);margin-right:10px;">${activeSec.num}</span>${activeSec.title}</span>
            ${ICONS.chevDown}
          </button>
        </div>

        ${tocOpen ? `
          <div style="background:var(--bg-surface);border-bottom:1px solid var(--border-subtle);padding:8px 18px;">
            ${LEGAL_SECTIONS.map((s) => `
              <button class="sheet-row" data-jump="${s.num}" style="padding:9px 4px;font-size:14px;">
                <span><strong style="margin-right:8px;color:var(--text-muted);">${s.num}</strong>${s.title}</span>
              </button>`).join('')}
          </div>` : ''}

        <main class="landing-container" style="padding-top:24px;">
          <button id="lg-back" style="display:inline-flex;align-items:center;gap:6px;color:var(--text-secondary);font-size:14px;margin-bottom:16px;">
            ${ICONS.arrowLeft}<span>Legal center</span>
          </button>

          <h1 style="font-size:32px;margin:0 0 18px;letter-spacing:-0.02em;">Privacy Policy</h1>
          <button class="btn-primary" id="lg-pdf" style="margin-bottom:22px;">Download PDF ${ICONS.download}</button>

          <div class="legal-meta-row"><span style="color:var(--text-secondary);">Effective</span><span>Sep 10, 2026</span></div>
          <div class="legal-meta-row"><span style="color:var(--text-secondary);">Type</span><span class="users-pill" style="display:inline-flex;align-items:center;gap:5px;">${ICONS.book} Policy</span></div>
          <div class="legal-meta-row"><span style="color:var(--text-secondary);">Audience</span><span class="badge-blue">Individual</span></div>
          <div class="legal-meta-row"><span style="color:var(--text-secondary);">Language</span><span class="users-pill">English</span></div>

          <button class="btn-subtle" id="lg-ver" style="margin:16px 0 28px;">${ICONS.clock}<span>See version history</span></button>

          <article class="legal-body">
            ${LEGAL_SECTIONS.map((s) => `
              <section id="sec-${s.num}" style="margin-bottom:32px;">
                <h2 style="font-family:var(--font-sans);font-size:19px;margin:0 0 10px;">${s.num}. ${s.title}</h2>
                <p style="margin:0;">${s.body}</p>
              </section>`).join('')}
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
              <p style="margin:0 0 22px;font-size:13.5px;color:#A8A69E;line-height:1.5;">
                BANIk is committed to building safe, reliable, and accessible AI systems for the long-term benefit of people everywhere.
              </p>
              <div style="font-weight:600;color:#FFF;margin-bottom:8px;">Log in</div>
              <div style="display:flex;flex-direction:column;gap:6px;font-size:14px;color:#A8A69E;margin-bottom:28px;">
                <button id="lg-login-1" style="text-align:left;color:#A8A69E;">BANIk.ai &#8599;</button>
                <button id="lg-login-2" style="text-align:left;color:#A8A69E;">BANIk console &#8599;</button>
              </div>
              <div style="font-size:12px;color:#7A7873;">&copy; 2026 BANIK AI</div>
            </div>
          </div>
        </footer>
      </div>`;

    document.getElementById('lg-home').onclick = () => navigate('/');
    document.getElementById('lg-back').onclick = () => navigate(store.isAuthenticated() ? '/new' : '/login');
    document.getElementById('lg-try').onclick = () => { store.enableDemoMode(); navigate('/new'); };
    document.getElementById('lg-login-1').onclick = () => navigate('/login');
    document.getElementById('lg-login-2').onclick = () => navigate('/new');
    document.getElementById('lg-pdf').onclick = () => window.print();
    document.getElementById('lg-ver').onclick = () => store.toast('Current version: Sep 10, 2026 (v2.1)');
    document.getElementById('lg-toc-btn').onclick = () => { tocOpen = !tocOpen; render(); };

    container.querySelectorAll('[data-jump]').forEach((b) => {
      b.onclick = () => {
        activeSec = LEGAL_SECTIONS.find((s) => s.num === b.dataset.jump) || activeSec;
        tocOpen = false;
        render();
        document.getElementById(`sec-${activeSec.num}`)?.scrollIntoView({ behavior: 'smooth' });
      };
    });
    container.querySelectorAll('[data-dacc]').forEach((b) => {
      b.onclick = () => {
        const panel = document.getElementById(`dacc-body-${b.dataset.dacc}`);
        if (panel) panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
      };
    });
  };
  render();
}
