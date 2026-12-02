// BANIk AI — Dedicated /plugins Marketplace Hub
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { openSidebar } from './sidebar.js';
import { PLUGINS_CATALOG } from '../data/pluginsCatalog.js';

export function renderPluginsHub(container, navigate, callbacks) {
  let tab = 'all';
  let q = '';

  const render = () => {
    const matches = PLUGINS_CATALOG.filter((p) => {
      const okQ = (p.name + ' ' + p.desc).toLowerCase().includes(q.toLowerCase());
      if (!okQ) return false;
      if (tab === 'connectors') return p.type.toLowerCase().includes('connector');
      if (tab === 'skills') return p.type.toLowerCase().includes('skill');
      return true;
    });

    const rowHtml = (p) => {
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
    };

    container.innerHTML = `
      <div class="hub-page">
        <header class="ws-topbar">
          <button class="icon-btn" id="pl-menu">${ICONS.sidebar}</button>
        </header>
        <main class="hub-container">
          <div class="hub-header">
            <h1 class="hub-title">Plugins</h1>
            <button class="icon-btn" id="pl-more">${ICONS.more}</button>
          </div>

          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
            <div class="settings-search-wrap" style="margin:0;flex:1;">
              ${ICONS.search}<input id="pl-search" placeholder="Search" value="${q}" />
            </div>
            <button class="btn-primary" id="pl-add-custom" style="width:auto;min-height:38px;padding:6px 14px;font-size:13.5px;">Add ${ICONS.chevDown}</button>
          </div>

          <div class="hub-tabs" style="margin-bottom:20px;">
            <button class="${tab === 'all' ? 'active' : ''}" data-ptab="all">All</button>
            <button class="${tab === 'connectors' ? 'active' : ''}" data-ptab="connectors">Connectors</button>
            <button class="${tab === 'skills' ? 'active' : ''}" data-ptab="skills">Skills</button>
          </div>

          <div style="margin-bottom:22px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong>Your plugins</strong>
              <button id="pl-your-all" style="font-size:13.5px;display:inline-flex;align-items:center;gap:4px;">Show all ${ICONS.arrowRight}</button>
            </div>
            <div style="font-size:13px;color:var(--text-muted);">
              Included: ${store.workspace.installedPlugins.slice(0, 4).join(', ')} (${store.workspace.installedPlugins.length} active)
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>${tab === 'all' ? 'Most used' : tab === 'connectors' ? 'Connectors' : 'Skills'}</strong>
            <span style="font-size:12.5px;color:var(--text-muted);">${matches.length} items</span>
          </div>
          <div>${matches.map(rowHtml).join('')}</div>
        </main>
      </div>`;

    document.getElementById('pl-menu').onclick = () => openSidebar(navigate, callbacks);
    document.getElementById('pl-your-all').onclick = () => callbacks.openSettings('plugins');
    document.getElementById('pl-search').oninput = (e) => { q = e.target.value; render(); document.getElementById('pl-search').focus(); };
    document.getElementById('pl-add-custom').onclick = () => {
      const slug = prompt('Add custom MCP connector or skill name:');
      if (slug && slug.trim()) {
        store.workspace.installedPlugins.push(slug.trim());
        store.saveWorkspace();
        store.toast(`Added "${slug.trim()}" to your plugins!`);
        render();
      }
    };
    container.querySelectorAll('[data-ptab]').forEach((b) => { b.onclick = () => { tab = b.dataset.ptab; render(); }; });
    container.querySelectorAll('[data-toggle-plug]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.togglePlug;
        const idx = store.workspace.installedPlugins.indexOf(id);
        if (idx >= 0) {
          store.workspace.installedPlugins.splice(idx, 1);
          store.toast('Plugin disconnected');
        } else {
          store.workspace.installedPlugins.push(id);
          store.toast('Plugin connected!');
        }
        store.saveWorkspace();
        render();
      };
    });
  };
  render();
}
