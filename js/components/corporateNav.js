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
  container.querySelector('#corp-search-btn')?.addEventListener('click', () => openCorporateDrawer(navigate, true));
  container.querySelector('#corp-menu-btn')?.addEventListener('click', () => openCorporateDrawer(navigate, false));
}
export function openCorporateDrawer(navigate, focusSearch = false) {
  const root = document.getElementById('drawer-root');
  if (!root) return;
  let cardIdx = 0;
  const close = () => closeOverlaySmooth('drawer-root', 300);
  const goAi = () => { close(); navigate(store.isAuthenticated() ? '/new' : '/login'); };

  root.innerHTML = `
    <div class="drawer-backdrop" id="cd-bg" style="background:#141413;">
      <aside class="sidebar-panel" style="width:100vw;max-width:100vw;background:#141413;color:#F5F4EF;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 18px;">
          <button id="cd-logo">${ICONS.monogram('#FFFFFF', 26)}</button>
          <button id="cd-close" style="width:34px;height:34px;border-radius:50%;background:#262624;color:#FFF;display:inline-flex;align-items:center;justify-content:center;">${ICONS.close}</button>
        </div>
        <div style="flex:1;overflow-y:auto;padding:8px 20px 36px;">
          ${focusSearch ? `<div style="margin-bottom:16px;"><input id="cd-search" class="set-input" placeholder="Search BANIk..." style="background:#232321;border-color:#333;color:#FFF;" /></div>` : ''}
          <button id="cd-home" style="display:block;width:100%;text-align:left;font-size:26px;font-weight:500;padding:8px 0;color:#C8C6BE;">Home</button>
          <button id="cd-news" style="display:block;width:100%;text-align:left;font-size:26px;font-weight:500;padding:8px 0;color:#C8C6BE;">News</button>
          ${DARK_DRAWER_NAV.map((g, i) => `
            <div>
              <button data-cd-acc="${i}" style="display:inline-flex;align-items:center;gap:10px;font-size:26px;font-weight:500;padding:8px 0;color:#C8C6BE;">
                <span>${g.title}</span><span style="color:#8E8C84;">${ICONS.chevDown}</span>
              </button>
              <div id="cd-acc-b-${i}" style="display:none;padding:4px 0 12px 2px;">
                ${g.items.map((it) => `<button data-cd-link="${it}" style="display:block;padding:6px 0;font-size:14.5px;color:#A8A69E;">${it}</button>`).join('')}
              </div>
            </div>`).join('')}

          <div style="margin:26px 0 14px;">
            <div id="cd-card-stage"></div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px;">
              <button id="cd-prev" style="width:34px;height:34px;border-radius:50%;background:#262624;color:#FFF;display:inline-flex;align-items:center;justify-content:center;">${ICONS.arrowLeft}</button>
              <span id="cd-counter" style="font-size:13px;color:#A8A69E;font-family:var(--font-mono);">01 / 05</span>
              <button id="cd-next" style="width:34px;height:34px;border-radius:50%;background:#262624;color:#FFF;display:inline-flex;align-items:center;justify-content:center;">${ICONS.arrowRight}</button>
            </div>
          </div>

          <div style="margin-top:20px;border-top:1px solid #2A2A28;">
            ${DARK_FOOTER_GROUPS.slice(4).map((g, i) => `
              <div>
                <button class="dark-acc-row" data-cdf="${i}"><span>${g.title}</span>${ICONS.chevDown}</button>
                <div id="cdf-b-${i}" style="display:none;padding:6px 0 12px;color:#A8A69E;font-size:14px;">
                  ${g.items.map((it) => `<div style="padding:4px 0;">${it}</div>`).join('')}
                </div>
              </div>`).join('')}
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:20px;">
            <button id="cd-try-btn" style="padding:9px 14px;border-radius:10px;background:#262624;color:#FFF;font-size:13.5px;font-weight:500;">Try BANIk</button>
            <button id="cd-sales-btn" style="padding:9px 14px;border-radius:10px;background:#262624;color:#FFF;font-size:13.5px;font-weight:500;">Contact Sales &rarr;</button>
            <button id="cd-dl-btn" style="padding:9px 14px;border-radius:10px;background:#262624;color:#FFF;font-size:13.5px;font-weight:500;">Download app</button>
          </div>
        </div>
      </aside>
    </div>`;

  const renderCard = () => {
    const c = RESEARCH_CARDS[cardIdx];
    const st = document.getElementById('cd-card-stage');
    const ct = document.getElementById('cd-counter');
    if (st) st.innerHTML = `
      <div style="font-size:12.5px;color:#A8A69E;margin-bottom:8px;">${c.date}</div>
      <div style="height:170px;border-radius:12px;background:${c.bg};position:relative;overflow:hidden;margin-bottom:10px;display:flex;align-items:flex-end;padding:14px;">
        <span style="width:14px;height:14px;border-radius:50%;background:${c.accent};position:absolute;top:14px;right:14px;"></span>
        <span style="font-size:12px;color:rgba(255,255,255,0.8);font-family:var(--font-mono);">BANIk Research</span>
      </div>
      <div style="font-size:16px;font-weight:500;color:#FFF;line-height:1.35;">${c.title}</div>`;
    if (ct) ct.textContent = `0${cardIdx + 1} / 0${RESEARCH_CARDS.length}`;
  };
  renderCard();

  document.getElementById('cd-close').onclick = close;
  document.getElementById('cd-logo').onclick = () => { close(); navigate('/company'); };
  document.getElementById('cd-home').onclick = () => { close(); navigate('/company'); };
  document.getElementById('cd-news').onclick = () => { close(); navigate('/company'); };
  document.getElementById('cd-try-btn').onclick = goAi;
  document.getElementById('cd-sales-btn').onclick = () => { close(); navigate('/upgrade'); };
  document.getElementById('cd-dl-btn').onclick = () => { close(); navigate('/login'); };
  document.getElementById('cd-prev').onclick = () => { cardIdx = (cardIdx - 1 + RESEARCH_CARDS.length) % RESEARCH_CARDS.length; renderCard(); };
  document.getElementById('cd-next').onclick = () => { cardIdx = (cardIdx + 1) % RESEARCH_CARDS.length; renderCard(); };
  root.querySelectorAll('[data-cd-acc]').forEach((b) => {
    b.onclick = () => {
      const p = document.getElementById(`cd-acc-b-${b.dataset.cdAcc}`);
      const open = p.style.display === 'block';
      p.style.display = open ? 'none' : 'block';
      b.style.color = open ? '#C8C6BE' : '#FFFFFF';
    };
  });
  root.querySelectorAll('[data-cdf]').forEach((b) => {
    b.onclick = () => { const p = document.getElementById(`cdf-b-${b.dataset.cdf}`); p.style.display = p.style.display === 'block' ? 'none' : 'block'; };
  });
  root.querySelectorAll('[data-cd-link]').forEach((b) => { b.onclick = () => { close(); navigate('/company'); }; });
  if (focusSearch) document.getElementById('cd-search')?.focus();
}
