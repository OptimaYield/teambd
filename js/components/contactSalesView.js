// BANIk AI — 1:1 Dedicated /contact-sales Page (Enterprise, Chat, Form & Dark Mega Footer)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { FOOTER_COLUMNS } from '../data/footerPages.js';
import { openCorporateDrawer } from './corporateNav.js';

const MENU_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="17" y2="12"/><line x1="4" y1="17" x2="13" y2="17"/></svg>';
const TOPICS = ['Contact sales', 'Increase rate limits', 'Business associate agreement', 'Zero data retention', 'Product support'];

export function renderContactSalesView(container, navigate, callbacks) {
  let selectedTopic = '';
  const goAi = () => navigate(store.isAuthenticated() ? '/new' : '/login');

  container.innerHTML = `
    <div class="hub-page" style="padding-bottom:0;">
      <header class="legal-topbar" style="position:sticky;top:0;z-index:45;">
        <button id="cs-brand" class="brand-lockup">${ICONS.starburst(24)}<span>BANIk</span></button>
        <button class="icon-btn" id="cs-menu">${MENU_SVG}</button>
      </header>

      <div class="legal-toc-bar" style="top:54px;display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:13.5px;font-weight:500;">Contact sales</span>
        <button id="cs-explore-btn" style="display:inline-flex;align-items:center;gap:4px;font-size:13.5px;color:var(--text-secondary);">
          <span>Explore here</span>${ICONS.chevDown}
        </button>
      </div>
      <div id="cs-explore-menu" style="display:none;position:sticky;top:100px;z-index:40;background:var(--bg-surface);border-bottom:1px solid var(--border-subtle);padding:6px 18px;">
        <button class="sheet-row" data-cs-jump="cs-quick">For quick results</button>
        <button class="sheet-row" data-cs-jump="cs-complex">For complex needs</button>
        <button class="sheet-row" data-cs-jump="cs-support">Support center</button>
      </div>

      <main class="landing-container" style="padding-top:34px;">
        <div style="text-align:center;margin-bottom:44px;">
          <h1 class="font-serif" style="font-size:40px;font-weight:400;margin:0 0 14px;letter-spacing:-0.025em;">Contact sales</h1>
          <p style="margin:0 auto;max-width:320px;font-size:16px;color:var(--text-secondary);line-height:1.5;">
            Get started on your own or contact the sales team for complex deployments.
          </p>
        </div>

        <section id="cs-quick" style="scroll-margin-top:115px;">
          <h2 class="font-serif" style="font-size:28px;font-weight:400;margin:0 0 10px;">For quick results</h2>
          <p style="font-size:16px;color:var(--text-secondary);margin:0 0 22px;line-height:1.5;">Get started on your own without waiting on us.</p>

          <div class="landing-card" style="padding:24px;">
            <div style="margin-bottom:16px;">${ICONS.planEnterprise()}</div>
            <h3 class="font-serif" style="font-size:24px;font-weight:400;margin:0 0 10px;">Get the Enterprise plan</h3>
            <p style="font-size:15px;color:var(--text-secondary);margin:0 0 18px;line-height:1.55;">
              Buy or upgrade to Enterprise yourself. Check out in minutes with a credit card.
            </p>
            <div class="plan-divider"></div>
            <div style="display:flex;align-items:flex-start;gap:10px;font-size:14.5px;color:var(--text-secondary);margin-bottom:20px;">
              <span style="margin-top:2px;">${ICONS.check}</span>
              <span>Best if you know exactly what you need and are ready to check out</span>
            </div>
            <button class="btn-primary" id="cs-get-ent">Get Enterprise</button>
          </div>

          <div class="landing-card" style="padding:24px;">
            <div style="margin-bottom:16px;color:var(--text-secondary);">${ICONS.chatBubble}</div>
            <h3 class="font-serif" style="font-size:24px;font-weight:400;margin:0 0 10px;">Chat with BANIk</h3>
            <p style="font-size:15px;color:var(--text-secondary);margin:0 0 18px;line-height:1.55;">
              Ask any questions you have, get a personalized quote, and check out today. You can reach the sales team when needed.
            </p>
            <div class="plan-divider"></div>
            <div style="display:flex;align-items:flex-start;gap:10px;font-size:14.5px;color:var(--text-secondary);margin-bottom:20px;">
              <span style="margin-top:2px;">${ICONS.check}</span>
              <span>Best if you have questions you need answered before purchasing</span>
            </div>
            <button class="btn-primary" id="cs-start-chat">Start a chat</button>
          </div>

          <div id="cs-support" style="background:var(--bg-pill);border-radius:18px;padding:22px;margin-bottom:40px;">
            <p style="margin:0 0 18px;font-size:15px;color:var(--text-secondary);line-height:1.55;">
              <strong style="color:var(--text-primary);">More help, right this way.</strong> Browse articles, see product details, and get answers to technical questions.
            </p>
            <button class="btn-outline" id="cs-visit-sup" style="width:100%;min-height:44px;background:var(--bg-canvas);">Visit support center</button>
          </div>
        </section>
        <section id="cs-complex" style="scroll-margin-top:115px;margin-bottom:48px;">
          <h2 class="font-serif" style="font-size:28px;font-weight:400;margin:0 0 10px;">For complex needs</h2>
          <p style="font-size:16px;color:var(--text-secondary);margin:0 0 22px;line-height:1.55;">
            Our sales team can only support complex deals, like 500+ seat deployments and BAAs. For quick answers, you can also use the chat.
          </p>
          <div style="background:var(--bg-subtle);border:1px solid var(--border-subtle);border-radius:18px;padding:22px;">
            <div style="font-weight:600;font-size:15px;margin-bottom:14px;">What can we help you with? <span style="color:#DC2626;">*</span></div>
            <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:18px;">
              ${TOPICS.map((t, i) => `
                <label style="display:flex;align-items:center;gap:12px;font-size:15px;cursor:pointer;">
                  <input type="radio" name="cs-topic" value="${t}" id="cs-r-${i}" style="width:18px;height:18px;accent-color:var(--cta-bg);" />
                  <span>${t}</span>
                </label>`).join('')}
            </div>
            <div id="cs-email-wrap" style="display:none;margin-bottom:14px;">
              <input class="set-input" id="cs-work-email" type="email" placeholder="Enter your work email" />
            </div>
            <button class="btn-primary" id="cs-submit" style="width:auto;min-height:42px;padding:8px 22px;">Submit</button>
            <div id="cs-form-msg" style="margin-top:10px;font-size:13.5px;color:var(--text-secondary);"></div>
          </div>
        </section>
      </main>

      <section style="background:#141413;color:#FFF;padding:64px 24px;text-align:center;border-bottom:1px solid #262624;">
        <h2 class="font-serif" style="font-size:34px;font-weight:400;line-height:1.18;max-width:340px;margin:0 auto 28px;">
          Transform how your organization operates with BANIk
        </h2>
        <button id="cs-get-started" style="width:100%;max-width:340px;min-height:48px;border-radius:12px;background:#FAF9F5;color:#141413;font-size:15px;font-weight:500;">
          Get started
        </button>
      </section>

      <footer style="background:#141413;color:#F5F4EF;padding:34px 20px 56px;">
        <div style="max-width:480px;margin:0 auto;">
          <div class="brand-lockup" style="color:#FFF;margin-bottom:20px;">${ICONS.starburst(24)}<span>BANIk</span></div>
          <div style="display:flex;align-items:center;gap:8px;background:#232321;border:1px solid #353531;border-radius:14px;padding:6px 6px 6px 14px;margin-bottom:32px;">
            <input id="cs-foot-prompt" placeholder="How can I help you today?" style="flex:1;border:none;outline:none;background:transparent;color:#FFF;font-size:14.5px;" />
            <button id="cs-foot-send" style="width:34px;height:34px;border-radius:10px;background:var(--brand-coral);color:#FFF;display:inline-flex;align-items:center;justify-content:center;">${ICONS.arrowUp}</button>
          </div>
          <div class="footer-grid">
            ${FOOTER_COLUMNS.map((col) => `
              <div>
                <h4 class="footer-col-title" style="color:#8E8C84;">${col.title}</h4>
                <div class="footer-links">
                  ${col.links.map((lk) => `<button data-cs-flk="${lk}" style="color:#E6E4DE;">${lk}</button>`).join('')}
                </div>
              </div>`).join('')}
          </div>
          <div style="border-top:1px solid #2A2A28;margin-top:32px;padding-top:24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
            <div>
              <div style="font-weight:700;letter-spacing:0.12em;font-size:13px;">BANIK AI</div>
              <div style="font-size:12px;color:#8E8C84;margin-top:4px;">&copy; 2026 BANIK AI</div>
            </div>
            <button id="cs-foot-lang" style="display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid #3A3A36;border-radius:10px;color:#E6E4DE;font-size:13.5px;">
              ${ICONS.globe}<span>${store.settings.languageLabel || 'English'}</span>${ICONS.chevDown}
            </button>
          </div>
        </div>
      </footer>
    </div>`;

  const expMenu = document.getElementById('cs-explore-menu');
  document.getElementById('cs-brand').onclick = () => navigate('/');
  document.getElementById('cs-menu').onclick = () => openCorporateDrawer(navigate, false);
  document.getElementById('cs-explore-btn').onclick = () => { expMenu.style.display = expMenu.style.display === 'block' ? 'none' : 'block'; };
  container.querySelectorAll('[data-cs-jump]').forEach((b) => {
    b.onclick = () => { expMenu.style.display = 'none'; document.getElementById(b.dataset.csJump)?.scrollIntoView({ behavior: 'smooth' }); };
  });
  document.getElementById('cs-get-ent').onclick = () => navigate('/upgrade');
  document.getElementById('cs-start-chat').onclick = goAi;
  document.getElementById('cs-get-started').onclick = goAi;
  document.getElementById('cs-visit-sup').onclick = () => callbacks?.openSupport ? callbacks.openSupport() : navigate('/legal/privacy-policy');
  document.getElementById('cs-foot-lang').onclick = () => callbacks?.openLanguage?.();
  document.getElementById('cs-foot-send').onclick = goAi;
  document.getElementById('cs-foot-prompt').onkeydown = (e) => { if (e.key === 'Enter') goAi(); };

  container.querySelectorAll('input[name="cs-topic"]').forEach((r) => {
    r.onchange = () => { selectedTopic = r.value; document.getElementById('cs-email-wrap').style.display = 'block'; };
  });
  document.getElementById('cs-submit').onclick = () => {
    const msg = document.getElementById('cs-form-msg');
    if (!selectedTopic) { msg.textContent = 'Please select an option above first.'; return; }
    const em = document.getElementById('cs-work-email').value.trim();
    if (!em || !em.includes('@')) { msg.textContent = 'Please enter a valid work email.'; return; }
    msg.textContent = `Request received for "${selectedTopic}". Our team will reach out to ${em}.`;
    document.getElementById('cs-work-email').value = '';
  };
  container.querySelectorAll('[data-cs-flk]').forEach((b) => {
    b.onclick = () => navigate(b.dataset.csFlk.toLowerCase().includes('privacy') ? '/legal/privacy-policy' : '/company');
  });
}
