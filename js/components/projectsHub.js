// BANIk AI — Dedicated /projects Hub
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { openSidebar } from './sidebar.js';

export function renderProjectsHub(container, navigate, callbacks) {
  let query = '';
  let sortAsc = false;

  const openCreateModal = () => {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = `
      <div class="overlay-backdrop" id="cp-bg">
        <div class="modal-card">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border-subtle);">
            <strong style="font-size:16px;">Create a new project</strong>
            <button class="icon-btn" id="cp-close">${ICONS.close}</button>
          </div>
          <div style="padding:18px 20px;display:flex;flex-direction:column;gap:12px;">
            <div>
              <div class="set-label">Project name</div>
              <input class="set-input" id="cp-name" placeholder="e.g. Website Redesign" />
            </div>
            <div>
              <div class="set-label">Custom instructions (optional)</div>
              <textarea class="set-textarea" id="cp-inst" placeholder="How should BANIk behave in this project?"></textarea>
            </div>
            <button class="btn-primary" id="cp-save">Create project</button>
          </div>
        </div>
      </div>`;
    const close = () => { modalRoot.innerHTML = ''; };
    document.getElementById('cp-close').onclick = close;
    document.getElementById('cp-bg').onclick = (e) => { if (e.target.id === 'cp-bg') close(); };
    document.getElementById('cp-save').onclick = () => {
      const name = document.getElementById('cp-name').value.trim();
      if (!name) { store.toast('Please enter a project name'); return; }
      store.workspace.projects.unshift({
        id: 'proj-' + Date.now(),
        name,
        instructions: document.getElementById('cp-inst').value.trim(),
        updatedAt: 'Just now'
      });
      store.saveWorkspace();
      close();
      store.toast(`Project "${name}" created!`);
      render();
    };
  };

  const render = () => {
    let list = store.workspace.projects.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    if (sortAsc) list = [...list].reverse();

    container.innerHTML = `
      <div class="hub-page">
        <header class="ws-topbar">
          <button class="icon-btn" id="pr-menu">${ICONS.sidebar}</button>
        </header>
        <main class="hub-container">
          <div class="hub-header">
            <h1 class="hub-title">Projects</h1>
            <div style="display:flex;align-items:center;gap:6px;">
              <button class="icon-btn" id="pr-search-toggle">${ICONS.search}</button>
              <button class="icon-btn" id="pr-sort">${ICONS.sort}</button>
              <button class="btn-primary" id="pr-new-top" style="width:auto;min-height:36px;padding:6px 14px;font-size:13.5px;">New project</button>
            </div>
          </div>

          ${list.length === 0 ? `
            <div class="hub-empty">
              <div style="font-size:40px;opacity:0.75;">${ICONS.projects}</div>
              <h3>Looking to start a project?</h3>
              <p>Upload materials, set custom instructions, and organize conversations in one space.</p>
              <button class="btn-subtle" id="pr-new-empty" style="width:auto;min-height:38px;padding:8px 18px;">New project</button>
            </div>` : `
            <div style="display:flex;flex-direction:column;gap:12px;">
              ${list.map((p) => `
                <div class="landing-card" style="margin:0;padding:16px 18px;display:flex;justify-content:space-between;align-items:center;">
                  <div>
                    <div style="font-weight:600;font-size:16px;">${p.name}</div>
                    <div style="font-size:13px;color:var(--text-muted);">${p.instructions || 'No custom instructions yet'} &middot; ${p.updatedAt}</div>
                  </div>
                  <button class="btn-outline" data-open-proj="${p.id}">Open</button>
                </div>`).join('')}
            </div>`}
        </main>
      </div>`;

    document.getElementById('pr-menu').onclick = () => openSidebar(navigate, callbacks);
    document.getElementById('pr-new-top').onclick = openCreateModal;
    document.getElementById('pr-new-empty')?.addEventListener('click', openCreateModal);
    document.getElementById('pr-sort').onclick = () => { sortAsc = !sortAsc; render(); };
    document.getElementById('pr-search-toggle').onclick = () => {
      const q = prompt('Search projects:', query);
      if (q !== null) { query = q; render(); }
    };
    container.querySelectorAll('[data-open-proj]').forEach((b) => {
      b.onclick = () => { store.toast('Project workspace opened'); navigate('/new'); };
    });
  };
  render();
}
