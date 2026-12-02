// BANIk AI — Dedicated /artifacts Hub
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { openSidebar } from './sidebar.js';

export function renderArtifactsHub(container, navigate, callbacks) {
  let tab = 'all';

  const createFromTemplate = (type) => {
    const title = prompt(`New ${type} artifact title:`, `Untitled ${type}`);
    if (!title || !title.trim()) return;
    store.workspace.artifacts.unshift({
      id: 'art-' + Date.now(),
      title: title.trim(),
      type,
      content: `/* BANIk ${type} Artifact:${title.trim()} */\nReady for editing and sharing.`,
      createdAt: 'Just now'
    });
    store.saveWorkspace();
    store.toast(`${type} artifact created!`);
    render();
  };

  const openViewer = (art) => {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = `
      <div class="overlay-backdrop" id="av-bg">
        <div class="modal-card" style="max-width:520px;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:15px 18px;border-bottom:1px solid var(--border-subtle);">
            <div><strong>${art.title}</strong><div style="font-size:12px;color:var(--text-muted);">${art.type} &middot; ${art.createdAt}</div></div>
            <button class="icon-btn" id="av-close">${ICONS.close}</button>
          </div>
          <pre style="margin:16px;padding:14px;background:#1B1C1E;color:#F3F4F6;border-radius:12px;overflow:auto;font-family:var(--font-mono);font-size:13px;">${art.content.replace(/</g, '&lt;')}</pre>
        </div>
      </div>`;
    const close = () => { modalRoot.innerHTML = ''; };
    document.getElementById('av-close').onclick = close;
    document.getElementById('av-bg').onclick = (e) => { if (e.target.id === 'av-bg') close(); };
  };

  const render = () => {
    const list = tab === 'shared' ? [] : store.workspace.artifacts;
    container.innerHTML = `
      <div class="hub-page">
        <header class="ws-topbar">
          <button class="icon-btn" id="ar-menu">${ICONS.sidebar}</button>
        </header>
        <main class="hub-container">
          <div class="hub-header"><h1 class="hub-title">Artifacts</h1></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:20px;flex-wrap:wrap;">
            <div class="hub-tabs">
              <button class="${tab === 'all' ? 'active' : ''}" data-atab="all">All</button>
              <button class="${tab === 'yours' ? 'active' : ''}" data-atab="yours">Yours</button>
              <button class="${tab === 'shared' ? 'active' : ''}" data-atab="shared">Shared with you</button>
            </div>
            <div style="display:flex;gap:4px;">
              <button class="icon-btn" id="ar-plus" title="New">${ICONS.plus}</button>
            </div>
          </div>

          <div style="font-size:13.5px;color:var(--text-muted);">Make something new</div>
          <div class="template-grid">
            <button class="template-card" data-tpl="Docs"><div class="template-thumb thumb-docs">${ICONS.doc}</div><span style="font-size:13.5px;font-weight:500;">Docs</span></button>
            <button class="template-card" data-tpl="Slides"><div class="template-thumb thumb-slides">${ICONS.slides}</div><span style="font-size:13.5px;font-weight:500;">Slides</span></button>
            <button class="template-card" data-tpl="Design"><div class="template-thumb thumb-design">${ICONS.palette}</div><span style="font-size:13.5px;font-weight:500;">Design</span></button>
          </div>

          ${list.length === 0 ? `
            <div class="hub-empty">
              <div style="font-size:38px;opacity:0.7;">${ICONS.artifacts}</div>
              <h3>Your artifacts live here</h3>
              <p>Start from a template above, or ask BANIk to build something in any chat.</p>
            </div>` : `
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${list.map((a) => `
                <button class="landing-card" data-view-art="${a.id}" style="margin:0;padding:15px 16px;text-align:left;display:flex;justify-content:space-between;align-items:center;">
                  <div>
                    <div style="font-weight:600;font-size:15px;">${a.title}</div>
                    <div style="font-size:12.5px;color:var(--text-muted);">${a.type} &middot; ${a.createdAt}</div>
                  </div>
                  <span class="badge-blue">Open</span>
                </button>`).join('')}
            </div>`}
        </main>
      </div>`;

    document.getElementById('ar-menu').onclick = () => openSidebar(navigate, callbacks);
    document.getElementById('ar-plus').onclick = () => createFromTemplate('Docs');
    container.querySelectorAll('[data-atab]').forEach((b) => { b.onclick = () => { tab = b.dataset.atab; render(); }; });
    container.querySelectorAll('[data-tpl]').forEach((b) => { b.onclick = () => createFromTemplate(b.dataset.tpl); });
    container.querySelectorAll('[data-view-art]').forEach((b) => {
      b.onclick = () => {
        const art = store.workspace.artifacts.find((x) => x.id === b.dataset.viewArt);
        if (art) openViewer(art);
      };
    });
  };
  render();
}
