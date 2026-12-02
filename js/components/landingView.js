// BANIk AI — Landing View with Looping Video-Style Demos & PWA Install
import { ICONS } from '../../assets/icons.js';
import { authService } from '../config/supabaseClient.js';
import { store } from '../state/store.js';
import { FOOTER_COLUMNS, LANDING_FAQS, getFooterPageDetail } from '../data/footerPages.js';

let deferredPrompt = null;
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
});

function renderCreateDemo() {
  return `
    <div class="demo-stage">
      <div class="demo-split">
        <div class="demo-chat">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span class="font-serif" style="font-size:13px;font-weight:500;">BANIk</span>
            <span style="background:#DBEAFE;color:#1D4ED8;font-size:9px;padding:2px 6px;border-radius:4px;font-weight:600;">TXT</span>
          </div>
          <div class="demo-bubble"><strong>SM</strong> Build a scatter plot for page load vs session duration.</div>
          <div style="font-size:10px;color:#5C5B57;">Here's your interactive component:</div>
          <div class="demo-artifact-chip">
            <span style="font-family:var(--font-mono);font-weight:600;">&lt;/&gt;</span>
            <div><div style="font-weight:600;">Scatter Plot</div><div style="font-size:9px;color:#7A7873;">Live component</div></div>
          </div>
          <div style="margin-top:auto;display:flex;align-items:center;gap:6px;">
            ${ICONS.starburst(14)}
            <div style="flex:1;background:#FFF;border:1px solid #E5E4DF;border-radius:8px;padding:4px 7px;font-size:9.5px;color:#7A7873;">Reply to BANIk...</div>
          </div>
        </div>
        <div class="demo-canvas">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;color:#D1D5DB;font-size:10px;">
            <span>&larr;</span> <span>Scatter Plot</span>
          </div>
          <svg viewBox="0 0 160 130" style="width:100%;height:auto;">
            <g stroke="#374151" stroke-width="0.7">
              <line x1="24" y1="15" x2="24" y2="110"/><line x1="24" y1="110" x2="150" y2="110"/>
              <line x1="24" y1="45" x2="150" y2="45" stroke-dasharray="2 2"/>
              <line x1="24" y1="78" x2="150" y2="78" stroke-dasharray="2 2"/>
            </g>
            <g fill="#818CF8">
              <circle cx="46" cy="34" r="2.8"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite" begin="0s"/></circle>
              <circle cx="66" cy="48" r="2.8"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite" begin="0.3s"/></circle>
              <circle cx="84" cy="64" r="2.8"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite" begin="0.6s"/></circle>
              <circle cx="98" cy="57" r="2.8"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite" begin="0.9s"/></circle>
              <circle cx="112" cy="52" r="2.8"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite" begin="1.2s"/></circle>
              <circle cx="126" cy="72" r="2.8"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite" begin="1.5s"/></circle>
              <circle cx="138" cy="86" r="2.8"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite" begin="1.8s"/></circle>
            </g>
            <text x="68" y="124" fill="#9CA3AF" font-size="7">Page Load (s)</text>
          </svg>
        </div>
      </div>
    </div>`;
}

