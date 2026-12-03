// BANIk AI — Smooth Composer Sheets (Zero-Bounce In-Place Updates + Swipe Close)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { closeOverlaySmooth, attachSheetSwipe } from '../utils/motion.js';

function closeSheet() {
  return closeOverlaySmooth('sheet-root', 210);
}

export function openAddSheet(navigate, onUpdate) {
  const root = document.getElementById('sheet-root');
  if (!root) return;

  root.innerHTML = `
    <div class="sheet-backdrop" id="add-sheet-bg">
      <div class="bottom-sheet">
        <div class="sheet-handle"></div>
        <div style="font-size:16px;font-weight:600;margin-bottom:10px;">Add</div>
        <button class="sheet-row" id="as-upload"><span class="sheet-row-left">${ICONS.paperclip}<span>Upload or add files</span></span></button>
        <button class="sheet-row" id="as-project"><span class="sheet-row-left">${ICONS.projects}<span>Add to project</span></span>${ICONS.chevRight}</button>
        <button class="sheet-row" id="as-design"><span class="sheet-row-left">${ICONS.palette}<span>Design system</span></span>${ICONS.chevRight}</button>
        <button class="sheet-row" id="as-plugins"><span class="sheet-row-left">${ICONS.plug}<span>Plugins</span></span>${ICONS.chevRight}</button>
        <div style="height:1px;background:var(--border-subtle);margin:6px 0;"></div>
        <button class="sheet-row" id="as-web">
          <span class="sheet-row-left">${ICONS.globe}<span>Web search</span></span>
          <span id="as-web-check" style="color:var(--accent-blue);">${store.webSearchEnabled ? ICONS.check : ''}</span>
        </button>
      </div>
    </div>`;

  const bg = document.getElementById('add-sheet-bg');
  attachSheetSwipe(bg, closeSheet);
  bg.onclick = (e) => { if (e.target.id === 'add-sheet-bg') closeSheet(); };
  document.getElementById('as-upload').onclick = () => openUploadSheet(onUpdate);
  document.getElementById('as-project').onclick = () => { closeSheet(); navigate('/projects'); };
  document.getElementById('as-design').onclick = () => { closeSheet(); store.toast('BANIk Design System attached'); };
  document.getElementById('as-plugins').onclick = () => { closeSheet(); navigate('/plugins'); };
  document.getElementById('as-web').onclick = () => {
    store.webSearchEnabled = !store.webSearchEnabled;
    const chk = document.getElementById('as-web-check');
    if (chk) chk.innerHTML = store.webSearchEnabled ? ICONS.check : '';
    onUpdate?.();
  };
}

export function openUploadSheet(onUpdate) {
  const root = document.getElementById('sheet-root');
  if (!root) return;

  root.innerHTML = `
    <div class="sheet-backdrop" id="up-sheet-bg">
      <div class="bottom-sheet">
        <div class="sheet-handle"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
          <strong style="font-size:16px;">Add files</strong>
          <button class="icon-btn" id="up-close">${ICONS.close}</button>
        </div>
        <input type="file" id="hidden-file-picker" multiple style="display:none;" />
        <button class="btn-primary" id="up-trigger">${ICONS.upload}<span>Choose files or photos</span></button>
      </div>
    </div>`;

  const bg = document.getElementById('up-sheet-bg');
  attachSheetSwipe(bg, closeSheet);
  document.getElementById('up-close').onclick = closeSheet;
  bg.onclick = (e) => { if (e.target.id === 'up-sheet-bg') closeSheet(); };
  document.getElementById('up-trigger').onclick = () => document.getElementById('hidden-file-picker').click();
  document.getElementById('hidden-file-picker').onchange = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((f) => store.pendingFiles.push({ name: f.name, size: f.size, type: f.type }));
    closeSheet();
    onUpdate?.();
  };
}
const PRIMARY_MODELS = [
  { name: 'Fable 5.2', desc: 'For your toughest challenges', badge: 'Pro, Max, or Ultra', locked: true },
  { name: 'Opus 5.5', desc: 'For complex work and everyday tasks', badge: 'Pro', locked: true },
  { name: 'Sonnet 5.5', desc: 'Most efficient for simpler tasks', locked: false },
  { name: 'Haiku 5.5', desc: 'Fastest for quick answers', locked: false }
];

