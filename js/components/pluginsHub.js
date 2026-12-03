// BANIk AI — Smooth /plugins Marketplace Hub (Zero-Flicker Search & Custom Modal)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { openSidebar } from './sidebar.js';
import { PLUGINS_CATALOG } from '../data/pluginsCatalog.js';
import { closeOverlaySmooth } from '../utils/motion.js';

export function renderPluginsHub(container, navigate, callbacks) {
  let tab = 'all';
  let q = '';

  const openCustomModal = () => {
    const modalRoot = document.getElementById('modal-root');
    const close = () => closeOverlaySmooth('modal-root', 280);
    modalRoot.innerHTML = `
      <div class="overlay-backdrop" id="plm-bg">
        <div class="modal-card">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border-subtle);">
            <strong style="font-size:16px;">Add custom connector or skill</strong>
            <button class="icon-btn" id="plm-close">${ICONS.close}</button>
          </div>
          <div style="padding:18px 20px;display:flex;flex-direction:column;gap:12px;">
            <div>
              <div class="set-label">Connector or skill name</div>
              <input class="set-input" id="plm-name" placeholder="e.g. Notion MCP or Custom API" />
            </div>
            <button class="btn-primary" id="plm-save">Add plugin</button>
          </div>
        </div>
      </div>`;
    document.getElementById('plm-close').onclick = close;
    document.getElementById('plm-bg').onclick = (e) => { if (e.target.id === 'plm-bg') close(); };
    document.getElementById('plm-save').onclick = () => {
      const slug = document.getElementById('plm-name').value.trim();
      if (!slug) return;
      if (!store.workspace.installedPlugins.includes(slug)) {
        store.workspace.installedPlugins.push(slug);
        store.saveWorkspace();
      }
      close();
      renderList();
    };
  };

  container.innerHTML = `
    <div class="hub-page">
      <header class="ws-topbar">
        <button class="icon-btn" id="pl-menu">${ICONS.sidebar}</button>
      </header>
      <main class="hub-container">
        <div class="hub-header">
          <h1 class="hub-title">Plugins</h1>
          <button class="icon-btn" id="pl-more" title="Plugin settings">${ICONS.more}</button>
        </div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
          <div class="settings-search-wrap" style="margin:0;flex:1;">
            ${ICONS.search}<input id="pl-search" placeholder="Search" />
          </div>
          <button class="btn-primary" id="pl-add-custom" style="width:auto;min-height:38px;padding:6px 14px;font-size:13.5px;">Add ${ICONS.chevDown}</button>
        </div>
        <div class="hub-tabs" style="margin-bottom:20px;">
          <button class="active" data-ptab="all">All</button>
          <button data-ptab="connectors">Connectors</button>
          <button data-ptab="skills">Skills</button>
        </div>
        <div style="margin-bottom:22px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>Your plugins</strong>
            <button id="pl-your-all" style="font-size:13.5px;display:inline-flex;align-items:center;gap:4px;">Show all ${ICONS.arrowRight}</button>
          </div>
          <div id="pl-active-summary" style="font-size:13px;color:var(--text-muted);"></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong id="pl-section-title">Most used</strong>
          <span id="pl-count" style="font-size:12.5px;color:var(--text-muted);"></span>
        </div>
        <div id="pl-list"></div>
      </main>
    </div>`;
  const renderList = () => {
    const matches = PLUGINS_CATALOG.filter((p) => {
      const okQ = (p.name + ' ' + p.desc).toLowerCase().includes(q.toLowerCase());
      if (!okQ) return false;
      if (tab === 'connectors') return p.type.toLowerCase().includes('connector');
      if (tab === 'skills') return p.type.toLowerCase().includes('skill');
      return true;
    });

    const sumEl = document.getElementById('pl-active-summary');
    const titleEl = document.getElementById('pl-section-title');
    const countEl = document.getElementById('pl-count');
    const listEl = document.getElementById('pl-list');
    if (!listEl) return;

    if (sumEl) sumEl.textContent = `Included: ${store.workspace.installedPlugins.slice(0, 4).join(', ')} (${store.workspace.installedPlugins.length} active)`;
    if (titleEl) titleEl.textContent = tab === 'all' ? 'Most used' : tab === 'connectors' ? 'Connectors' : 'Skills';
    if (countEl) countEl.textContent = `${matches.length} items`;

    listEl.innerHTML = matches.map((p) => {
      const active = store.workspace.installedPlugins.includes(p.id);
      return `
        <div class="plugin-row">
          <div style="display:flex;align-items:flex-start;gap:12px;overflow:hidden;">
            <div class="plugin-icon" style="background:${p.color};color:${p.text};">${p.tag}</div>
            <div style="overflow:hidden;">
              <div style="font-weight:600;display:flex;align-items:center;gap:5px;">${p.name} ${ICONS.verified}</div>
              <div style="font-size:13px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.desc}</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${p.type} &middot; ${p.by}</div>
            </div>
          </div>
          <button class="plugin-add-btn ${active ? 'installed' : ''}" data-toggle-plug="${p.id}">
            ${active ? ICONS.check : ICONS.plus}
          </button>
        </div>`;
    }).join('');

    listEl.querySelectorAll('[data-toggle-plug]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.togglePlug;
        const idx = store.workspace.installedPlugins.indexOf(id);
        if (idx >= 0) store.workspace.installedPlugins.splice(idx, 1);
        else store.workspace.installedPlugins.push(id);
        store.saveWorkspace();
        renderList();
      };
    });
  };

  renderList();
  document.getElementById('pl-menu').onclick = () => openSidebar(navigate, callbacks);
  document.getElementById('pl-more').onclick = () => callbacks.openSettings('plugins');
  document.getElementById('pl-your-all').onclick = () => callbacks.openSettings('plugins');
  document.getElementById('pl-add-custom').onclick = openCustomModal;
  document.getElementById('pl-search').oninput = (e) => { q = e.target.value; renderList(); };
  container.querySelectorAll('[data-ptab]').forEach((b) => {
    b.onclick = () => {
      tab = b.dataset.ptab;
      container.querySelectorAll('[data-ptab]').forEach((x) => x.classList.toggle('active', x.dataset.ptab === tab));
      renderList();
    };
  });
}
