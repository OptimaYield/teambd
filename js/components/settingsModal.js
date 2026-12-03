// BANIk AI — Zero-Flicker 9-Tab Settings Engine (Smooth Shell + In-Place Tab Updates)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { authService } from '../config/supabaseClient.js';
import { closeOverlaySmooth } from '../utils/motion.js';

const TABS = [
  { id: 'account', label: 'Account' },
  { id: 'billing', label: 'Billing' },
  { id: 'general', label: 'Appearance' },
  { id: 'personalization', label: 'Your BANIk' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'data-privacy-controls', label: 'Privacy' },
  { id: 'plugins', label: 'Plugins' },
  { id: 'code', label: 'Code' }
];

const BILLING_PERKS = [
  'Chat on web, iOS, Android, and on your desktop',
  'Generate code and visualize data',
  'Write, edit, and create content',
  'Ability to search the web',
  'Memory across conversations',
  'Create files and execute code',
  'Unlock more from BANIk with desktop extensions',
  'Connect Slack and Google Workspace services',
  'Integrate any context or tool through connectors with remote MCP',
  'Extended thinking for complex work',
  'BANIk Design, Slides, and Docs'
];

function renderTabBody(tab, pluginFilter) {
  const s = store.settings;
  const u = store.user;
  const init = (u.displayName || 'U').charAt(0).toUpperCase();

  if (tab === 'account') {
    return `
      <h3 class="set-section-title">Profile</h3>
      <div class="set-row">
        <div class="set-label">Profile photo</div>
        <p class="set-desc">PNG, JPEG, or WebP, up to 10MB.</p>
        <input type="file" id="set-avatar-input" accept="image/*" style="display:none;" />
        <button id="set-avatar-btn" class="avatar-circle" style="width:44px;height:44px;font-size:17px;">
          ${u.avatarUrl ? `<img src="${u.avatarUrl}" style="width:100%;height:100%;object-fit:cover;"/>` : init}
        </button>
      </div>
      <div class="set-row">
        <div class="set-label">Full name</div>
        <input class="set-input" id="set-fullname" value="${u.fullName}" />
      </div>
      <div class="set-row">
        <div class="set-label">What should BANIk call you?</div>
        <input class="set-input" id="set-displayname" value="${u.displayName}" />
      </div>
      <div class="set-row">
        <div class="set-label">What best describes your work?</div>
        <select class="set-select" id="set-workrole">
          <option value="">Select</option>
          ${['Software Engineering', 'Product & Design', 'Research & Science', 'Business & Marketing', 'Student / Education', 'Other']
            .map((r) => `<option value="${r}" ${u.workRole === r ? 'selected' : ''}>${r}</option>`).join('')}
        </select>
      </div>
      <div class="set-row">
        <div class="set-label">Organization ID</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;color:var(--text-muted);font-family:var(--font-mono);">
          <span style="overflow:hidden;text-overflow:ellipsis;">${u.id}</span>
          <button class="icon-btn" id="set-copy-org">${ICONS.copy}</button>
        </div>
      </div>
      <div class="set-row">
        <div class="set-label">Where you're logged in</div>
        <button class="btn-subtle" id="set-logout-all" style="width:auto;min-height:38px;margin:8px 0 12px;">Log out of all devices</button>
        <div style="font-size:12.5px;color:var(--text-muted);">Device: Current Browser &middot; Active now</div>
      </div>`;
  }

  if (tab === 'billing') {
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px;">
        <div style="display:flex;align-items:center;gap:12px;">
          ${ICONS.planFree()}
          <div>
            <div style="font-weight:600;font-size:16px;">${u.plan} plan</div>
            <div style="font-size:13.5px;color:var(--text-secondary);">Try BANIk</div>
          </div>
        </div>
        <button class="btn-primary" id="set-go-upgrade" style="width:auto;min-height:38px;padding:8px 14px;font-size:13.5px;">Upgrade plan</button>
      </div>
      <ul class="plan-list">
        ${BILLING_PERKS.map((p) => `<li>${ICONS.check}<span>${p}</span></li>`).join('')}
      </ul>`;
  }
  if (tab === 'general') {
    return `
      <h3 class="set-section-title">General</h3>
      <div class="set-row">
        <div class="set-label">Theme</div>
        <div class="theme-seg">
          <button data-theme-pick="system" class="${s.theme === 'system' ? 'active' : ''}">${ICONS.monitor}</button>
          <button data-theme-pick="light" class="${s.theme === 'light' ? 'active' : ''}">${ICONS.sun}</button>
          <button data-theme-pick="dark" class="${s.theme === 'dark' ? 'active' : ''}">${ICONS.moon}</button>
        </div>
      </div>
      <div class="set-row">
        <div class="set-label">Interface font</div>
        <select class="set-select" id="set-uifont">
          <option value="sans" ${s.uiFont === 'sans' ? 'selected' : ''}>Default &middot; BANIk Sans</option>
          <option value="system" ${s.uiFont === 'system' ? 'selected' : ''}>System Sans</option>
          <option value="serif" ${s.uiFont === 'serif' ? 'selected' : ''}>BANIk Serif</option>
        </select>
      </div>
      <div class="set-row">
        <div class="set-label">Response font</div>
        <select class="set-select" id="set-respfont">
          <option value="serif" ${s.responseFont === 'serif' ? 'selected' : ''}>BANIk Serif</option>
          <option value="sans" ${s.responseFont === 'sans' ? 'selected' : ''}>BANIk Sans</option>
          <option value="mono" ${s.responseFont === 'mono' ? 'selected' : ''}>Monospace</option>
        </select>
      </div>
      <div class="set-row">
        <div class="set-label">Transcript width</div>
        <select class="set-select" id="set-width">
          <option value="narrow" ${s.transcriptWidth === 'narrow' ? 'selected' : ''}>Narrow</option>
          <option value="standard" ${s.transcriptWidth === 'standard' ? 'selected' : ''}>Standard</option>
          <option value="wide" ${s.transcriptWidth === 'wide' ? 'selected' : ''}>Wide</option>
        </select>
      </div>
      <h3 class="set-section-title" style="margin-top:20px;">Accessibility</h3>
      <div class="set-row">
        <div class="set-label">Motion</div>
        <p class="set-desc">Reduce motion in the app, or follow your system setting.</p>
        <select class="set-select" id="set-motion">
          <option value="system" ${s.motion === 'system' ? 'selected' : ''}>System</option>
          <option value="reduce" ${s.motion === 'reduce' ? 'selected' : ''}>Reduce</option>
          <option value="default" ${s.motion === 'default' ? 'selected' : ''}>Default</option>
        </select>
      </div>
      <div class="set-row">
        <div class="set-label">Contrast</div>
        <p class="set-desc">Increase color contrast for text and UI, or follow your system setting.</p>
        <select class="set-select" id="set-contrast">
          <option value="system" ${s.contrast === 'system' ? 'selected' : ''}>System</option>
          <option value="high" ${s.contrast === 'high' ? 'selected' : ''}>High</option>
          <option value="default" ${s.contrast === 'default' ? 'selected' : ''}>Default</option>
        </select>
      </div>`;
  }

  if (tab === 'personalization') {
    return `
      <h3 class="set-section-title">Instructions</h3>
      <p class="set-desc">BANIk will keep these in mind across chats and Cowork within BANIk's guidelines.</p>
      <textarea class="set-textarea" id="set-instructions" placeholder="e.g. keep explanations brief and to the point">${s.customInstructions}</textarea>
      <h3 class="set-section-title" style="margin-top:22px;">Memory</h3>
      <div class="set-row">
        <div class="set-label">Generate memory from chats</div>
        <p class="set-desc">Allow BANIk to generate memory from your chats.</p>
        <label class="banik-switch"><input type="checkbox" data-set-toggle="generateMemory" ${s.generateMemory ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
      </div>
      <div class="set-row">
        <div class="set-label">BANIk's memory</div>
        <p class="set-desc">View, add to, edit, or delete what's in memory (${store.workspace.memories.length} saved).</p>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <input class="set-input" id="set-mem-in" placeholder="Add a memory note..." style="flex:1;" />
          <button class="btn-subtle" id="set-add-mem" style="width:auto;min-height:38px;padding:6px 14px;">Save</button>
        </div>
      </div>`;
  }
  if (tab === 'capabilities') {
    const c = s.capabilities;
    return `
      <h3 class="set-section-title">Capabilities</h3>
      <div class="set-row">
        <div class="set-label">Artifacts</div>
        <p class="set-desc">Let BANIk open code, documents, and designs in their own window next to your chat.<br/>Required for "Create and edit files"</p>
        <label class="banik-switch"><input type="checkbox" data-cap="artifacts" ${c.artifacts ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
      </div>
      <div class="set-row">
        <div class="set-label">Charts and diagrams in chat</div>
        <p class="set-desc">Let BANIk draw interactive charts and diagrams right in your chat.</p>
        <label class="banik-switch"><input type="checkbox" data-cap="charts" ${c.charts ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
      </div>
      <div class="set-row">
        <div class="set-label">Create and edit files</div>
        <p class="set-desc">Let BANIk make and edit files you can download: docs, spreadsheets, presentations, PDFs, and data reports.</p>
        <label class="banik-switch"><input type="checkbox" data-cap="files" ${c.files ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
        <div class="set-subcard">
          <div class="set-label">Use the internet while making files</div>
          <p class="set-desc">Allow BANIk to access common package managers to install libraries for data analysis and file processing.</p>
          <label class="banik-switch"><input type="checkbox" data-cap="internetFiles" ${c.internetFiles ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
        </div>
      </div>`;
  }

  if (tab === 'notifications') {
    const n = s.notifications;
    return `
      <h3 class="set-section-title">Push notifications</h3>
      <div class="set-row">
        <div class="set-label">Finished responses</div>
        <p class="set-desc">When BANIk finishes responding. Useful for long tasks.</p>
        <label class="banik-switch"><input type="checkbox" data-notif="pushFinished" ${n.pushFinished ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
      </div>
      <h3 class="set-section-title" style="margin-top:20px;">Email notifications</h3>
      <div class="set-row">
        <div class="set-label">Mentions and replies</div>
        <p class="set-desc">Get an email when someone @mentions you on an artifact or replies in a thread.</p>
        <label class="banik-switch"><input type="checkbox" data-notif="emailMentions" ${n.emailMentions ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
      </div>
      <div class="set-row">
        <div class="set-label">Comments on your artifacts</div>
        <p class="set-desc">Get an email when someone comments on an artifact you own.</p>
        <label class="banik-switch"><input type="checkbox" data-notif="emailComments" ${n.emailComments ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
      </div>
      <div class="set-row">
        <div class="set-label">Artifacts shared with you</div>
        <p class="set-desc">Get an email when someone shares an artifact with you.</p>
        <label class="banik-switch"><input type="checkbox" data-notif="emailShared" ${n.emailShared ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
      </div>`;
  }

  if (tab === 'data-privacy-controls') {
    const p = s.privacy;
    return `
      <h3 class="set-section-title">Privacy</h3>
      <p class="set-desc">BANIk believes in transparent data practices. Visit our <button class="link-blue" id="set-priv-link">Privacy Policy</button> for details.</p>
      <button class="sheet-row" id="set-how-protect"><span>How we protect your data</span>${ICONS.chevRight}</button>
      <button class="sheet-row" id="set-how-use"><span>How we use your data</span>${ICONS.chevRight}</button>
      <h3 class="set-section-title" style="margin-top:20px;">Preferences</h3>
      <div class="set-row">
        <div class="set-label">Location metadata</div>
        <p class="set-desc">Allow BANIk to use coarse location metadata (city/region) to improve product experiences.</p>
        <label class="banik-switch"><input type="checkbox" data-priv="locationMetadata" ${p.locationMetadata ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
      </div>
      <div class="set-row">
        <div class="set-label">Your privacy choices</div>
        <button class="btn-subtle" id="set-manage-priv" style="width:auto;min-height:36px;padding:6px 14px;margin-top:6px;">Manage</button>
      </div>
      <div class="set-row">
        <div class="set-label">Help improve our AI models</div>
        <p class="set-desc">Allow the use of your chats and coding sessions to train and improve BANIk AI models.</p>
        <label class="banik-switch"><input type="checkbox" data-priv="helpImprove" ${p.helpImprove ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
      </div>`;
  }

  if (tab === 'plugins') {
    const list = store.workspace.installedPlugins.filter((id) => id.toLowerCase().includes(pluginFilter.toLowerCase()));
    return `
      <div class="settings-search-wrap" style="margin:0 0 12px;">
        ${ICONS.search}<input id="set-plug-filter" placeholder="Filter your plugins" value="${pluginFilter}" />
      </div>
      <div style="font-weight:600;margin:12px 0 4px;">Active</div>
      <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;">Included</div>
      <div id="set-plug-list">${list.map((slug) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--border-subtle);">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="icon-btn" style="border:1px solid var(--border-subtle);">${ICONS.plug}</span>
            <div>
              <div style="font-weight:500;display:flex;align-items:center;gap:4px;">${slug} ${ICONS.verified}</div>
              <div style="font-size:12.5px;color:var(--text-muted);">Skill &middot; From BANIk</div>
            </div>
          </div>
          <button class="icon-btn" data-use-skill="${slug}">${ICONS.chatBubble}</button>
        </div>`).join('')}</div>
      <button class="link-blue" id="set-browse-plugs" style="margin-top:14px;display:inline-block;font-size:14.5px;">Browse plugins</button>`;
  }

  return `
    <div class="set-subcard" style="background:var(--bg-surface);">
      <div style="font-weight:600;font-size:16px;margin-bottom:6px;">BANIk Code</div>
      <p class="set-desc">BANIk understands your codebase and helps you build, debug, and ship faster. Upgrade your plan to get started.</p>
      <button class="btn-primary" id="set-code-upgrade" style="width:auto;padding:10px 16px;">Upgrade to Pro, Max, or Ultra &#8599;</button>
    </div>`;
}
export function openSettingsModal(initialTab = 'account', navigate) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;
  let activeTab = initialTab;
  let pluginFilter = '';
  const close = () => closeOverlaySmooth('modal-root', 280);

  modalRoot.innerHTML = `
    <div class="overlay-backdrop" id="set-bg">
      <div class="settings-modal modal-card">
        <div class="settings-head">
          <strong style="font-size:17px;">Settings</strong>
          <button class="icon-btn" id="set-close">${ICONS.close}</button>
        </div>
        <div class="settings-search-wrap">
          ${ICONS.search}
          <input id="set-global-search" placeholder="Search" />
        </div>
        <div class="settings-tabs" id="set-tabs">
          ${TABS.map((t) => `<button class="settings-tab ${activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`).join('')}
        </div>
        <div class="settings-body" id="set-body"></div>
      </div>
    </div>`;

  const renderBody = () => {
    const body = document.getElementById('set-body');
    if (!body) return;
    body.innerHTML = renderTabBody(activeTab, pluginFilter);
    body.scrollTop = 0;

    modalRoot.querySelectorAll('[data-tab]').forEach((b) => {
      const isAct = b.dataset.tab === activeTab;
      b.classList.toggle('active', isAct);
      if (isAct) b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });

    document.getElementById('set-avatar-btn')?.addEventListener('click', () => document.getElementById('set-avatar-input')?.click());
    document.getElementById('set-avatar-input')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => { store.user.avatarUrl = reader.result; renderBody(); };
      reader.readAsDataURL(file);
    });
    document.getElementById('set-fullname')?.addEventListener('change', (e) => {
      store.user.fullName = e.target.value.trim() || 'User';
      authService.updateUser({ full_name: store.user.fullName }).catch(() => {});
    });
    document.getElementById('set-displayname')?.addEventListener('change', (e) => {
      store.user.displayName = e.target.value.trim() || 'User';
      authService.updateUser({ display_name: store.user.displayName }).catch(() => {});
    });
    document.getElementById('set-workrole')?.addEventListener('change', (e) => { store.user.workRole = e.target.value; });
    document.getElementById('set-copy-org')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(store.user.id); store.toast('Organization ID copied');
    });
    document.getElementById('set-logout-all')?.addEventListener('click', async () => {
      try { await authService.signOut('global'); } catch {}
      store.clearAuth(); close(); navigate('/login');
    });
    document.getElementById('set-go-upgrade')?.addEventListener('click', () => { close(); navigate('/upgrade'); });
    document.getElementById('set-code-upgrade')?.addEventListener('click', () => { close(); navigate('/upgrade'); });

    body.querySelectorAll('[data-theme-pick]').forEach((b) => {
      b.onclick = () => {
        store.settings.theme = b.dataset.themePick;
        store.saveSettings();
        body.querySelectorAll('[data-theme-pick]').forEach((x) => x.classList.toggle('active', x.dataset.themePick === store.settings.theme));
      };
    });
    document.getElementById('set-uifont')?.addEventListener('change', (e) => { store.settings.uiFont = e.target.value; store.saveSettings(); });
    document.getElementById('set-respfont')?.addEventListener('change', (e) => { store.settings.responseFont = e.target.value; store.saveSettings(); });
    document.getElementById('set-width')?.addEventListener('change', (e) => { store.settings.transcriptWidth = e.target.value; store.saveSettings(); });
    document.getElementById('set-motion')?.addEventListener('change', (e) => { store.settings.motion = e.target.value; store.saveSettings(); });
    document.getElementById('set-contrast')?.addEventListener('change', (e) => { store.settings.contrast = e.target.value; store.saveSettings(); });
    document.getElementById('set-instructions')?.addEventListener('change', (e) => { store.settings.customInstructions = e.target.value; store.saveSettings(); });
    document.getElementById('set-add-mem')?.addEventListener('click', () => {
      const inp = document.getElementById('set-mem-in');
      const mem = inp?.value.trim();
      if (!mem) return;
      store.workspace.memories.unshift({ id: 'mem-' + Date.now(), text: mem, createdAt: 'Just now' });
      store.saveWorkspace();
      renderBody();
    });
    body.querySelectorAll('[data-set-toggle]').forEach((el) => { el.onchange = () => { store.settings[el.dataset.setToggle] = el.checked; store.saveSettings(); }; });
    body.querySelectorAll('[data-cap]').forEach((el) => { el.onchange = () => { store.settings.capabilities[el.dataset.cap] = el.checked; store.saveSettings(); }; });
    body.querySelectorAll('[data-notif]').forEach((el) => { el.onchange = () => { store.settings.notifications[el.dataset.notif] = el.checked; store.saveSettings(); }; });
    body.querySelectorAll('[data-priv]').forEach((el) => { el.onchange = () => { store.settings.privacy[el.dataset.priv] = el.checked; store.saveSettings(); }; });
    document.getElementById('set-priv-link')?.addEventListener('click', () => { close(); navigate('/legal/privacy-policy'); });
    document.getElementById('set-how-protect')?.addEventListener('click', () => { close(); navigate('/legal/privacy-policy'); });
    document.getElementById('set-how-use')?.addEventListener('click', () => { close(); navigate('/legal/privacy-policy'); });
    document.getElementById('set-manage-priv')?.addEventListener('click', () => store.toast('Privacy preferences saved'));
    document.getElementById('set-browse-plugs')?.addEventListener('click', () => { close(); navigate('/plugins'); });
    body.querySelectorAll('[data-use-skill]').forEach((b) => { b.onclick = () => { close(); navigate('/new'); }; });
    document.getElementById('set-plug-filter')?.addEventListener('input', (e) => {
      pluginFilter = e.target.value;
      const box = document.getElementById('set-plug-list');
      if (!box) return;
      const filtered = store.workspace.installedPlugins.filter((id) => id.toLowerCase().includes(pluginFilter.toLowerCase()));
      box.innerHTML = filtered.map((slug) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--border-subtle);">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="icon-btn" style="border:1px solid var(--border-subtle);">${ICONS.plug}</span>
            <div><div style="font-weight:500;">${slug}</div><div style="font-size:12.5px;color:var(--text-muted);">Skill &middot; From BANIk</div></div>
          </div>
          <button class="icon-btn" data-use-skill="${slug}">${ICONS.chatBubble}</button>
        </div>`).join('');
    });
  };

  renderBody();
  document.getElementById('set-close').onclick = close;
  document.getElementById('set-bg').onclick = (e) => { if (e.target.id === 'set-bg') close(); };
  modalRoot.querySelectorAll('[data-tab]').forEach((b) => {
    b.onclick = () => { activeTab = b.dataset.tab; renderBody(); };
  });
  document.getElementById('set-global-search').oninput = (e) => {
    const q = e.target.value.toLowerCase().trim();
    const match = TABS.find((t) => t.label.toLowerCase().includes(q));
    if (match && q && match.id !== activeTab) { activeTab = match.id; renderBody(); }
  };
}
