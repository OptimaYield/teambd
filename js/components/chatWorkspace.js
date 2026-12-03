// BANIk AI — Ultra-Smooth Chat Workspace (Claude 1:1 Layout + Streaming + Clean Input)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { aiService } from '../services/aiService.js';
import { openSidebar } from './sidebar.js';
import { openAddSheet, openModelSheet, openCoworkModal, openDictationSheet } from './composerSheets.js';
import { closeOverlaySmooth, attachSheetSwipe, streamTextSmooth } from '../utils/motion.js';

const THINKING_VERBS = ['Untangling', 'Thinking', 'Reasoning', 'Crafting'];
const QUICK_CHIPS = [
  { icon: ICONS.pen, label: 'Write', prompt: 'Help me write a professional email about ' },
  { icon: ICONS.cap, label: 'Learn', prompt: 'Explain how modern AI systems work simply.' },
  { icon: ICONS.code, label: 'Code', prompt: 'Create a responsive HTML and CSS pricing card component.' },
  { icon: ICONS.coffee, label: 'Life stuff', prompt: 'Help me plan a productive daily routine.' },
  { icon: ICONS.bulb, label: "BANIk's choice", prompt: 'Give me 3 creative startup ideas I can build from my phone.' }
];

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function formatMessageHtml(text) {
  let html = escapeHtml(text);
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => `<pre><code>${code.trim()}</code></pre>`);
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/`([^`]+)`/g, '<code style="background:var(--bg-subtle);padding:2px 5px;border-radius:5px;font-family:var(--font-mono);font-size:13px;">$1</code>');
  html = html.replace(/\n/g, '<br/>');
  return html;
}

function maybeSaveArtifact(replyText, promptText) {
  if (!store.settings.capabilities.artifacts) return;
  const match = replyText.match(/```(\w+)?\n([\s\S]*?)```/);
  if (!match) return;
  store.workspace.artifacts.unshift({
    id: 'art-' + Date.now(),
    title: promptText.slice(0, 34) || 'Code Artifact',
    type: 'Design',
    content: match[2].trim(),
    createdAt: 'Just now'
  });
}

function getActiveChat() {
  if (store.isIncognito) return { id: 'incognito', title: 'Incognito chat', messages: store.incognitoMessages };
  return store.workspace.chats.find((c) => c.id === store.activeChatId) || null;
}

function renderMessageList(messages, thinkingVerb, animateLast, speakingIdx) {
  return `
    <div class="thread-list" id="ws-thread">
      ${messages.map((m, idx) => {
        const cls = animateLast && idx === messages.length - 1 ? ' msg-enter' : '';
        return m.role === 'user' ? `
        <div class="msg-user-wrap${cls}">
          <div class="msg-user-bubble">${escapeHtml(m.text)}</div>
          <div class="msg-actions">
            <span>${m.time || 'just now'}</span>
            <button data-retry="${idx}" title="Retry">${ICONS.refresh}</button>
            <button data-edit="${idx}" title="Edit">${ICONS.edit}</button>
            <button data-copy="${idx}" title="Copy">${ICONS.copy}</button>
          </div>
        </div>` : `
        <div class="msg-ai-wrap${cls}">
          <div class="msg-ai-body">${formatMessageHtml(m.text)}</div>
          <div class="msg-actions">
            <button data-copy="${idx}" title="Copy">${ICONS.copy}</button>
            <button data-speak="${idx}" title="Read aloud" style="${speakingIdx === idx ? 'color:var(--brand-coral);' : ''}">${ICONS.volume}</button>
            <button data-like="${idx}" title="Good response">${ICONS.thumbUp}</button>
            <button data-dislike="${idx}" title="Bad response">${ICONS.thumbDown}</button>
            <button data-regen="${idx}" title="Regenerate">${ICONS.refresh}</button>
            <span>${m.time || 'just now'}</span>
          </div>
        </div>`;
      }).join('')}
      ${store.isGenerating ? `
        <div class="thinking-row msg-enter" id="ws-thinking-row">
          <span class="thinking-dots"><span></span><span></span><span></span></span>
          <span id="thinking-verb">${thinkingVerb}</span>
        </div>` : ''}
    </div>`;
}
export function renderChatWorkspace(container, navigate, callbacks) {
  let verbTimer = null;
  let verbIdx = 0;
  let cancelled = false;
  let draftText = '';
  let speakingIdx = null;

  const stopGeneration = () => {
    cancelled = true;
    clearInterval(verbTimer);
    store.isGenerating = false;
    draw(false);
  };

  const toggleSpeak = (idx, text) => {
    if (!('speechSynthesis' in window)) return;
    if (speakingIdx === idx && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      speakingIdx = null;
      draw(false);
      return;
    }
    window.speechSynthesis.cancel();
    const clean = text.replace(/```[\s\S]*?```/g, ' Code block. ').replace(/[#*`]/g, '');
    const isBn = /[\u0980-\u09FF]/.test(clean);
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = isBn ? 'bn-BD' : 'en-US';
    u.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(isBn ? 'bn' : 'en'));
    if (match) u.voice = match;
    speakingIdx = idx;
    u.onend = u.onerror = () => { speakingIdx = null; draw(false); };
    draw(false);
    window.speechSynthesis.speak(u);
  };

  const openTitleMenu = (chat) => {
    const sheetRoot = document.getElementById('sheet-root');
    const close = () => closeOverlaySmooth('sheet-root', 320);
    sheetRoot.innerHTML = `
      <div class="sheet-backdrop" id="tm-bg">
        <div class="bottom-sheet">
          <div class="sheet-handle"></div>
          <div style="font-weight:600;margin-bottom:10px;">${escapeHtml(chat.title)}</div>
          <button class="sheet-row" id="tm-rename"><span>Rename chat</span></button>
          <button class="sheet-row" id="tm-star"><span>${chat.starred ? 'Unstar chat' : 'Star chat'}</span></button>
          <button class="sheet-row" id="tm-delete" style="color:#DC2626;"><span>Delete chat</span></button>
        </div>
      </div>`;
    const bg = document.getElementById('tm-bg');
    attachSheetSwipe(bg, close);
    bg.onclick = (e) => { if (e.target.id === 'tm-bg') close(); };
    document.getElementById('tm-rename').onclick = () => {
      const next = prompt('Rename chat:', chat.title);
      if (next && next.trim()) { chat.title = next.trim(); store.saveWorkspace(); }
      close(); draw(false);
    };
    document.getElementById('tm-star').onclick = () => { chat.starred = !chat.starred; store.saveWorkspace(); close(); };
    document.getElementById('tm-delete').onclick = () => {
      store.workspace.chats = store.workspace.chats.filter((c) => c.id !== chat.id);
      store.activeChatId = null; store.saveWorkspace();
      close(); navigate('/new');
    };
  };

  const openShareModal = (chat) => {
    const modalRoot = document.getElementById('modal-root');
    const link = `${window.location.origin}/chat/${chat.id}`;
    const close = () => closeOverlaySmooth('modal-root', 280);
    modalRoot.innerHTML = `
      <div class="overlay-backdrop" id="sh-bg">
        <div class="modal-card">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border-subtle);">
            <strong>Share chat</strong><button class="icon-btn" id="sh-close">${ICONS.close}</button>
          </div>
          <div style="padding:18px 20px;">
            <p style="margin:0 0 12px;font-size:14px;color:var(--text-secondary);">Create a link for <strong>${escapeHtml(chat.title)}</strong>.</p>
            <input class="auth-input" readonly value="${link}" style="margin-bottom:12px;" />
            <button class="btn-primary" id="sh-copy">Copy share link</button>
          </div>
        </div>
      </div>`;
    document.getElementById('sh-close').onclick = close;
    document.getElementById('sh-bg').onclick = (e) => { if (e.target.id === 'sh-bg') close(); };
    document.getElementById('sh-copy').onclick = () => { navigator.clipboard?.writeText(link); store.toast('Link copied'); close(); };
  };

  const sendMessage = async (overrideText) => {
    const input = document.getElementById('ws-input');
    const text = (overrideText ?? input?.value ?? draftText ?? '').trim();
    if (!text || store.isGenerating) return;

    let chat = getActiveChat();
    if (!chat) {
      chat = { id: 'chat-' + Date.now(), title: text.slice(0, 36), updatedAt: Date.now(), projectId: null, starred: false, messages: [] };
      store.workspace.chats.unshift(chat);
      store.activeChatId = chat.id;
      window.history.replaceState({}, '', `/chat/${chat.id}`);
    }

    const attachNote = store.pendingFiles.length ? `\n[Attached: ${store.pendingFiles.map((f) => f.name).join(', ')}]` : '';
    chat.messages.push({ id: 'm-' + Date.now(), role: 'user', text: text + attachNote, time: 'just now' });
    chat.updatedAt = Date.now();
    draftText = '';
    if (input) { input.value = ''; input.style.height = 'auto'; }
    store.pendingFiles = [];
    if (!store.isIncognito) store.saveWorkspace();

    cancelled = false;
    store.isGenerating = true;
    verbIdx = 0;
    draw(true);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });

    verbTimer = setInterval(() => {
      verbIdx = (verbIdx + 1) % THINKING_VERBS.length;
      const el = document.getElementById('thinking-verb');
      if (el) el.textContent = THINKING_VERBS[verbIdx];
    }, 680);

    try {
      const reply = await aiService.ask(chat.messages);
      if (cancelled) return;
      clearInterval(verbTimer);
      maybeSaveArtifact(reply, text);
      chat.messages.push({ id: 'm-' + Date.now(), role: 'assistant', text: reply, time: 'just now', model: store.selectedModel });
      if (!store.isIncognito) store.saveWorkspace();

      const thinkRow = document.getElementById('ws-thinking-row');
      if (thinkRow && thinkRow.parentElement) {
        const wrap = document.createElement('div');
        wrap.className = 'msg-ai-wrap msg-enter';
        wrap.innerHTML = '<div class="msg-ai-body" id="stream-ai-body"></div>';
        thinkRow.replaceWith(wrap);
        const bodyEl = document.getElementById('stream-ai-body');
        streamTextSmooth(bodyEl, reply, formatMessageHtml, {
          isCancelled: () => cancelled,
          onTick: () => {
            if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 140) {
              window.scrollTo({ top: document.body.scrollHeight });
            }
          },
          onDone: () => { store.isGenerating = false; draw(false); }
        });
      } else {
        store.isGenerating = false;
        draw(true);
      }
    } catch (err) {
      if (cancelled) return;
      clearInterval(verbTimer);
      const errMsg = err.message === 'DAILY_LIMIT_REACHED'
        ? 'You have reached your Free plan daily limit (30 messages). Upgrade to Pro for higher limits.'
        : `BANIk could not reply right now: ${err.message}`;
      chat.messages.push({ id: 'm-' + Date.now(), role: 'assistant', text: errMsg, time: 'just now' });
      store.isGenerating = false;
      if (!store.isIncognito) store.saveWorkspace();
      draw(true);
    }
  };
  const renderFilesChips = () => store.pendingFiles.length
    ? store.pendingFiles.map((f, i) => `<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;background:var(--bg-subtle);padding:4px 9px;border-radius:8px;">${escapeHtml(f.name)}<button data-rm-file="${i}" style="font-weight:700;">&times;</button></span>`).join('')
    : '';

  const syncComposerUI = () => {
    const inputEl = document.getElementById('ws-input');
    const filesBox = document.getElementById('ws-files-bar');
    if (filesBox) {
      filesBox.innerHTML = renderFilesChips();
      filesBox.style.display = store.pendingFiles.length ? 'flex' : 'none';
      filesBox.querySelectorAll('[data-rm-file]').forEach((b) => {
        b.onclick = () => { store.pendingFiles.splice(Number(b.dataset.rmFile), 1); syncComposerUI(); };
      });
    }
    container.querySelectorAll('.model-trigger').forEach((btn) => {
      btn.innerHTML = `<strong>${store.selectedModel}</strong>${ICONS.chevDown}`;
    });
    const chatBtn = document.getElementById('mode-chat');
    if (chatBtn) chatBtn.classList.toggle('active', store.composerMode === 'chat');
    const sBtn = document.getElementById('ws-send-btn');
    const vBtn = document.getElementById('ws-voice-btn');
    if (sBtn && vBtn) {
      const has = Boolean((inputEl?.value ?? draftText).trim() || store.pendingFiles.length);
      sBtn.style.display = has ? 'inline-flex' : 'none';
      vBtn.style.display = has ? 'none' : 'inline-flex';
    }
  };

  const draw = (animateLast = false) => {
    const prevInput = document.getElementById('ws-input');
    if (prevInput) draftText = prevInput.value;

    const chat = getActiveChat();
    const hasMessages = Boolean(chat && chat.messages.length > 0);
    const inc = store.isIncognito;

    const topBar = inc
      ? `<div class="incognito-topbar"><span style="display:inline-flex;align-items:center;gap:8px;">${ICONS.ghost}<span>Incognito chat</span></span><button class="icon-btn" id="ws-exit-inc" style="color:#FFF;">${ICONS.close}</button></div>`
      : `<header class="ws-topbar ${hasMessages ? 'bordered' : ''}">
           <div style="display:flex;align-items:center;gap:8px;">
             <button class="icon-btn" id="ws-menu-btn">${ICONS.sidebar}</button>
             ${hasMessages ? `<button class="chat-title-btn" id="ws-title-btn"><span>${escapeHtml(chat.title)}</span>${ICONS.chevDown}</button>` : ''}
           </div>
           <div>${hasMessages ? `<button class="share-btn" id="ws-share-btn">${ICONS.share}<span>Share</span></button>` : `<button class="icon-btn" id="ws-inc-btn" title="Incognito">${ICONS.ghost}</button>`}</div>
         </header>
         ${!hasMessages ? `<div style="display:flex;justify-content:center;padding:4px 0 0;"><div class="plan-pill"><span>${store.user.plan} plan &middot;</span><button class="link-blue" id="ws-upgrade-pill">Upgrade</button></div></div>` : ''}`;

    const bodyHtml = hasMessages
      ? renderMessageList(chat.messages, THINKING_VERBS[verbIdx], animateLast, speakingIdx)
      : inc
        ? `<div class="ws-empty-center"><h1 class="ws-greeting">${ICONS.starburst(26)}<span>You're incognito</span></h1><p style="max-width:320px;margin:0 auto;color:var(--text-secondary);font-size:14.5px;">Incognito chats stay out of your history and search.<br/><button class="link-blue" id="inc-learn">Learn more</button></p></div>`
        : `<div class="ws-empty-center"><h1 class="ws-greeting">${ICONS.starburst(26)}<span>${escapeHtml(store.getGreeting())}</span></h1><div class="quick-chips">${QUICK_CHIPS.map((c, i) => `<button class="quick-chip" data-chip="${i}">${c.icon}<span>${c.label}</span></button>`).join('')}</div></div>`;

    const composerHtml = `
      <div class="composer-dock">
        <div class="composer-box">
          <div id="ws-files-bar" style="display:${store.pendingFiles.length ? 'flex' : 'none'};flex-wrap:wrap;gap:6px;margin-bottom:8px;">${renderFilesChips()}</div>
          <textarea id="ws-input" class="composer-input" rows="1" placeholder="${hasMessages ? 'Write a message...' : 'How can I help you today?'}"></textarea>
          <div class="composer-bar">
            <div class="composer-left">
              <button class="icon-btn" id="ws-add-btn" title="Add">${ICONS.plus}</button>
              ${!hasMessages && !inc ? `<div class="mode-switch"><button class="${store.composerMode === 'chat' ? 'active' : ''}" id="mode-chat">Chat</button><button class="${store.composerMode === 'cowork' ? 'active' : ''}" id="mode-cowork">Cowork</button></div>` : ''}
            </div>
            <div class="composer-right">
              ${!hasMessages ? `<button class="model-trigger" id="ws-model-btn"><strong>${store.selectedModel}</strong>${ICONS.chevDown}</button>` : ''}
              <button class="icon-btn" id="ws-mic-btn" title="Dictate">${ICONS.mic}</button>
              ${store.isGenerating
                ? `<button class="send-btn" id="ws-stop-btn" title="Stop">${ICONS.stop}</button>`
                : `<button class="icon-btn" id="ws-voice-btn" title="Voice">${ICONS.waveform}</button><button class="send-btn" id="ws-send-btn" title="Send" style="display:none;">${ICONS.arrowUp}</button>`}
            </div>
          </div>
        </div>
        ${hasMessages ? `<div class="composer-footer"><span>BANIk is AI and can make mistakes.</span><button class="model-trigger" id="ws-model-btn" style="padding:2px 4px;"><strong>${store.selectedModel}</strong>${ICONS.chevDown}</button></div>` : ''}
      </div>`;

    container.innerHTML = inc
      ? `<div class="workspace-shell incognito-mode">${topBar}<div class="incognito-inner"><main class="ws-main">${bodyHtml}</main>${composerHtml}</div></div>`
      : `<div class="workspace-shell">${topBar}<main class="ws-main">${bodyHtml}</main>${composerHtml}</div>`;

    const inputEl = document.getElementById('ws-input');
    if (inputEl) {
      inputEl.value = draftText;
      inputEl.style.height = 'auto';
      inputEl.style.height = Math.min(inputEl.scrollHeight, 140) + 'px';
      inputEl.addEventListener('input', () => {
        draftText = inputEl.value;
        inputEl.style.height = 'auto';
        inputEl.style.height = Math.min(inputEl.scrollHeight, 140) + 'px';
        syncComposerUI();
      });
      inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } });
    }
    syncComposerUI();

    document.getElementById('ws-menu-btn')?.addEventListener('click', () => openSidebar(navigate, callbacks));
    document.getElementById('ws-upgrade-pill')?.addEventListener('click', () => navigate('/upgrade'));
    document.getElementById('ws-inc-btn')?.addEventListener('click', () => { store.isIncognito = true; store.incognitoMessages = []; navigate('/new?incognito'); });
    document.getElementById('ws-exit-inc')?.addEventListener('click', () => { store.isIncognito = false; store.incognitoMessages = []; navigate('/new'); });
    document.getElementById('inc-learn')?.addEventListener('click', () => navigate('/legal/privacy-policy'));
    document.getElementById('ws-title-btn')?.addEventListener('click', () => openTitleMenu(chat));
    document.getElementById('ws-share-btn')?.addEventListener('click', () => openShareModal(chat));
    document.getElementById('ws-send-btn')?.addEventListener('click', () => sendMessage());
    document.getElementById('ws-stop-btn')?.addEventListener('click', stopGeneration);
    document.getElementById('ws-add-btn')?.addEventListener('click', () => openAddSheet(navigate, syncComposerUI));
    document.getElementById('ws-model-btn')?.addEventListener('click', () => openModelSheet(navigate, syncComposerUI));
    document.getElementById('mode-chat')?.addEventListener('click', () => { store.composerMode = 'chat'; syncComposerUI(); });
    document.getElementById('mode-cowork')?.addEventListener('click', () => openCoworkModal(navigate));
    document.getElementById('ws-mic-btn')?.addEventListener('click', () => openDictationSheet((sp) => { if (inputEl) { inputEl.value += (inputEl.value ? ' ' : '') + sp; draftText = inputEl.value; syncComposerUI(); inputEl.focus(); } }));
    document.getElementById('ws-voice-btn')?.addEventListener('click', () => openDictationSheet((sp) => { if (sp) sendMessage(sp); }));
    container.querySelectorAll('[data-chip]').forEach((b) => { b.onclick = () => { if (inputEl) { inputEl.value = QUICK_CHIPS[b.dataset.chip].prompt; draftText = inputEl.value; syncComposerUI(); inputEl.focus(); } }; });

    if (chat) {
      container.querySelectorAll('[data-copy]').forEach((b) => { b.onclick = () => { navigator.clipboard?.writeText(chat.messages[b.dataset.copy].text); store.toast('Copied'); }; });
      container.querySelectorAll('[data-speak]').forEach((b) => { b.onclick = () => toggleSpeak(Number(b.dataset.speak), chat.messages[b.dataset.speak].text); });
      container.querySelectorAll('[data-edit]').forEach((b) => { b.onclick = () => { if (inputEl) { inputEl.value = chat.messages[b.dataset.edit].text; draftText = inputEl.value; syncComposerUI(); inputEl.focus(); } }; });
      container.querySelectorAll('[data-retry], [data-regen]').forEach((b) => { b.onclick = () => { const lastUser = [...chat.messages].reverse().find((m) => m.role === 'user'); if (lastUser) sendMessage(lastUser.text); }; });
    }
  };
  draw(false);
}