function renderKnowledgeDemo() {
  return `
    <div class="demo-stage" style="padding:14px;">
      <div style="background:#FFF;border-radius:12px;padding:12px;border:1px solid #E5E4DF;font-family:var(--font-sans);">
        <div style="font-size:11px;font-weight:600;color:#141413;margin-bottom:8px;">Project Knowledge Base</div>
        <div style="display:flex;flex-direction:column;gap:6px;font-size:10.5px;">
          <div style="display:flex;justify-content:space-between;background:#F4F3F0;padding:7px 9px;border-radius:8px;">
            <span>Q4_Financial_Report.pdf</span><span style="color:#16A34A;font-weight:600;">Indexed</span>
          </div>
          <div style="display:flex;justify-content:space-between;background:#F4F3F0;padding:7px 9px;border-radius:8px;">
            <span>Product_Roadmap_2026.md</span><span style="color:#16A34A;font-weight:600;">Indexed</span>
          </div>
          <div style="height:4px;background:#E5E4DF;border-radius:99px;overflow:hidden;margin-top:4px;">
            <div style="width:65%;height:100%;background:var(--brand-coral);animation:pulseDot 1.6s infinite;"></div>
          </div>
        </div>
      </div>
    </div>`;
}
function renderPricingCards(tab) {
  if (tab === 'team') {
    return `
      <div class="plan-card">
        ${ICONS.planTeam()}
        <h3 class="plan-title">Team</h3>
        <p class="plan-sub">Predictable usage per seat (2–150 users)</p>
        <p class="plan-price">$20 <span style="font-size:15px;font-weight:400;color:var(--text-muted);">/mo standard</span></p>
        <p class="plan-price-note">Premium seat $100/mo (5x more usage). Billed annually.</p>
        <button class="btn-primary" data-action="try-banik">Get Team plan</button>
        <div class="plan-divider"></div>
        <ul class="plan-list">
          <li>${ICONS.check}<span>Includes BANIk Code and BANIk Cowork</span></li>
          <li>${ICONS.check}<span>Central billing, SSO, and admin controls</span></li>
          <li>${ICONS.check}<span>Enterprise search across your organization</span></li>
          <li>${ICONS.check}<span>No model training on your content by default</span></li>
        </ul>
      </div>
      <div class="plan-card">
        ${ICONS.planEnterprise()}
        <h3 class="plan-title">Enterprise</h3>
        <p class="plan-sub">Flexible pooled usage (20+ users)</p>
        <p class="plan-price">Custom</p>
        <p class="plan-price-note">Seat price + usage at API rates. Billed annually.</p>
        <button class="btn-primary" data-action="contact-sales">Contact sales</button>
        <div class="plan-divider"></div>
        <ul class="plan-list">
          <li>${ICONS.check}<span>SCIM, Audit logs, and Compliance API</span></li>
          <li>${ICONS.check}<span>Custom data retention &amp; IP allowlisting</span></li>
          <li>${ICONS.check}<span>HIPAA-ready offering &amp; BANIk Security</span></li>
        </ul>
      </div>`;
  }

  return `
    <div class="plan-card">
      ${ICONS.planFree()}
      <h3 class="plan-title">Free</h3>
      <p class="plan-sub">Try BANIk</p>
      <p class="plan-price">$0</p>
      <p class="plan-price-note">Free for everyone</p>
      <button class="btn-primary" data-action="try-banik">Try BANIk</button>
      <div class="plan-divider"></div>
      <ul class="plan-list">
        <li>${ICONS.check}<span>Chat on web, desktop, and mobile</span></li>
        <li>${ICONS.check}<span>Search the web, create files, and run code</span></li>
        <li>${ICONS.check}<span>Memory across conversations</span></li>
        <li>${ICONS.check}<span>Connect your apps and tools</span></li>
        <li>${ICONS.check}<span>BANIk Design, Slides, and Docs</span></li>
      </ul>
    </div>
    <div class="plan-card">
      ${ICONS.planPro()}
      <h3 class="plan-title">Pro</h3>
      <p class="plan-sub">For everyday work</p>
      <p class="plan-price">$17</p>
      <p class="plan-price-note">Per month with annual subscription discount ($200 billed up front). $20 if billed monthly.</p>
      <button class="btn-primary" data-action="try-banik">Try BANIk</button>
      <p class="plan-micro">No commitment &middot; Cancel anytime</p>
      <div class="plan-divider"></div>
      <div style="font-size:14px;font-weight:600;">Everything in Free, plus:</div>
      <ul class="plan-list">
        <li>${ICONS.check}<span>More usage*</span></li>
        <li>${ICONS.check}<span>Hand off tasks and get back finished docs, slides, sheets, and designs</span></li>
        <li>${ICONS.check}<span>BANIk Data, BANIk Code, and BANIk Science</span></li>
        <li>${ICONS.check}<span>Unlimited projects to organize chats</span></li>
        <li>${ICONS.check}<span>More BANIk models</span></li>
        <li>${ICONS.check}<span>BANIk in Chrome and Microsoft 365</span></li>
      </ul>
    </div>
    <div class="plan-card">
      ${ICONS.planMax()}
      <h3 class="plan-title">Max and Ultra</h3>
      <p class="plan-sub">For people who work with BANIk all day</p>
      <p class="plan-price">From $100</p>
      <p class="plan-price-note">Per month</p>
      <button class="btn-primary" data-action="try-banik">Try BANIk</button>
      <p class="plan-micro">No commitment &middot; Cancel anytime</p>
      <div class="plan-divider"></div>
      <div style="font-size:14px;font-weight:600;">Everything in Pro, plus:</div>
      <ul class="plan-list">
        <li>${ICONS.check}<span>Choose 5x Pro usage every 5 hours and every week, or 10x Pro usage every week*</span></li>
        <li>${ICONS.check}<span>Early access to advanced BANIk features</span></li>
        <li>${ICONS.check}<span>Priority access at high traffic times</span></li>
      </ul>
    </div>`;
}

