// BANIk AI — 1:1 /projects Hub (Exact Claude "Create a project" Modal + Inline Search)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { openSidebar } from './sidebar.js';
import { closeOverlaySmooth } from '../utils/motion.js';

export function renderProjectsHub(container, navigate, callbacks) {
  let query = '';
  let sortAsc = false;
  let searchOpen = false;

  const openCreateModal = () => {
    const modalRoot = document.getElementById('modal-root');
    const close = () => closeOverlaySmooth('modal-root', 280);
    modalRoot.innerHTML = `
      <div class="overlay-backdrop" id="cp-bg">
        <div class="modal-card" style="padding:20px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <strong style="font-size:17px;">Create a project</strong>
            <button class="icon-btn" id="cp-close">${ICONS.close}</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div>
              <div class="set-label" style="margin-bottom:6px;">What are you working on?</div>
              <input class="set-input" id="cp-name" placeholder="Name your project" style="border:2px solid #4F86C6;" />
            </div>
            <div>
              <div class="set-label" style="margin-bottom:6px;">What are you trying to achieve?</div>
              <textarea class="set-textarea" id="cp-inst" placeholder="Describe your project, goals, subject, etc..."></textarea>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
              <button class="btn-primary" id="cp-save">Create project</button>
              <button class="btn-subtle" id="cp-cancel">Cancel</button>
            </div>
          </div>
        </div>
      </div>`;
    document.getElementById('cp-close').onclick = close;
    document.getElementById('cp-cancel').onclick = close;
    document.getElementById('cp-bg').onclick = (e) => { if (e.target.id === 'cp-bg') close(); };
    document.getElementById('cp-name')?.focus();
    document.getElementById('cp-save').onclick = () => {
      const name = document.getElementById('cp-name').value.trim();
      if (!name) { store.toast('Please name your project'); return; }
      store.workspace.projects.unshift({
        id: 'proj-' + Date.now(),
        name,
        instructions: document.getElementById('cp-inst').value.trim(),
        updatedAt: 'Just now'
      });
      store.saveWorkspace();
      close();
      renderList();
    };
  };
  container.innerHTML = `
    <div class="hub-page">
      <header class="ws-topbar">
        <button class="icon-btn" id="pr-menu">${ICONS.sidebar}</button>
      </header>
      <main class="hub-container">
        <div class="hub-header">
          <h1 class="hub-title">Projects</h1>
          <div style="display:flex;align-items:center;gap:6px;">
            <button class="icon-btn" id="pr-search-toggle" title="Search">${ICONS.search}</button>
            <button class="icon-btn" id="pr-sort" title="Sort">${ICONS.sort}</button>
            <button class="btn-primary" id="pr-new-top" style="width:auto;min-height:36px;padding:6px 14px;font-size:13.5px;">New project</button>
          </div>
        </div>
        <div id="pr-search-wrap" style="display:none;margin-bottom:14px;">
          <div class="settings-search-wrap" style="margin:0;">
            ${ICONS.search}<input id="pr-search-in" placeholder="Search projects..." />
          </div>
        </div>
        <div id="pr-list"></div>
      </main>
    </div>`;

  const renderList = () => {
    const box = document.getElementById('pr-list');
    if (!box) return;
    let list = store.workspace.projects.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    if (sortAsc) list = [...list].reverse();

    box.innerHTML = list.length === 0 ? `
      <div class="hub-empty">
        <div style="font-size:40px;opacity:0.75;">${ICONS.projects}</div>
        <h3>${query ? 'No matching projects' : 'Looking to start a project?'}</h3>
        <p>${query ? 'Try a different search term.' : 'Upload materials, set custom instructions, and organize conversations in one space.'}</p>
        ${!query ? `<button class="btn-subtle" id="pr-new-empty" style="width:auto;min-height:38px;padding:8px 18px;">New project</button>` : ''}
      </div>` : `
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${list.map((p) => `
          <div class="landing-card" style="margin:0;padding:16px 18px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
            <div style="overflow:hidden;">
              <div style="font-weight:600;font-size:16px;">${p.name}</div>
              <div style="font-size:13px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.instructions || 'No custom instructions yet'} &middot; ${p.updatedAt}</div>
            </div>
            <button class="btn-outline" data-open-proj="${p.id}">Open</button>
          </div>`).join('')}
      </div>`;

    document.getElementById('pr-new-empty')?.addEventListener('click', openCreateModal);
    box.querySelectorAll('[data-open-proj]').forEach((b) => {
      b.onclick = () => {
        const proj = store.workspace.projects.find((x) => x.id === b.dataset.openProj);
        if (proj?.instructions) {
          store.settings.customInstructions = proj.instructions;
          store.saveSettings();
        }
        navigate('/new');
      };
    });
  };

  renderList();
  document.getElementById('pr-menu').onclick = () => openSidebar(navigate, callbacks);
  document.getElementById('pr-new-top').onclick = openCreateModal;
  document.getElementById('pr-sort').onclick = () => { sortAsc = !sortAsc; renderList(); };
  document.getElementById('pr-search-toggle').onclick = () => {
    searchOpen = !searchOpen;
    const w = document.getElementById('pr-search-wrap');
    if (w) w.style.display = searchOpen ? 'block' : 'none';
    if (searchOpen) document.getElementById('pr-search-in')?.focus();
  };
  document.getElementById('pr-search-in').oninput = (e) => { query = e.target.value; renderList(); };
}
