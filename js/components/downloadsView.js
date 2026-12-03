// BANIk AI — 1:1 Dedicated /downloads Page (Apps & Extensions: M365, Code, Chrome, Mobile)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';

export function renderDownloadsView(container, navigate) {
  const goBack = () => navigate(store.isAuthenticated() ? '/new' : '/login');
  const triggerInstall = () => {
    window.dispatchEvent(new CustomEvent('banik:install-pwa'));
    store.toast('Use browser menu -> Add to Home screen to install BANIk');
  };

  const row = (label, tag) => `
    <button data-dl-go="/upgrade" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:12px 2px;border-bottom:1px solid var(--border-subtle);font-size:15px;">
      <span style="display:inline-flex;align-items:center;gap:10px;">
        <span style="width:24px;height:24px;border-radius:6px;background:var(--bg-subtle);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--text-secondary);">${tag}</span>
        <span>${label}</span>
      </span>
      <span style="color:var(--text-muted);">&#8599;</span>
    </button>`;

  container.innerHTML = `
    <div class="hub-page">
      <header class="ws-topbar bordered" style="justify-content:flex-start;gap:12px;">
        <button class="icon-btn" id="dl-back">${ICONS.arrowLeft}</button>
        <span style="font-size:16px;font-weight:500;">Apps and extensions</span>
      </header>

      <main class="landing-container" style="padding-top:18px;display:flex;flex-direction:column;gap:18px;">
        <section class="landing-card" style="margin:0;padding:22px;">
          <h2 style="font-size:18px;font-weight:600;margin:0 0 8px;">Microsoft 365</h2>
          <p style="font-size:14.5px;color:var(--text-secondary);margin:0 0 14px;">Analyze data, build presentations, draft documents, and triage your inbox with BANIk alongside you.</p>
          <button class="btn-subtle" data-dl-go="/upgrade" style="width:auto;min-height:36px;padding:6px 14px;margin-bottom:14px;">Upgrade</button>
          <div>${row('Excel', 'XL')}${row('PowerPoint', 'PP')}${row('Word', 'WD')}${row('Outlook', 'OL')}</div>
          <div style="margin-top:16px;background:var(--bg-subtle);border:1px solid var(--border-subtle);border-radius:12px;padding:12px;font-size:12.5px;">
            <div style="background:var(--bg-surface);padding:9px 11px;border-radius:10px;margin-bottom:8px;box-shadow:var(--shadow-xs);">Which names are the top movers in my portfolio and why?</div>
            <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">A1: Ticker &middot; NVEX +8.4% &middot; SLRP +6.1% &middot; MDVR +4.9%</div>
          </div>
        </section>

        <section class="landing-card" style="margin:0;padding:22px;">
          <h2 style="font-size:18px;font-weight:600;margin:0 0 8px;">BANIk Code</h2>
          <p style="font-size:14.5px;color:var(--text-secondary);margin:0 0 14px;">Build, debug, and ship from the desktop app, your terminal, or your IDE.</p>
          <button class="btn-subtle" data-dl-go="/upgrade" style="width:auto;min-height:36px;padding:6px 14px;margin-bottom:14px;">Upgrade</button>
          <div>${row('Desktop app', 'OS')}${row('Terminal', '>_')}${row('VS Code', 'VS')}${row('JetBrains', 'JB')}${row('Slack', 'SL')}</div>
          <div style="margin-top:16px;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:12px;padding:12px;font-family:var(--font-mono);font-size:12px;color:var(--text-secondary);">
            &gt; Fix the auth bug in signup flow
          </div>
        </section>

        <section class="landing-card" style="margin:0;padding:22px;">
          <h2 style="font-size:18px;font-weight:600;margin:0 0 8px;">Chrome</h2>
          <p style="font-size:14.5px;color:var(--text-secondary);margin:0 0 14px;">BANIk navigates, clicks buttons, and fills forms in your browser. Works in Cowork.</p>
          <button class="btn-subtle" data-dl-go="/upgrade" style="width:auto;min-height:36px;padding:6px 14px;">Upgrade</button>
        </section>

        <section class="landing-card" style="margin:0;padding:22px;">
          <h2 style="font-size:18px;font-weight:600;margin:0 0 8px;">Mobile</h2>
          <p style="font-size:14.5px;color:var(--text-secondary);margin:0 0 14px;">Chat hands-free, connect BANIk to your favorite apps, and kick off tasks on the go.</p>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border-subtle);">
            <span style="font-weight:500;">iOS</span>
            <button class="btn-subtle" data-dl-pwa="1" style="width:auto;min-height:34px;padding:5px 14px;font-size:13.5px;">Download</button>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;">
            <span style="font-weight:500;">Android</span>
            <button class="btn-subtle" data-dl-pwa="1" style="width:auto;min-height:34px;padding:5px 14px;font-size:13.5px;">Download</button>
          </div>
        </section>
      </main>
    </div>`;

  document.getElementById('dl-back').onclick = goBack;
  container.querySelectorAll('[data-dl-go]').forEach((b) => { b.onclick = () => navigate(b.dataset.dlGo); });
  container.querySelectorAll('[data-dl-pwa]').forEach((b) => { b.onclick = triggerInstall; });
}
