// BANIk AI — Choose Your Language Modal
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { LANGUAGES } from '../data/languages.js';

export function openLanguageModal() {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;
  let q = '';

  const close = () => { modalRoot.innerHTML = ''; };

  const render = () => {
    const list = LANGUAGES.filter((l) =>
      l.native.toLowerCase().includes(q.toLowerCase()) ||
      l.english.toLowerCase().includes(q.toLowerCase())
    );

    modalRoot.innerHTML = `
      <div class="overlay-backdrop" id="lang-bg">
        <div class="modal-card" style="height:min(78vh,560px);">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 18px 12px;">
            <strong style="font-size:16.5px;">Choose your language</strong>
            <button class="icon-btn" id="lang-close">${ICONS.close}</button>
          </div>
          <div class="lang-search-box">
            ${ICONS.search}
            <input id="lang-input" placeholder="Search languages" value="${q}" />
          </div>
          <div style="flex:1;overflow-y:auto;padding-bottom:10px;">
            ${list.map((l) => `
              <button class="lang-item" data-code="${l.code}" data-label="${l.english}">
                <div>
                  <div style="font-size:15px;font-weight:500;">${l.native}</div>
                  <div style="font-size:13px;color:var(--text-muted);">${l.english}</div>
                </div>
                <span style="color:var(--accent-blue);">${store.settings.language === l.code ? ICONS.check : ''}</span>
              </button>`).join('')}
          </div>
        </div>
      </div>`;

    document.getElementById('lang-close').onclick = close;
    document.getElementById('lang-bg').onclick = (e) => { if (e.target.id === 'lang-bg') close(); };
    const inp = document.getElementById('lang-input');
    inp.oninput = (e) => { q = e.target.value; render(); document.getElementById('lang-input').focus(); };
    modalRoot.querySelectorAll('.lang-item').forEach((b) => {
      b.onclick = () => {
        store.settings.language = b.dataset.code;
        store.settings.languageLabel = b.dataset.label;
        store.saveSettings();
        store.toast(`Language set to ${b.dataset.label}`);
        close();
      };
    });
  };
  render();
}
