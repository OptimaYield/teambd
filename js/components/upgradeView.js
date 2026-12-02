// BANIk AI — Full-Screen /upgrade Flow (Individual + Team & Enterprise)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';

export function renderUpgradeView(container, navigate, callbacks) {
  let tab = 'individual';
  let billing = 'monthly';

  const render = () => {
    const proPrice = billing === 'yearly' ? '$17' : '$20';
    const proNote = billing === 'yearly' ? 'USD / month<br/>billed annually' : 'USD / month<br/>billed monthly';

    container.innerHTML = `
      <div class="hub-page">
        <header class="ws-topbar bordered">
          <button class="icon-btn" id="up-back">${ICONS.arrowLeft}</button>
        </header>
        <main class="landing-container" style="padding-top:18px;">
          <h1 class="section-heading" style="margin:6px 0 18px;">Plans that grow with you</h1>

          ${tab === 'team' ? `
            <div class="advisor-bar">
              <span style="display:inline-flex;align-items:center;gap:8px;font-size:13.5px;color:var(--text-secondary);">
                ${ICONS.chatBubble}<span>Questions? Chat with your account advisor.</span>
              </span>
              <button class="send-btn" id="up-advisor-go" style="width:32px;height:32px;">${ICONS.arrowRight}</button>
            </div>` : ''}

          <div class="plan-toggle-wrap" style="margin-top:8px;">
            <div class="plan-toggle">
              <button class="${tab === 'individual' ? 'active' : ''}" data-utab="individual">Individual</button>
              <button class="${tab === 'team' ? 'active' : ''}" data-utab="team">Team and Enterprise</button>
            </div>
          </div>

          ${tab === 'individual' ? `
            <div class="plan-card">
              ${ICONS.planFree()}
              <h2 class="plan-title">Free</h2>
              <p class="plan-sub">Meet BANIk</p>
              <p class="plan-price">$0</p>
              <button class="btn-subtle" id="up-pick-free" style="margin:12px 0;">Use BANIk for free</button>
              <div class="plan-divider"></div>
              <ul class="plan-list">
                <li>${ICONS.check}<span>Chat on web, iOS, Android, and desktop</span></li>
                <li>${ICONS.check}<span>Generate code and visualize data</span></li>
                <li>${ICONS.check}<span>Connect Slack and Google Workspace</span></li>
                <li>${ICONS.check}<span>Extended thinking for complex work</span></li>
                <li>${ICONS.check}<span>Built-in web search &amp; BANIk Design, Slides, Docs</span></li>
              </ul>
            </div>

            <div class="plan-card">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
                ${ICONS.planPro()}
                <div class="hub-tabs" style="font-size:12px;">
                  <button class="${billing === 'monthly' ? 'active' : ''}" data-bill="monthly">Monthly</button>
                  <button class="${billing === 'yearly' ? 'active' : ''}" data-bill="yearly">Yearly &middot; <span style="color:var(--accent-blue);">Save 17%</span></button>
                </div>
              </div>
              <h2 class="plan-title">Pro</h2>
              <p class="plan-sub">Research, code, and organize</p>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
                <span class="plan-price" style="margin:0;">${proPrice}</span>
                <span style="font-size:12px;color:var(--text-muted);line-height:1.3;">${proNote}</span>
              </div>
              <button class="btn-primary" data-pick-plan="Pro">Get Pro plan</button>
              <p class="plan-micro">No commitment &middot; Cancel anytime</p>
              <div class="plan-divider"></div>
              <ul class="plan-list">
                <li>${ICONS.check}<span>BANIk Code directly in your codebase</span></li>
                <li>${ICONS.check}<span>Power through tasks with BANIk Cowork</span></li>
                <li>${ICONS.check}<span>BANIk Data &amp; higher usage limits</span></li>
                <li>${ICONS.check}<span>Access to more BANIk models</span></li>
              </ul>
            </div>

            <div class="plan-card">
              ${ICONS.planMax()}
              <h2 class="plan-title">Max and Ultra</h2>
              <p class="plan-sub">Higher limits, priority access</p>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
                <span class="plan-price" style="margin:0;">From $100</span>
                <span style="font-size:12px;color:var(--text-muted);line-height:1.3;">USD / month<br/>billed monthly</span>
              </div>
              <button class="btn-primary" data-pick-plan="Max">Get Max or Ultra plan</button>
              <p class="plan-micro">No commitment &middot; Cancel anytime</p>
              <div class="plan-divider"></div>
              <ul class="plan-list">
                <li>${ICONS.check}<span>Up to 10x Pro usage every week*</span></li>
                <li>${ICONS.check}<span>Recommended for BANIk Code and long-running tasks</span></li>
                <li>${ICONS.check}<span>Early access &amp; priority at high traffic times</span></li>
              </ul>
            </div>
            <div style="text-align:center;margin:18px 0;">
              <button class="link-blue" id="up-see-team">See Team and Enterprise plans &rarr;</button>
            </div>` : `
            <div class="plan-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                ${ICONS.planTeam()}<span class="users-pill">2-150 users</span>
              </div>
              <h2 class="plan-title">Team</h2>
              <p class="plan-sub">Predictable usage per seat</p>
              <div class="seat-box">
                <div class="seat-row"><strong>Standard seat</strong><span><strong style="font-size:22px;">$20</strong> /mo</span></div>
                <div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">All BANIk features, plus more usage than Pro* ($25/mo monthly)</div>
                <div class="seat-divider"></div>
                <div class="seat-row"><strong>Premium seat</strong><span><strong style="font-size:22px;">$100</strong> /mo</span></div>
                <div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">5x more usage than standard seats* ($125/mo monthly)</div>
              </div>
              <button class="btn-primary" data-pick-plan="Team">Get Team plan</button>
              <div class="plan-divider"></div>
              <ul class="plan-list">
                <li>${ICONS.check}<span>Includes BANIk Code, Cowork, Design, Slides, Docs &amp; Data</span></li>
                <li>${ICONS.check}<span>Single sign-on (SSO), Central billing &amp; Enterprise search</span></li>
                <li>${ICONS.check}<span>No model training on your content by default</span></li>
              </ul>
            </div>

            <div class="plan-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                ${ICONS.planEnterprise()}<span class="users-pill">20+ users</span>
              </div>
              <h2 class="plan-title">Enterprise</h2>
              <p class="plan-sub">Flexible pooled usage</p>
              <div class="seat-box">
                <div style="font-weight:600;margin-bottom:4px;">Seat price + usage at <span class="link-blue">API rates</span></div>
                <div style="font-size:12.5px;color:var(--text-muted);">$20/seat/month + tax, billed annually. Usage scales with model and task.</div>
              </div>
              <button class="btn-primary" data-pick-plan="Enterprise">Get Enterprise plan</button>
              <div class="plan-divider"></div>
              <ul class="plan-list">
                <li>${ICONS.check}<span>SCIM, Audit logs, Compliance API &amp; Spend limits</span></li>
                <li>${ICONS.check}<span>Custom data retention, IP allowlisting &amp; HIPAA-ready</span></li>
                <li>${ICONS.check}<span>BANIk Security (beta)</span></li>
              </ul>
            </div>`}
        </main>
      </div>`;

    document.getElementById('up-back').onclick = () => navigate('/new');
    document.getElementById('up-pick-free')?.addEventListener('click', () => navigate('/new'));
    document.getElementById('up-see-team')?.addEventListener('click', () => { tab = 'team'; render(); });
    document.getElementById('up-advisor-go')?.addEventListener('click', () => callbacks.openSupport());
    container.querySelectorAll('[data-utab]').forEach((b) => { b.onclick = () => { tab = b.dataset.utab; render(); }; });
    container.querySelectorAll('[data-bill]').forEach((b) => { b.onclick = () => { billing = b.dataset.bill; render(); }; });
    container.querySelectorAll('[data-pick-plan]').forEach((b) => {
      b.onclick = () => {
        store.user.plan = b.dataset.pickPlan;
        store.toast(`Switched to BANIk ${b.dataset.pickPlan} plan!`);
        navigate('/new');
      };
    });
  };
  render();
}
