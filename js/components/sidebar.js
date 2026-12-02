// BANIk AI — Full Mobile Sidebar Drawer & 7-Item Profile Bottom Sheet
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { authService } from '../config/supabaseClient.js';

export function closeSidebar() {
  const root = document.getElementById('drawer-root');
  if (root) root.innerHTML = '';
}

export function openSidebar(navigate, callbacks) {
  const root = document.getElementById('drawer-root');
  if (!root) return;
  let query = '';
  let showAll = false;

  const render = () => {
    const initial = (store.user.displayName || 'N').charAt(0).toUpperCase();
    const filtered = store.workspace.chats.filter((c) =>
      c.title.toLowerCase().includes(query.toLowerCase())
    );
    const visibleChats = showAll ? filtered : filtered.slice(0, 6);

    root.innerHTML = `
      <div class="drawer-backdrop" id="sb-backdrop">
        <aside class="sidebar-panel">
          <div class="sidebar-head">
            <button class="icon-btn" id="sb-close">${ICONS.close}</button>
            <span class="font-serif" style="font-size:23px;font-weight:500;">BANIk</span>
          </div>

          <div class="sidebar-scroll">
            <div class="sidebar-search">
              ${ICONS.search}
              <input id="sb-search" placeholder="Search" value="${query}" />
            </div>

            <button class="sidebar-nav-btn primary-new" id="sb-new">
              <span class="sidebar-nav-left">${ICONS.plus}<span>New</span></span>
            </button>

            <button class="sidebar-nav-btn" data-nav="/projects">
              <span class="sidebar-nav-left">${ICONS.projects}<span>Projects</span></span>
            </button>
            <button class="sidebar-nav-btn" data-nav="/artifacts">
              <span class="sidebar-nav-left">${ICONS.artifacts}<span>Artifacts</span></span>
            </button>
            <button class="sidebar-nav-btn" data-nav="/upgrade">
              <span class="sidebar-nav-left">${ICONS.code}<span>Code</span></span>
              <span class="badge-blue">Upgrade</span>
            </button>
            <button class="sidebar-nav-btn" data-nav="/plugins">
              <span class="sidebar-nav-left">${ICONS.plug}<span>Plugins</span></span>
            </button>

            <div style="display:flex;align-items:center;justify-content:space-between;margin:20px 6px 10px;">
              <span style="font-size:13.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                Chats and tasks ${ICONS.chevDown}
              </span>
              <button class="icon-btn" id="sb-filter-btn">${ICONS.filter}</button>
            </div>

            ${store.showCustomizeBanner ? `
              <div class="sidebar-nav-btn" id="sb-customize" style="padding:8px 10px;">
                <span class="sidebar-nav-left" style="font-weight:400;">
                  <span>&#129330;</span><span>Customize BANIk for you</span>
                </span>
                <span style="display:inline-flex;align-items:center;gap:8px;">
                  <span class="badge-blue">Try</span>
                  <span id="sb-dismiss-custom" style="color:var(--text-muted);">${ICONS.close}</span>
                </span>
              </div>` : ''}

            <div id="sb-chat-list">
              ${visibleChats.map((c) => `
                <button class="sidebar-nav-btn" data-chat-id="${c.id}" style="font-weight:400;padding:9px 10px;">
                  <span class="sidebar-nav-left" style="overflow:hidden;">
                    <span style="color:var(--text-muted);font-size:10px;">&#9675;</span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${c.title}</span>
                  </span>
                </button>`).join('') || `<div style="padding:10px;font-size:13px;color:var(--text-muted);">No matching chats</div>`}
            </div>

            ${filtered.length > 0 ? `
              <button id="sb-view-all" style="padding:10px;font-size:14px;color:var(--text-muted);">
                ${showAll ? 'Show less' : 'View all'}
              </button>` : ''}
          </div>

          <div class="sidebar-footer">
            <button id="sb-profile-btn" style="display:flex;align-items:center;gap:10px;font-size:14px;font-weight:500;">
              <span class="avatar-circle">
                ${store.user.avatarUrl ? `<img src="${store.user.avatarUrl}" style="width:100%;height:100%;object-fit:cover;"/>` : initial}
              </span>
              <span>${store.user.displayName}</span>
              <span style="color:var(--text-muted);font-weight:400;">&middot; ${store.user.plan}</span>
              ${ICONS.chevDown}
            </button>
            <button class="icon-btn" id="sb-apps-icon" title="Apps & Extensions">${ICONS.device}</button>
          </div>
        </aside>
      </div>`;

    document.getElementById('sb-close').onclick = closeSidebar;
    document.getElementById('sb-backdrop').onclick = (e) => { if (e.target.id === 'sb-backdrop') closeSidebar(); };
    document.getElementById('sb-search').oninput = (e) => { query = e.target.value; render(); document.getElementById('sb-search').focus(); };
    document.getElementById('sb-new').onclick = () => { store.activeChatId = null; store.isIncognito = false; closeSidebar(); navigate('/new'); };
    document.getElementById('sb-filter-btn').onclick = () => store.toast('Showing all chats and tasks');
    document.getElementById('sb-view-all')?.addEventListener('click', () => { showAll = !showAll; render(); });
    document.getElementById('sb-apps-icon').onclick = () => { closeSidebar(); openAppsModal(); };
    document.getElementById('sb-profile-btn').onclick = () => openProfileSheet(navigate, callbacks);

    const customRow = document.getElementById('sb-customize');
    if (customRow) {
      customRow.onclick = (e) => {
        if (e.target.closest('#sb-dismiss-custom')) {
          store.showCustomizeBanner = false;
          render();
          return;
        }
        closeSidebar();
        callbacks.openSettings('personalization');
      };
    }

    root.querySelectorAll('[data-nav]').forEach((b) => {
      b.onclick = () => { closeSidebar(); navigate(b.dataset.nav); };
    });
    root.querySelectorAll('[data-chat-id]').forEach((b) => {
      b.onclick = () => {
        store.activeChatId = b.dataset.chatId;
        store.isIncognito = false;
        closeSidebar();
        navigate(`/chat/${b.dataset.chatId}`);
      };
    });
  };

  render();
}
export function openProfileSheet(navigate, callbacks) {
  const sheetRoot = document.getElementById('sheet-root');
  if (!sheetRoot) return;
  const closeSheet = () => { sheetRoot.innerHTML = ''; };

  sheetRoot.innerHTML = `
    <div class="sheet-backdrop" id="prof-sheet-bg">
      <div class="bottom-sheet">
        <div class="sheet-handle"></div>
        <div style="font-size:13.5px;color:var(--text-muted);padding:4px 6px 10px;">${store.user.email}</div>

        <button class="sheet-row" id="ps-settings">
          <span class="sheet-row-left">${ICONS.settings}<span>Settings</span></span>
        </button>
        <button class="sheet-row" id="ps-lang">
          <span class="sheet-row-left">${ICONS.globe}<span>Language</span></span>
        </button>
        <button class="sheet-row" id="ps-help">
          <span class="sheet-row-left">${ICONS.help}<span>Get help</span></span>
        </button>
        <button class="sheet-row" id="ps-learn">
          <span class="sheet-row-left">${ICONS.info}<span>Learn more</span></span>
          ${ICONS.chevRight}
        </button>

        <div style="height:1px;background:var(--border-subtle);margin:8px 0;"></div>

        <button class="sheet-row" id="ps-upgrade">
          <span class="sheet-row-left">${ICONS.upgrade}<span>Upgrade plan</span></span>
        </button>
        <button class="sheet-row" id="ps-apps">
          <span class="sheet-row-left">${ICONS.device}<span>Get apps and extensions</span></span>
        </button>

        <div style="height:1px;background:var(--border-subtle);margin:8px 0;"></div>

        <button class="sheet-row" id="ps-logout">
          <span class="sheet-row-left">${ICONS.logout}<span>Log out</span></span>
        </button>
      </div>
    </div>`;

  document.getElementById('prof-sheet-bg').onclick = (e) => { if (e.target.id === 'prof-sheet-bg') closeSheet(); };
  document.getElementById('ps-settings').onclick = () => { closeSheet(); closeSidebar(); callbacks.openSettings('account'); };
  document.getElementById('ps-lang').onclick = () => { closeSheet(); callbacks.openLanguage(); };
  document.getElementById('ps-help').onclick = () => { closeSheet(); closeSidebar(); callbacks.openSupport(); };
  document.getElementById('ps-upgrade').onclick = () => { closeSheet(); closeSidebar(); navigate('/upgrade'); };
  document.getElementById('ps-apps').onclick = () => { closeSheet(); closeSidebar(); openAppsModal(); };
  document.getElementById('ps-learn').onclick = () => {
    closeSheet();
    closeSidebar();
    navigate('/legal/privacy-policy');
  };
  document.getElementById('ps-logout').onclick = async () => {
    closeSheet();
    closeSidebar();
    try { await authService.signOut(); } catch {}
    store.clearAuth();
    store.toast('Logged out successfully');
    navigate('/login');
  };
}