const MORE_MODELS = [
  { name: 'Fable 5.1', badge: 'Pro, Max, or Ultra', locked: true },
  { name: 'Fable 5', badge: 'Pro, Max, or Ultra', locked: true },
  { name: 'Opus 5', badge: 'Pro', locked: true },
  { name: 'Opus 4.8', badge: 'Pro', locked: true },
  { name: 'Opus 4.7', badge: 'Pro', locked: true },
  { name: 'Opus 4.6', badge: 'Pro', locked: true },
  { name: 'Opus 3', badge: 'Pro', locked: true },
  { name: 'Sonnet 5', locked: false },
  { name: 'Sonnet 4.6', badge: 'Available until December 8', locked: false }
];

const EFFORTS = [
  { id: 'Low' },
  { id: 'Medium', tag: 'Recommended' },
  { id: 'High' },
  { id: 'Extra' },
  { id: 'Max', warn: '3.5× or more usage' }
];

export function openModelSheet(navigate, onUpdate) {
  const root = document.getElementById('sheet-root');
  if (!root) return;

  root.innerHTML = `
    <div class="sheet-backdrop" id="model-sheet-bg">
      <div class="bottom-sheet" style="max-height:85vh;">
        <div class="sheet-handle"></div>
        ${PRIMARY_MODELS.map((m) => `
          <div class="sheet-row" data-pick-model="${m.name}" data-locked="${m.locked}" style="cursor:pointer;">
            <div>
              <div style="display:flex;align-items:center;gap:6px;font-weight:500;">
                <span>${m.name}</span>
                ${m.badge ? `<span style="font-size:11px;padding:2px 7px;border-radius:99px;background:var(--bg-subtle);color:var(--text-muted);">${m.badge}</span>` : ''}
              </div>
              <div style="font-size:12.5px;color:var(--text-muted);">${m.desc}</div>
            </div>
            ${m.locked ? `<span class="badge-blue">Upgrade</span>` : `<span data-model-check="${m.name}" style="color:var(--accent-blue);">${store.selectedModel === m.name ? ICONS.check : ''}</span>`}
          </div>`).join('')}
        <div style="height:1px;background:var(--border-subtle);margin:10px 0;"></div>
        <div style="font-size:12.5px;color:var(--text-muted);padding:4px 6px;">Effort</div>
        ${EFFORTS.map((ef) => `
          <button class="sheet-row" data-pick-effort="${ef.id}" style="padding:10px 6px;">
            <span style="display:inline-flex;align-items:center;gap:8px;font-weight:500;">
              <span>${ef.id}</span>
              ${ef.tag ? `<span style="font-size:11px;padding:2px 7px;border-radius:99px;background:var(--bg-subtle);color:var(--text-muted);">${ef.tag}</span>` : ''}
              ${ef.warn ? `<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:2px 8px;border-radius:99px;background:var(--accent-amber-bg);color:var(--accent-amber-text);">${ICONS.warn} ${ef.warn}</span>` : ''}
            </span>
            <span data-effort-check="${ef.id}" style="color:var(--accent-blue);">${store.selectedEffort === ef.id ? ICONS.check : ''}</span>
          </button>`).join('')}
        <div style="height:1px;background:var(--border-subtle);margin:10px 0;"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 6px;">
          <div><div style="font-weight:500;">Thinking</div><div style="font-size:12.5px;color:var(--text-muted);">Can think for more complex tasks</div></div>
          <label class="banik-switch"><input type="checkbox" id="toggle-thinking" ${store.thinkingEnabled ? 'checked' : ''} /><span class="banik-switch-track"></span></label>
        </div>
        <div style="height:1px;background:var(--border-subtle);margin:10px 0;"></div>
        <div style="font-size:12.5px;color:var(--text-muted);padding:4px 6px;">More models</div>
        ${MORE_MODELS.map((m) => `
          <div class="sheet-row" data-pick-model="${m.name}" data-locked="${m.locked}" style="padding:10px 6px;cursor:pointer;">
            <span style="display:inline-flex;align-items:center;gap:6px;font-weight:500;">
              <span>${m.name}</span>
              ${m.badge ? `<span style="font-size:11px;padding:2px 7px;border-radius:99px;background:var(--bg-subtle);color:var(--text-muted);">${m.badge}</span>` : ''}
            </span>
            ${m.locked ? `<span class="badge-blue">Upgrade</span>` : `<span data-model-check="${m.name}" style="color:var(--accent-blue);">${store.selectedModel === m.name ? ICONS.check : ''}</span>`}
          </div>`).join('')}
        <div style="font-size:12px;color:var(--text-muted);padding:12px 6px 4px;">
          Fable is included in Max and Ultra plans, or available with usage credits on Pro. <button class="link-blue" id="model-learn-more">Learn more</button>
        </div>
      </div>
    </div>`;

  const syncChecks = () => {
    root.querySelectorAll('[data-model-check]').forEach((el) => {
      el.innerHTML = el.dataset.modelCheck === store.selectedModel ? ICONS.check : '';
    });
    root.querySelectorAll('[data-effort-check]').forEach((el) => {
      el.innerHTML = el.dataset.effortCheck === store.selectedEffort ? ICONS.check : '';
    });
  };

  const bg = document.getElementById('model-sheet-bg');
  attachSheetSwipe(bg, closeSheet);
  bg.onclick = (e) => { if (e.target.id === 'model-sheet-bg') closeSheet(); };
  document.getElementById('model-learn-more').onclick = () => { closeSheet(); navigate('/upgrade'); };
  document.getElementById('toggle-thinking').onchange = (e) => { store.thinkingEnabled = e.target.checked; onUpdate?.(); };
  root.querySelectorAll('[data-pick-model]').forEach((el) => {
    el.onclick = () => {
      if (el.dataset.locked === 'true') { closeSheet(); navigate('/upgrade'); return; }
      store.selectedModel = el.dataset.pickModel;
      syncChecks();
      onUpdate?.();
    };
  });
  root.querySelectorAll('[data-pick-effort]').forEach((el) => {
    el.onclick = () => {
      store.selectedEffort = el.dataset.pickEffort;
      syncChecks();
      onUpdate?.();
    };
  });
}
export function openCoworkModal(navigate) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;
  let frame = 0;
  let playing = true;

  const renderFrame = () => {
    const stage = document.getElementById('cowork-stage');
    if (!stage) return;
    stage.innerHTML = frame === 0
      ? `<div style="display:inline-flex;background:#EAE8E0;padding:4px;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,0.08);">
           <span style="padding:8px 20px;font-size:14px;color:#6B6A66;">Chat</span>
           <span style="padding:8px 20px;font-size:14px;font-weight:600;background:#FFF;color:#141413;border-radius:9px;">Cowork</span>
         </div>`
      : `<div style="text-align:center;width:100%;">
           <div style="display:flex;justify-content:center;margin-bottom:4px;">${ICONS.bolt}</div>
           <div class="font-serif" style="font-size:14px;font-weight:600;color:#141413;margin-bottom:10px;">Let's knock something off your list</div>
           <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:300px;margin:0 auto;font-size:10.5px;color:#444;">
             <div style="background:#FFF;padding:7px 4px;border-radius:8px;border:1px solid #E5E4DF;">Create a file</div>
             <div style="background:#FFF;padding:7px 4px;border-radius:8px;border:1px solid #E5E4DF;">Crunch data</div>
             <div style="background:#FFF;padding:7px 4px;border-radius:8px;border:1px solid #E5E4DF;">Make a prototype</div>
             <div style="background:#FFF;padding:7px 4px;border-radius:8px;border:1px solid #E5E4DF;">Prep for the day</div>
             <div style="background:#FFF;padding:7px 4px;border-radius:8px;border:1px solid #E5E4DF;">Organize files</div>
             <div style="background:#EFECE6;padding:7px 4px;border-radius:8px;border:1px solid #D4D2CB;font-weight:600;">Send a message</div>
           </div>
         </div>`;
  };

  modalRoot.innerHTML = `
    <div class="overlay-backdrop" id="cw-bg">
      <div class="modal-card" style="max-width:410px;">
        <div style="position:relative;height:185px;background:#F6F5F0;display:flex;align-items:center;justify-content:center;padding:16px;">
          <button class="icon-btn" id="cw-close" style="position:absolute;top:10px;right:10px;background:#FFF;">${ICONS.close}</button>
          <div id="cowork-stage"></div>
          <button class="icon-btn" id="cw-pause" style="position:absolute;bottom:10px;right:10px;background:#FFF;font-size:12px;font-weight:700;">||</button>
        </div>
        <div style="padding:20px;">
          <h2 class="font-serif" style="margin:0 0 10px;font-size:27px;font-weight:500;">Don't just chat. Cowork.</h2>
          <p style="margin:0 0 14px;color:var(--text-secondary);font-size:14.5px;">With Cowork, BANIk tackles complex tasks independently. It can organize files, draft docs, and more.</p>
          <ul style="margin:0 0 18px;padding-left:18px;color:var(--text-secondary);font-size:14px;display:flex;flex-direction:column;gap:6px;">
            <li>Point BANIk at a folder and let it work</li>
            <li>Runs in the background while you do other things</li>
            <li>BANIk checks in when it needs your input</li>
          </ul>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn-primary" id="cw-upgrade">Upgrade</button>
            <button class="btn-subtle" id="cw-later">Later</button>
          </div>
        </div>
      </div>
    </div>`;

  renderFrame();
  const timer = setInterval(() => { if (playing) { frame = frame === 0 ? 1 : 0; renderFrame(); } }, 2200);
  const close = () => { clearInterval(timer); closeOverlaySmooth('modal-root', 190); };
  document.getElementById('cw-close').onclick = close;
  document.getElementById('cw-later').onclick = close;
  document.getElementById('cw-bg').onclick = (e) => { if (e.target.id === 'cw-bg') close(); };
  document.getElementById('cw-pause').onclick = (e) => { playing = !playing; e.currentTarget.textContent = playing ? '||' : 'Play'; };
  document.getElementById('cw-upgrade').onclick = () => { close(); navigate('/upgrade'); };
}

