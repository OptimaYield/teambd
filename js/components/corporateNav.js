// BANIk AI — Corporate Topbar, Try Dropdown & Full-Screen Dark Nav Drawer (1:1 Claude)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { DARK_DRAWER_NAV, RESEARCH_CARDS, DARK_FOOTER_GROUPS } from '../data/legalDocs.js';
import { closeOverlaySmooth } from '../utils/motion.js';

const MENU_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';

export function renderCorporateHeaderHtml() {
  return `
    <header class="legal-topbar" style="position:sticky;top:0;z-index:45;">
      <button id="corp-logo" aria-label="BANIk Home">${ICONS.monogram('var(--text-primary)', 26)}</button>
      <div style="display:flex;align-items:center;gap:6px;position:relative;">
        <button class="sticky-try-pill" id="corp-try-btn" style="display:inline-flex;align-items:center;gap:5px;padding:7px 13px;">
          <span>Try BANIk</span>${ICONS.chevDown}
        </button>
        <div id="corp-try-menu" style="display:none;position:absolute;top:42px;right:44px;width:155px;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:12px;box-shadow:var(--shadow-modal);padding:6px;z-index:60;">
          <button class="sheet-row" id="corp-go-ai" style="padding:10px 12px;font-size:14.5px;">BANIk AI</button>
          <button class="sheet-row" id="corp-go-console" style="padding:10px 12px;font-size:14.5px;">Console</button>
        </div>
        <button class="icon-btn" id="corp-search-btn" title="Search">${ICONS.search}</button>
        <button class="icon-btn" id="corp-menu-btn" title="Menu">${MENU_SVG}</button>
      </div>
    </header>`;
}

export function bindCorporateHeader(container, navigate) {
  const goAi = () => navigate(store.isAuthenticated() ? '/new' : '/login');
  const tryBtn = container.querySelector('#corp-try-btn');
  const tryMenu = container.querySelector('#corp-try-menu');

  container.querySelector('#corp-logo')?.addEventListener('click', () => navigate('/company'));
  tryBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = tryMenu.style.display === 'block';
    tryMenu.style.display = open ? 'none' : 'block';
    tryBtn.style.background = open ? '' : 'var(--cta-bg)';
    tryBtn.style.color = open ? '' : 'var(--cta-text)';
  });
  document.addEventListener('click', () => {
    if (tryMenu && tryMenu.style.display === 'block') {
      tryMenu.style.display = 'none';
      if (tryBtn) { tryBtn.style.background = ''; tryBtn.style.color = ''; }
    }
  });
  container.querySelector('#corp-go-ai')?.addEventListener('click', goAi);
  container.querySelector('#corp-go-console')?.addEventListener('click', () => navigate('/upgrade'));
  container.querySelector('#corp-search-btn')?.addEventListener('click', () => navigate('/search'));
  container.querySelector('#corp-menu-btn')?.addEventListener('click', () => openCorporateDrawer(navigate, false));
}