function openAppsModal() {
  const modalRoot = document.getElementById('modal-root');
  modalRoot.innerHTML = `
    <div class="overlay-backdrop" id="apps-modal-bg">
      <div class="modal-card">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border-subtle);">
          <strong style="font-size:16px;">Get BANIk apps &amp; extensions</strong>
          <button class="icon-btn" id="close-apps-m">${ICONS.close}</button>
        </div>
        <div style="padding:16px 20px;display:flex;flex-direction:column;gap:10px;">
          <button class="btn-subtle" data-app="BANIk for iOS & Android">Mobile App (PWA / Install)</button>
          <button class="btn-subtle" data-app="BANIk Desktop">BANIk for Windows &amp; Mac</button>
          <button class="btn-subtle" data-app="BANIk in Chrome">BANIk Chrome Extension</button>
          <button class="btn-subtle" data-app="BANIk for Google Workspace">BANIk for Google Workspace</button>
          <button class="btn-subtle" data-app="BANIk for Microsoft 365">BANIk for Microsoft 365</button>
        </div>
      </div>
    </div>`;
  const close = () => { modalRoot.innerHTML = ''; };
  document.getElementById('close-apps-m').onclick = close;
  document.getElementById('apps-modal-bg').onclick = (e) => { if (e.target.id === 'apps-modal-bg') close(); };
  modalRoot.querySelectorAll('[data-app]').forEach((b) => {
    b.onclick = () => { store.toast(`${b.dataset.app} — ready to install!`); close(); };
  });
}