function openInfoModal(title, subtitle, bodyHtml) {
  const modalRoot = document.getElementById('modal-root');
  modalRoot.innerHTML = `
    <div class="overlay-backdrop" id="info-modal-bg">
      <div class="modal-card">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border-subtle);">
          <div>
            <div style="font-size:12px;color:var(--text-muted);">${subtitle}</div>
            <div class="font-serif" style="font-size:21px;font-weight:500;">${title}</div>
          </div>
          <button class="icon-btn" id="close-info-modal">${ICONS.close}</button>
        </div>
        <div style="padding:18px 20px;overflow-y:auto;font-size:14.5px;color:var(--text-secondary);">${bodyHtml}</div>
      </div>
    </div>`;
  const close = () => { modalRoot.innerHTML = ''; };
  document.getElementById('close-info-modal').onclick = close;
  document.getElementById('info-modal-bg').onclick = (e) => { if (e.target.id === 'info-modal-bg') close(); };
}
export function renderLandingView(container, navigate) {
  let activePlanTab = 'individual';
  let openFeatureIdx = 0;

  const goAuthOrChat = () => {
    if (store.isAuthenticated()) navigate('/new');
    else document.getElementById('auth-card')?.scrollIntoView({ behavior: 'smooth' });
  };

  container.innerHTML = `
    <div class="landing-page">
      <header class="landing-sticky-bar" id="landing-sticky">
        <div class="brand-lockup">${ICONS.starburst(24)}<span>BANIk</span></div>
        <div class="sticky-actions">
          <button data-action="contact-sales">Contact sales</button>
          <button class="sticky-try-pill" data-action="try-banik">Try BANIk</button>
        </div>
      </header>

      <main class="landing-container">
        <h1 class="landing-hero-title">The AI for<br/>problem solvers</h1>

        <section class="landing-card">
          <div class="app-card-head">${ICONS.appIcon()}<h2>Get the app</h2></div>
          <p class="app-card-desc">Chat hands-free, connect to your apps, and kick off tasks on the go.</p>
          <button class="btn-primary" id="btn-download-app">Download</button>
        </section>

        <section class="landing-card" id="auth-card">
          <div class="auth-stack">
            <button class="btn-subtle" id="btn-google-auth">${ICONS.google()}<span>Continue with Google</span></button>
            <button class="btn-subtle" id="btn-apple-auth">${ICONS.apple()}<span>Continue with Apple</span></button>
            <div class="auth-or">OR</div>
            <input type="email" id="landing-email" class="auth-input" placeholder="Enter your email" autocomplete="email" />
            <button class="btn-subtle" id="btn-email-auth">Continue with email</button>
          </div>
          <p class="auth-legal">
            By continuing, you acknowledge BANIk's
            <button class="link-blue" data-legal="privacy-policy">Privacy Policy</button>.
          </p>
        </section>

        <h2 class="section-heading">Meet BANIk</h2>
        <p class="section-lead">BANIk is a next generation AI assistant built to be safe, accurate, and secure to help you do your best work.</p>

        <section id="feature-accordion">
          <div class="accordion-item">
            <button class="accordion-trigger" data-acc="0">
              <span class="accordion-left">${ICONS.doc}<span>Create with BANIk</span></span><span>${ICONS.chevDown}</span>
            </button>
            <div class="accordion-body" data-acc-body="0">
              Draft and iterate on websites, graphics, documents, and code alongside your chat with Artifacts.
              ${renderCreateDemo()}
            </div>
          </div>
          <div class="accordion-item">
            <button class="accordion-trigger" data-acc="1">
              <span class="accordion-left">${ICONS.book}<span>Bring your knowledge</span></span><span>${ICONS.chevRight}</span>
            </button>
            <div class="accordion-body hidden" data-acc-body="1">
              Organize chats, upload documents, and set custom instructions inside dedicated BANIk Projects.
              ${renderKnowledgeDemo()}
            </div>
          </div>
          <div class="accordion-item">
            <button class="accordion-trigger" data-acc="2">
              <span class="accordion-left">${ICONS.users}<span>Share and collaborate with your team</span></span><span>${ICONS.chevRight}</span>
            </button>
            <div class="accordion-body hidden" data-acc-body="2">
              Share Artifacts, co-create reports, and keep your entire team aligned with shared workspaces.
            </div>
          </div>
        </section>

        <h2 class="section-heading">Explore plans</h2>
        <div class="plan-toggle-wrap">
          <div class="plan-toggle">
            <button class="active" data-plan-tab="individual">Individual</button>
            <button data-plan-tab="team">Team and Enterprise</button>
          </div>
        </div>
        <div id="landing-plans-grid">${renderPricingCards(activePlanTab)}</div>
        <p class="plan-footnote">
          *<button class="link-blue" data-legal="usage-policy">Usage limits apply.</button>
          Prices shown don't include applicable tax. Prices and plans are subject to change at BANIk's discretion.
        </p>

        <h2 class="section-heading">Frequently asked questions</h2>
        <section>
          ${LANDING_FAQS.map((f, i) => `
            <div class="accordion-item">
              <button class="accordion-trigger" data-faq="${i}"><span>${f.q}</span><span>${ICONS.chevRight}</span></button>
              <div class="accordion-body hidden" data-faq-body="${i}">${f.a}</div>
            </div>`).join('')}
        </section>

        <footer class="mega-footer">
          <div class="brand-lockup">${ICONS.starburst(22)}<span>BANIk</span></div>
          <div class="footer-grid">
            ${FOOTER_COLUMNS.map((col) => `
              <div class="footer-col">
                <h4>${col.title}</h4>
                <ul>${col.links.map((lbl) => `<li><button data-footer-cat="${col.title}" data-footer-lbl="${lbl}">${lbl}</button></li>`).join('')}</ul>
              </div>`).join('')}
          </div>
          <div class="footer-bottom">
            <div class="footer-wordmark">BANIK</div>
            <div class="footer-copy">&copy; 2026 BANIK AI</div>
            <div class="footer-socials">
              <button data-social="X">X</button><button data-social="Threads">@</button>
              <button data-social="LinkedIn">in</button><button data-social="YouTube">YT</button>
              <button data-social="Instagram">IG</button>
            </div>
          </div>
        </footer>
      </main>
    </div>`;

  const sticky = document.getElementById('landing-sticky');
  window.onscroll = () => sticky?.classList.toggle('scrolled', window.scrollY > 12);

  document.getElementById('btn-google-auth').onclick = async () => {
    try { await authService.signInWithGoogle(); } catch (err) { store.toast(err.message || 'Google login failed'); }
  };
  document.getElementById('btn-apple-auth').onclick = () => store.toast('Please use Google or Email to sign in');
  document.getElementById('btn-email-auth').onclick = async () => {
    const email = document.getElementById('landing-email').value.trim();
    if (!email || !email.includes('@')) { store.toast('Please enter a valid email address.'); return; }
    try { await authService.signInWithEmail(email); store.toast(`Magic link sent to ${email}`); }
    catch (err) { store.toast(err.message || 'Could not send magic link'); }
  };

  document.getElementById('btn-download-app').onclick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      return;
    }
    openInfoModal('Install BANIk App', 'Safe Web App (PWA)', `
      <p style="margin-top:0;">Tap your browser menu (&#8942;) and select <strong>Add to Home screen</strong> or <strong>Install app</strong> to install BANIk safely with zero security warnings.</p>
      <button class="btn-primary" id="close-pwa-info">Got it</button>
    `);
    document.getElementById('close-pwa-info').onclick = () => { document.getElementById('modal-root').innerHTML = ''; };
  };

  container.onclick = (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.dataset.action === 'try-banik') { goAuthOrChat(); return; }
    if (t.dataset.action === 'contact-sales') {
      openInfoModal('Contact BANIk Sales', 'Enterprise & Teams', `
        <p style="margin-top:0;">Tell us about your team and we'll help you deploy BANIk securely.</p>
        <input class="auth-input" style="margin-bottom:10px;" placeholder="Work email" />
        <input class="auth-input" style="margin-bottom:14px;" placeholder="Company size (e.g. 20–150)" />
        <button class="btn-primary" id="submit-sales-btn">Request demo</button>
      `);
      document.getElementById('submit-sales-btn').onclick = () => {
        document.getElementById('modal-root').innerHTML = '';
        store.toast('Sales request received');
      };
      return;
    }
    if (t.dataset.legal) { navigate(`/legal/${t.dataset.legal}`); return; }
    if (t.dataset.planTab) {
      activePlanTab = t.dataset.planTab;
      container.querySelectorAll('[data-plan-tab]').forEach((b) => b.classList.toggle('active', b.dataset.planTab === activePlanTab));
      document.getElementById('landing-plans-grid').innerHTML = renderPricingCards(activePlanTab);
      return;
    }
    if (t.dataset.acc !== undefined) {
      const idx = Number(t.dataset.acc);
      openFeatureIdx = openFeatureIdx === idx ? -1 : idx;
      container.querySelectorAll('[data-acc-body]').forEach((el) => el.classList.toggle('hidden', Number(el.dataset.accBody) !== openFeatureIdx));
      return;
    }
    if (t.dataset.faq !== undefined) { container.querySelector(`[data-faq-body="${t.dataset.faq}"]`)?.classList.toggle('hidden'); return; }
    if (t.dataset.footerLbl) {
      const lbl = t.dataset.footerLbl;
      if (lbl.toLowerCase().includes('privacy') || lbl.toLowerCase().includes('terms') || lbl.toLowerCase().includes('usage')) {
        navigate('/legal/privacy-policy');
      } else if (lbl === 'Pricing') {
        navigate('/upgrade');
      } else if (lbl === 'Log in' || lbl === 'BANIk') {
        goAuthOrChat();
      } else {
        const info = getFooterPageDetail(t.dataset.footerCat, lbl);
        openInfoModal(info.title, info.category, `
          <p style="margin-top:0;">${info.summary}</p>
          <ul style="padding-left:18px;margin-bottom:16px;">${info.highlights.map((h) => `<li style="margin-bottom:6px;">${h}</li>`).join('')}</ul>
          <button class="btn-primary" id="footer-try-cta">Get started with BANIk</button>
        `);
        document.getElementById('footer-try-cta').onclick = () => { document.getElementById('modal-root').innerHTML = ''; goAuthOrChat(); };
      }
    }
  };
}