export function openDictationSheet(onTranscript) {
  const root = document.getElementById('sheet-root');
  if (!root) return;
  let recognition = null;
  let liveText = '';
  let active = true;

  const stopAndFinish = (apply) => {
    active = false;
    try { recognition?.stop(); } catch {}
    closeSheet();
    if (apply && liveText.trim()) onTranscript(liveText.trim());
  };

  root.innerHTML = `
    <div class="sheet-backdrop" id="dict-bg">
      <div class="bottom-sheet">
        <div class="sheet-handle"></div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <span style="color:var(--brand-coral);">${ICONS.mic}</span>
          <div style="flex:1;height:6px;background:var(--bg-subtle);border-radius:99px;overflow:hidden;">
            <div id="dict-bar" style="width:35%;height:100%;background:var(--brand-coral);transition:width 140ms;"></div>
          </div>
          <button class="btn-primary" id="dict-done" style="width:auto;min-height:34px;padding:5px 14px;font-size:13px;">Done</button>
        </div>
        <div id="dict-preview" style="min-height:42px;padding:10px 12px;background:var(--bg-subtle);border-radius:10px;font-size:14px;color:var(--text-secondary);margin-bottom:14px;">
          Listening... Speak now
        </div>
        <div style="font-size:13px;color:var(--text-muted);margin-bottom:4px;">Dictation settings</div>
        <button class="sheet-row" id="dict-lang-btn">
          <span>Language</span>
          <span style="display:inline-flex;align-items:center;gap:4px;color:var(--text-muted);">
            <span id="dict-lang-val">${store.settings.dictationLanguage}</span>${ICONS.chevRight}
          </span>
        </button>
      </div>
    </div>`;

  const bg = document.getElementById('dict-bg');
  attachSheetSwipe(bg, () => stopAndFinish(true));
  document.getElementById('dict-done').onclick = () => stopAndFinish(true);
  bg.onclick = (e) => { if (e.target.id === 'dict-bg') stopAndFinish(true); };
  document.getElementById('dict-lang-btn').onclick = () => {
    const langs = ['Auto', 'English', 'Bangla'];
    store.settings.dictationLanguage = langs[(langs.indexOf(store.settings.dictationLanguage) + 1) % langs.length];
    store.saveSettings();
    const lv = document.getElementById('dict-lang-val');
    if (lv) lv.textContent = store.settings.dictationLanguage;
    try { recognition?.stop(); } catch {}
    startRec();
  };

  const startRec = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      const box = document.getElementById('dict-preview');
      if (box) box.textContent = 'Voice input is not supported in this browser. Try Chrome on Android.';
      return;
    }
    recognition = new SpeechRec();
    recognition.lang = store.settings.dictationLanguage === 'Bangla' ? 'bn-BD' : 'en-US';
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.onresult = (ev) => {
      liveText = Array.from(ev.results).map((r) => r[0].transcript).join(' ');
      const box = document.getElementById('dict-preview');
      const bar = document.getElementById('dict-bar');
      if (box) box.textContent = liveText || 'Listening...';
      if (bar) bar.style.width = `${30 + Math.min(70, liveText.length * 3)}%`;
    };
    recognition.onend = () => { if (active && liveText.trim()) stopAndFinish(true); };
    recognition.onerror = () => {
      const box = document.getElementById('dict-preview');
      if (box) box.textContent = 'Please allow microphone permission in browser settings.';
    };
    try { recognition.start(); } catch {}
  };
  startRec();
}
