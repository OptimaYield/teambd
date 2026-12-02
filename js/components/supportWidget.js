// BANIk AI — Intercom-Style Support & Help Center Widget
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { HELP_ARTICLES } from '../data/helpArticles.js';

export function openSupportWidget() {
  const root = document.getElementById('support-root');
  if (!root) return;
  let tab = 'home';
  let activeArticle = null;
  let search = '';

  const close = () => { root.innerHTML = ''; };
  const utcStamp = () => new Date().toUTCString().slice(5, 22) + ' UTC';

  const render = () => {
    const filtered = HELP_ARTICLES.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));

    let contentHtml = '';
    if (activeArticle) {
      contentHtml = `
        <div class="support-card">
          <button id="sup-back-art" style="display:inline-flex;align-items:center;gap:6px;color:var(--accent-sky);font-weight:500;margin-bottom:12px;">
            ${ICONS.arrowLeft}<span>Back</span>
          </button>
          <h3 style="margin:0 0 10px;font-size:18px;">${activeArticle.title}</h3>
          <p style="margin:0;color:var(--text-secondary);line-height:1.6;">${activeArticle.body}</p>
        </div>`;
    } else if (tab === 'home') {
      contentHtml = `
        <div class="support-card" style="display:flex;align-items:center;gap:12px;">
          <span style="width:28px;height:28px;border-radius:50%;background:var(--accent-green);color:#FFF;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${ICONS.check}</span>
          <div>
            <div style="font-weight:600;">Status: All Systems Operational</div>
            <div style="font-size:12.5px;color:var(--text-muted);">Updated ${utcStamp()}</div>
          </div>
        </div>
        <button class="support-card" id="sup-academy" style="width:100%;display:flex;align-items:center;justify-content:space-between;text-align:left;">
          <span style="font-weight:500;">BANIk Academy FAQ</span>
          <span style="color:var(--accent-sky);">${ICONS.external}</span>
        </button>
        <button class="support-card" id="sup-go-msg" style="width:100%;display:flex;align-items:center;justify-content:space-between;text-align:left;">
          <span style="font-weight:600;">Send us a message</span>
          <span style="color:var(--accent-sky);">${ICONS.send}</span>
        </button>
        <div class="support-card">
          <div class="settings-search-wrap" style="margin:0 0 10px;">
            <input id="sup-search" placeholder="Search for help" value="${search}" />
            <span style="color:var(--accent-sky);">${ICONS.search}</span>
          </div>
          ${filtered.slice(0, 4).map((a) => `
            <button class="sheet-row" data-art="${a.id}" style="padding:11px 4px;font-size:14.5px;color:var(--text-secondary);">
              <span>${a.title}</span><span style="color:var(--accent-sky);">${ICONS.chevRight}</span>
            </button>`).join('')}
        </div>`;
    } else if (tab === 'messages') {
      contentHtml = `
        <div class="support-card">
          <div style="font-weight:600;margin-bottom:12px;">Messages</div>
          <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
            ${store.workspace.supportMessages.map((m) => `
              <div style="align-self:${m.from === 'user' ? 'flex-end' : 'flex-start'};background:${m.from === 'user' ? 'var(--accent-sky)' : 'var(--bg-subtle)'};color:${m.from === 'user' ? '#FFF' : 'var(--text-primary)'};padding:9px 13px;border-radius:12px;max-width:85%;font-size:14px;">
                ${m.text}
              </div>`).join('')}
          </div>
          <div style="display:flex;gap:8px;">
            <input class="set-input" id="sup-msg-in" placeholder="Write a message..." />
            <button class="btn-primary" id="sup-msg-send" style="width:auto;padding:0 16px;">Send</button>
          </div>
        </div>`;
    } else {
      contentHtml = `
        <div class="support-card">
          <div style="font-weight:600;margin-bottom:10px;">Help Collections (${HELP_ARTICLES.length})</div>
          ${HELP_ARTICLES.map((a) => `
            <button class="sheet-row" data-art="${a.id}" style="padding:12px 4px;">
              <span>${a.title}</span><span style="color:var(--accent-sky);">${ICONS.chevRight}</span>
            </button>`).join('')}
        </div>`;
    }

    root.innerHTML = `
      <div class="support-overlay">
        <div class="support-hero">
          <div class="support-hero-top">
            ${ICONS.monogram('#FFFFFF', 28)}
            <button class="icon-btn" id="sup-close" style="color:#FFF;">${ICONS.close}</button>
          </div>
          <h2>Need support?<br/>How can we help?</h2>
        </div>
        <div class="support-body">${contentHtml}</div>
        <nav class="support-tabbar">
          <button class="${tab === 'home' ? 'active' : ''}" data-sup-tab="home">${ICONS.home}<span>Home</span></button>
          <button class="${tab === 'messages' ? 'active' : ''}" data-sup-tab="messages">${ICONS.chatBubble}<span>Messages</span></button>
          <button class="${tab === 'help' ? 'active' : ''}" data-sup-tab="help">${ICONS.help}<span>Help</span></button>
        </nav>
      </div>`;

    document.getElementById('sup-close').onclick = close;
    document.getElementById('sup-back-art')?.addEventListener('click', () => { activeArticle = null; render(); });
    document.getElementById('sup-academy')?.addEventListener('click', () => { activeArticle = HELP_ARTICLES.find((a) => a.id === 'academy-faq'); render(); });
    document.getElementById('sup-go-msg')?.addEventListener('click', () => { tab = 'messages'; render(); });
    document.getElementById('sup-search')?.addEventListener('input', (e) => { search = e.target.value; render(); document.getElementById('sup-search')?.focus(); });
    document.getElementById('sup-msg-send')?.addEventListener('click', () => {
      const inp = document.getElementById('sup-msg-in');
      const txt = inp?.value.trim();
      if (!txt) return;
      store.workspace.supportMessages.push({ id: 'u-' + Date.now(), from: 'user', text: txt, time: 'Now' });
      store.workspace.supportMessages.push({ id: 'b-' + Date.now(), from: 'bot', text: 'Thanks! Your message has been logged with BANIk Support.', time: 'Now' });
      store.saveWorkspace();
      render();
    });
    root.querySelectorAll('[data-art]').forEach((b) => {
      b.onclick = () => { activeArticle = HELP_ARTICLES.find((a) => a.id === b.dataset.art); render(); };
    });
    root.querySelectorAll('[data-sup-tab]').forEach((b) => {
      b.onclick = () => { tab = b.dataset.supTab; activeArticle = null; render(); };
    });
  };
  render();
}
