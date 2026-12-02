// ==================== আপনার SUPABASE CONFIG ====================
const SUPABASE_URL = "https://ghepuzkwqjgldjththtg.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_fKRYSDc8hKDJR-N6VbMKXw_oNHudYV6";

const isSupabaseConfigured =
  Boolean(SUPABASE_URL && SUPABASE_ANON_KEY) &&
  !SUPABASE_URL.startsWith("YOUR_") &&
  !SUPABASE_ANON_KEY.startsWith("YOUR_");

let supabaseClient = null;
if (isSupabaseConfigured && window.supabase && typeof window.supabase.createClient === "function") {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// ==================== APP STATE ====================
const state = {
  user: null,
  displayName: "User",
  bio: "",
  plan: "Free",
  model: "Sonnet 5.5",
  thinking: false,
  codeMode: false,
  attachedFile: null,
  yearlyBilling: false,
  theme: "cream",
  font: "serif",
  chats: [],
  activeChatId: null,
  lastMagicEmail: "",
  projects: [
    { id: "p1", name: "Optima Web Launch", desc: "UI/UX & Supabase architecture guidelines" },
    { id: "p2", name: "Marketing Copywriter", desc: "High-converting emails & landing pages" }
  ],
  artifacts: [
    {
      id: "a1",
      title: "BANIK Starter Card.html",
      lang: "html",
      code: `<div class="card">\n  <h2>✺ BANIK Workspace</h2>\n  <p>Built with Optima AI.</p>\n</div>`
    }
  ],
  plugins: { webSearch: true, github: false, googleDrive: false, codeRunner: true }
};

// ==================== HELPERS ====================
const $ = (id) => document.getElementById(id);

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

function escapeHTML(str = "") {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function showToast(msg, isError = false) {
  const box = $("toast-container");
  if (!box) return;
  const el = document.createElement("div");
  el.className = `pointer-events-auto animate-fade-up px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium shadow-lg border ${
    isError
      ? "bg-red-600 text-white border-red-700"
      : "bg-claudeSurface text-claudeText border-claudeBorder"
  }`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function getGreeting() {
  const hr = new Date().getHours();
  if (hr < 12) return "Good morning";
  if (hr < 17) return "Good afternoon";
  return "Good evening";
}

function getStorageKey() {
  return `optima_data_${state.user ? state.user.id : "guest"}`;
}

function saveUserData() {
  try {
    localStorage.setItem(getStorageKey(), JSON.stringify({
      displayName: state.displayName,
      bio: state.bio,
      plan: state.plan,
      model: state.model,
      theme: state.theme,
      font: state.font,
      chats: state.chats,
      projects: state.projects,
      artifacts: state.artifacts,
      plugins: state.plugins
    }));
  } catch (e) {
    console.warn("Storage write error:", e);
  }
}

function loadUserData() {
  try {
    const raw = localStorage.getItem(getStorageKey());
    if (!raw) return;
    const saved = JSON.parse(raw);
    Object.assign(state, saved);
  } catch (e) {
    console.warn("Storage read error:", e);
  }
}

// ==================== SUPABASE AUTH FUNCTIONS ====================
function showLoginError(message) {
  const errEl = $("login-error");
  if (!errEl) return;
  errEl.textContent = message;
  errEl.classList.remove("hidden");
}

function hideLoginError() {
  const errEl = $("login-error");
  if (errEl) errEl.classList.add("hidden");
}

async function sendMagicLink(email) {
  if (!supabaseClient) {
    showLoginError("script.js-এ আপনার SUPABASE_URL এবং SUPABASE_ANON_KEY বসানো হয়নি!");
    return;
  }
  const btn = $("email-login-btn");
  btn.disabled = true;
  btn.textContent = "Sending magic link...";
  hideLoginError();

  try {
    const { error } = await supabaseClient.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: window.location.origin + window.location.pathname
      }
    });
    if (error) throw error;

    state.lastMagicEmail = email;
    $("sent-email-display").textContent = email;
    $("login-form-box").classList.add("hidden");
    $("magic-link-sent-box").classList.remove("hidden");
    refreshIcons();
    showToast("Magic login link sent to your email!");
  } catch (error) {
    showLoginError(error.message || "Failed to send sign-in link.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Continue with email";
  }
}

async function handleGoogleLogin() {
  if (!supabaseClient) {
    showLoginError("script.js-এ আপনার SUPABASE_URL এবং SUPABASE_ANON_KEY বসানো হয়নি!");
    return;
  }
  hideLoginError();

  try {
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + window.location.pathname
      }
    });
    if (error) throw error;
  } catch (error) {
    showLoginError(error.message || "Google sign-in failed.");
  }
}

async function handleLogout() {
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    state.user = null;
    state.activeChatId = null;
    $("profile-menu").classList.add("hidden");
    closeAllModals();
    showToast("Signed out successfully.");
  } catch (error) {
    showToast("Sign out failed: " + error.message, true);
  }
}

function handleAuthSession(session) {
  const loader = $("auth-loader");
  const loginView = $("login-view");
  const appView = $("app-view");

  if (session && session.user) {
    state.user = session.user;
    const meta = session.user.user_metadata || {};
    state.displayName =
      meta.full_name ||
      meta.name ||
      (session.user.email ? session.user.email.split("@")[0] : "User");
    state.bio = meta.bio || "";

    loadUserData();
    applyPreferences();
    updateUIForUser();
    renderActiveBadges();
    renderSidebarHistory();
    renderActiveChat();

    loader.classList.add("hidden");
    loginView.classList.add("hidden");
    appView.classList.remove("hidden");
    refreshIcons();
  } else {
    state.user = null;
    state.activeChatId = null;
    $("magic-link-sent-box").classList.add("hidden");
    $("login-form-box").classList.remove("hidden");

    loader.classList.add("hidden");
    appView.classList.add("hidden");
    loginView.classList.remove("hidden");
    refreshIcons();
  }
}

// ==================== UI SYNC & PREFERENCES ====================
function applyPreferences() {
  document.body.classList.toggle("dark-theme", state.theme === "dark");
  document.body.classList.toggle("font-ui-sans", state.font === "sans");
  $("theme-cream-btn").classList.toggle("border-claudeOrange", state.theme === "cream");
  $("theme-dark-btn").classList.toggle("border-claudeOrange", state.theme === "dark");
  $("font-serif-btn").classList.toggle("border-claudeOrange", state.font === "serif");
  $("font-sans-btn").classList.toggle("border-claudeOrange", state.font === "sans");
}

function updateUIForUser() {
  const firstName = (state.displayName || "User").split(" ")[0];
  $("welcome-greeting").textContent = `${getGreeting()}, ${firstName}`;
  $("sidebar-user-name").textContent = state.displayName;
  $("sidebar-user-plan").textContent = `${state.plan} plan`;
  $("settings-plan-label").textContent = `${state.plan} plan`;
  $("menu-user-email").textContent = state.user?.email || "";
  $("settings-name-input").value = state.displayName;
  $("settings-email-input").value = state.user?.email || "";
  $("settings-bio-input").value = state.bio || "";
  $("header-model-name").textContent = state.model;
  $("input-model-name").textContent = state.model;  const avatar = $("sidebar-avatar");
  const photoURL = state.user?.user_metadata?.avatar_url || state.user?.user_metadata?.picture;
  if (photoURL) {
    avatar.innerHTML = `<img src="${escapeHTML(photoURL)}" alt="Avatar" class="w-full h-full object-cover" />`;
  } else {
    avatar.textContent = (state.displayName || "U").slice(0, 2).toUpperCase();
  }

  document.querySelectorAll(".model-option").forEach((btn) => {
    const active = btn.dataset.model === state.model;
    btn.classList.toggle("border-claudeOrange", active);
    btn.querySelector(".model-check").classList.toggle("hidden", !active);
  });
}

// ==================== MODALS & SIDEBAR ====================
function openModal(id) {
  $(id).classList.remove("hidden");
  refreshIcons();
}

function closeAllModals() {
  document.querySelectorAll(".modal-overlay").forEach((m) => m.classList.add("hidden"));
}

function toggleSidebar(forceOpen = null) {
  const sb = $("sidebar");
  const bd = $("sidebar-backdrop");
  if (window.innerWidth < 768) {
    const willOpen = forceOpen !== null ? forceOpen : sb.classList.contains("-translate-x-full");
    sb.classList.toggle("-translate-x-full", !willOpen);
    bd.classList.toggle("hidden", !willOpen);
  } else {
    sb.classList.toggle("sidebar-collapsed");
  }
}

function renderActiveBadges() {
  const wrap = $("active-badges");
  const badges = [];
  if (state.codeMode) {
    badges.push(`<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-claudeOrange/15 text-claudeOrange text-xs font-medium">
      Code Mode <button type="button" id="clear-code-badge" class="hover:opacity-70">×</button></span>`);
  }
  if (state.attachedFile) {
    badges.push(`<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-claudeSubtle text-claudeText text-xs">
      📎 ${escapeHTML(state.attachedFile)} <button type="button" id="clear-file-badge" class="hover:opacity-70">×</button></span>`);
  }
  wrap.innerHTML = badges.join("");
  wrap.classList.toggle("hidden", badges.length === 0);
  wrap.classList.toggle("flex", badges.length > 0);
  $("code-mode-dot").classList.toggle("hidden", !state.codeMode);
}

// ==================== CHAT ENGINE & DEMO AI ====================
function renderSidebarHistory() {
  const list = $("chat-history-list");
  if (!state.chats.length) {
    list.innerHTML = `<p class="text-xs text-claudeMuted px-3 py-2">No conversations yet.</p>`;
    return;
  }
  list.innerHTML = state.chats.map((c) => `
    <div data-chat-id="${c.id}" class="chat-item group flex items-center justify-between px-3 py-2 rounded-lg text-sm cursor-pointer transition ${
      c.id === state.activeChatId ? "bg-claudeSubtle font-medium text-claudeText" : "text-claudeMuted hover:bg-claudeSubtle/70 hover:text-claudeText"
    }">
      <span class="truncate pr-2">${escapeHTML(c.title)}</span>
      <button type="button" data-delete-chat="${c.id}" class="opacity-0 group-hover:opacity-100 p-1 hover:text-red-600 transition">
        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
      </button>
    </div>
  `).join("");
  refreshIcons();
}

function formatDemoMarkdown(text) {
  return escapeHTML(text)
    .replace(/```(\w+)?\n([\s\S]*?)```/g, (_, _l, code) => `<pre><code>${code.trim()}</code></pre>`)
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br/>");
}

function buildMessageHTML(msg, idx) {
  if (msg.role === "user") {
    const initials = (state.displayName || "U").slice(0, 2).toUpperCase();
    return `
      <div class="flex justify-end animate-fade-up">
        <div class="max-w-[85%] bg-claudeSubtle text-claudeText px-4 py-3 rounded-2xl rounded-tr-sm text-sm sm:text-base flex items-start gap-2.5">
          <div class="whitespace-pre-wrap leading-relaxed">${escapeHTML(msg.text)}</div>
          <span class="w-6 h-6 rounded-full bg-claudeText text-claudeBg text-[10px] font-semibold flex items-center justify-center shrink-0 mt-0.5">${initials}</span>
        </div>
      </div>`;
  }
  const thoughtHTML = msg.thought
    ? `<details class="mb-2 text-xs text-claudeMuted bg-claudeSubtle/60 rounded-xl px-3 py-2"><summary class="cursor-pointer font-medium">Thought process (${escapeHTML(msg.model || state.model)})</summary><p class="mt-1.5 leading-relaxed">${escapeHTML(msg.thought)}</p></details>`
    : "";
  return `
    <div class="flex items-start gap-3 animate-fade-up" data-msg-idx="${idx}">
      <span class="text-claudeOrange text-2xl leading-none mt-0.5 shrink-0">✺</span>
      <div class="min-w-0 flex-1">
        ${thoughtHTML}
        <div class="ai-reply-text text-sm sm:text-[15.5px] text-claudeText">${formatDemoMarkdown(msg.text)}</div>
        <div class="flex items-center gap-1 mt-2.5 text-claudeMuted">
          <button type="button" data-copy-msg="${idx}" title="Copy" class="p-1.5 rounded-lg hover:bg-claudeSubtle hover:text-claudeText"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>
          <button type="button" data-retry-msg="${idx}" title="Retry" class="p-1.5 rounded-lg hover:bg-claudeSubtle hover:text-claudeText"><i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i></button>
          <button type="button" data-toast="Thanks for your feedback!" class="p-1.5 rounded-lg hover:bg-claudeSubtle hover:text-claudeText"><i data-lucide="thumbs-up" class="w-3.5 h-3.5"></i></button>
          <span class="text-[11px] ml-1 opacity-70">${escapeHTML(msg.model || state.model)}</span>
        </div>
      </div>
    </div>`;
}

function renderActiveChat() {
  const chat = state.chats.find((c) => c.id === state.activeChatId);
  const hasMsgs = Boolean(chat && chat.messages.length > 0);
  $("welcome-screen").classList.toggle("hidden", hasMsgs);
  $("messages-container").classList.toggle("hidden", !hasMsgs);
  $("header-chat-title").textContent = hasMsgs ? chat.title : "";
  if (hasMsgs) {
    $("messages-container").innerHTML = chat.messages.map((m, i) => buildMessageHTML(m, i)).join("");
    refreshIcons();
    const scroller = $("chat-scroll-container");
    scroller.scrollTop = scroller.scrollHeight;
  }
}

function generateDemoReply(prompt) {
  const lower = prompt.toLowerCase();
  if (state.codeMode || lower.includes("code") || lower.includes("html") || lower.includes("javascript")) {
    const sampleCode = `// Generated by BANIK (${state.model})\nfunction greetOptima(name) {\n  return \`✺ Welcome to BANIK, \${name}!\`;\n}\nconsole.log(greetOptima("${state.displayName}"));`;
    state.artifacts.unshift({
      id: "art_" + Date.now(),
      title: "Snippet_" + (state.artifacts.length + 1) + ".js",
      lang: "js",
      code: sampleCode
    });
    return `Here is a clean, modular code snippet tailored for **${prompt.slice(0, 45)}**:\n\n\`\`\`javascript\n${sampleCode}\n\`\`\`\n\nI've also saved this to your **Artifacts** panel! *(Demo Mode — real AI API will connect here next.)*`;
  }
  return `Thanks for asking! You're chatting with **BANIK (${state.model})** inside Optima.\n\n**Your request:** "${prompt}"\n\nHere is a structured demo response:\n1. **Clarity:** Every UI screen, Supabase Auth flow, and modal is now active.\n2. **Next Step:** Whenever you're ready, connect your AI API endpoint inside \`generateDemoReply()\` in \`script.js\`.\n\nHow would you like to continue?`;
}

function streamReplyIntoMessage(aiMsg, fullReply) {
  const words = fullReply.split(" ");
  let i = 0;
  aiMsg.text = "";

  const timer = setInterval(() => {
    aiMsg.text += (i === 0 ? "" : " ") + words[i];
    i++;
    renderActiveChat();
    if (i >= words.length) {
      clearInterval(timer);
      saveUserData();
    }
  }, 24);
}

function sendMessage(customText = null) {  const input = $("chat-input");
  const rawText = (customText ?? input.value).trim();
  if (!rawText) return;

  const finalPrompt = state.attachedFile ? `[Attached: ${state.attachedFile}]\n${rawText}` : rawText;
  let chat = state.chats.find((c) => c.id === state.activeChatId);
  if (!chat) {
    chat = { id: "c_" + Date.now(), title: rawText.slice(0, 32), model: state.model, messages: [] };
    state.chats.unshift(chat);
    state.activeChatId = chat.id;
  }

  chat.messages.push({ role: "user", text: finalPrompt });
  input.value = "";
  input.style.height = "auto";
  state.attachedFile = null;
  renderActiveBadges();
  renderSidebarHistory();
  renderActiveChat();

  const fullReply = generateDemoReply(rawText);
  const aiMsg = {
    role: "assistant",
    model: state.model,
    thought: state.thinking ? `Analyzed prompt intent using ${state.model}, organized concise response structure.` : "",
    text: ""
  };
  chat.messages.push(aiMsg);
  streamReplyIntoMessage(aiMsg, fullReply);
}

// ==================== WORKSPACE MODAL VIEWS ====================
function openWorkspaceView(type) {
  const title = $("workspace-modal-title");
  const body = $("workspace-modal-body");

  if (type === "projects") {
    title.textContent = "Projects";
    body.innerHTML = `
      <form id="new-project-form" class="flex gap-2 mb-3">
        <input id="new-project-name" required placeholder="New project name..." class="flex-1 px-3 py-2 rounded-xl border border-claudeBorder bg-claudeBg text-sm focus:outline-none focus:border-claudeOrange" />
        <button type="submit" class="px-4 py-2 rounded-xl bg-claudeOrange text-white text-sm font-medium">Create</button>
      </form>
      ${state.projects.map((p) => `
        <div data-open-project="${escapeHTML(p.name)}" class="p-3.5 rounded-xl border border-claudeBorder hover:border-claudeOrange cursor-pointer transition bg-claudeBg">
          <div class="font-medium text-sm">${escapeHTML(p.name)}</div>
          <div class="text-xs text-claudeMuted mt-0.5">${escapeHTML(p.desc)}</div>
        </div>`).join("")}`;
  } else if (type === "artifacts") {
    title.textContent = "Artifacts";
    body.innerHTML = state.artifacts.map((a, idx) => `
      <div class="p-3.5 rounded-xl border border-claudeBorder bg-claudeBg space-y-2">
        <div class="flex items-center justify-between">
          <span class="font-medium text-sm">${escapeHTML(a.title)}</span>
          <button type="button" data-copy-artifact="${idx}" class="text-xs px-2.5 py-1 rounded-lg bg-claudeOrange/15 text-claudeOrange font-medium">Copy</button>
        </div>
        <pre class="bg-[#1E1D1B] text-[#EAE6DC] p-3 rounded-xl text-xs overflow-x-auto"><code>${escapeHTML(a.code)}</code></pre>
      </div>`).join("");
  } else if (type === "plugins") {
    title.textContent = "Plugins & Integrations";
    const items = [
      ["webSearch", "Web Search", "Search live web results in chat"],
      ["github", "GitHub Sync", "Read repositories & pull requests"],
      ["googleDrive", "Google Drive", "Import docs & spreadsheets"],
      ["codeRunner", "Code Sandbox", "Preview generated HTML & JS"]
    ];
    body.innerHTML = items.map(([key, label, desc]) => `
      <div class="flex items-center justify-between p-3.5 rounded-xl border border-claudeBorder bg-claudeBg">
        <div><div class="font-medium text-sm">${label}</div><div class="text-xs text-claudeMuted">${desc}</div></div>
        <button type="button" data-toggle-plugin="${key}" class="px-3 py-1 rounded-full text-xs font-semibold transition ${
          state.plugins[key] ? "bg-claudeOrange text-white" : "bg-claudeSubtle text-claudeMuted"
        }">${state.plugins[key] ? "Enabled" : "Off"}</button>
      </div>`).join("");
  }
  openModal("workspace-modal");
}

// ==================== EVENT LISTENERS & INIT ====================
function bindEvents() {
  // Login & Magic Link events
  $("google-login-btn").addEventListener("click", handleGoogleLogin);
  $("email-login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    sendMagicLink($("login-email-input").value.trim());
  });
  $("resend-link-btn").addEventListener("click", () => state.lastMagicEmail && sendMagicLink(state.lastMagicEmail));
  $("back-to-login-btn").addEventListener("click", () => {
    $("magic-link-sent-box").classList.add("hidden");
    $("login-form-box").classList.remove("hidden");
  });

  // Sidebar & Navigation
  $("open-sidebar-btn").addEventListener("click", () => toggleSidebar());
  $("close-sidebar-btn").addEventListener("click", () => toggleSidebar(false));
  $("sidebar-backdrop").addEventListener("click", () => toggleSidebar(false));
  const startNewChat = () => {
    state.activeChatId = null;
    renderSidebarHistory();
    renderActiveChat();
    if (window.innerWidth < 768) toggleSidebar(false);
    $("chat-input").focus();
  };
  $("new-chat-btn").addEventListener("click", startNewChat);
  $("logo-home-btn").addEventListener("click", startNewChat);
  $("nav-projects").addEventListener("click", () => { openWorkspaceView("projects"); if (window.innerWidth < 768) toggleSidebar(false); });
  $("nav-artifacts").addEventListener("click", () => { openWorkspaceView("artifacts"); if (window.innerWidth < 768) toggleSidebar(false); });
  $("nav-plugins").addEventListener("click", () => { openWorkspaceView("plugins"); if (window.innerWidth < 768) toggleSidebar(false); });
  $("nav-code").addEventListener("click", () => {
    state.codeMode = !state.codeMode;
    renderActiveBadges();
    showToast(state.codeMode ? "Code Mode activated" : "Code Mode disabled");
    if (window.innerWidth < 768) toggleSidebar(false);
  });

  // Profile menu & Modals
  $("profile-trigger-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    $("profile-menu").classList.toggle("hidden");
  });
  $("menu-settings-btn").addEventListener("click", () => { $("profile-menu").classList.add("hidden"); openModal("settings-modal"); });
  $("menu-pricing-btn").addEventListener("click", () => { $("profile-menu").classList.add("hidden"); openModal("pricing-modal"); });
  $("header-upgrade-btn").addEventListener("click", () => openModal("pricing-modal"));
  $("settings-open-pricing-btn").addEventListener("click", () => { closeAllModals(); openModal("pricing-modal"); });
  $("header-model-btn").addEventListener("click", () => openModal("model-modal"));
  $("input-model-btn").addEventListener("click", () => openModal("model-modal"));
  $("menu-logout-btn").addEventListener("click", handleLogout);
  $("settings-logout-btn").addEventListener("click", handleLogout);

  // Chat Input
  $("send-btn").addEventListener("click", () => sendMessage());
  $("chat-input").addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = Math.min(this.scrollHeight, 160) + "px";
  });
  $("chat-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  });
  $("attach-btn").addEventListener("click", () => $("file-upload-input").click());
  $("file-upload-input").addEventListener("change", (e) => {
    if (e.target.files[0]) { state.attachedFile = e.target.files[0].name; renderActiveBadges(); }
  });
  $("thinking-toggle-btn").addEventListener("click", function () {
    state.thinking = !state.thinking;
    this.classList.toggle("thinking-active", state.thinking);
    showToast(state.thinking ? "Extended Thinking ON" : "Extended Thinking OFF");
  });

  // Pricing Billing Toggle
  $("billing-toggle-btn").addEventListener("click", () => {
    state.yearlyBilling = !state.yearlyBilling;
    $("billing-knob").classList.toggle("translate-x-6", state.yearlyBilling);    $("billing-toggle-btn").classList.toggle("bg-claudeOrange", state.yearlyBilling);
    $("max-price").textContent = state.yearlyBilling ? "$17" : "$20";
    $("ultra-price").textContent = state.yearlyBilling ? "$85" : "$100";
  });

  // Settings Actions
  $("save-profile-btn").addEventListener("click", async () => {
    const newName = $("settings-name-input").value.trim() || "User";
    state.displayName = newName;
    state.bio = $("settings-bio-input").value.trim();
    if (supabaseClient && state.user) {
      try {
        await supabaseClient.auth.updateUser({
          data: { full_name: newName, bio: state.bio }
        });
      } catch (_) {}
    }
    saveUserData();
    updateUIForUser();
    showToast("Profile updated!");
  });
  $("theme-cream-btn").addEventListener("click", () => { state.theme = "cream"; applyPreferences(); saveUserData(); });
  $("theme-dark-btn").addEventListener("click", () => { state.theme = "dark"; applyPreferences(); saveUserData(); });
  $("font-serif-btn").addEventListener("click", () => { state.font = "serif"; applyPreferences(); saveUserData(); });
  $("font-sans-btn").addEventListener("click", () => { state.font = "sans"; applyPreferences(); saveUserData(); });
  $("export-chats-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.chats, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "banik-optima-chats.json";
    a.click();
    showToast("Chat history exported!");
  });
  $("clear-chats-btn").addEventListener("click", () => {
    if (!confirm("Delete all chat history?")) return;
    state.chats = [];
    state.activeChatId = null;
    saveUserData();
    renderSidebarHistory();
    renderActiveChat();
    showToast("All chats cleared.");
  });

  // Delegated Form Submit (New Project)
  document.addEventListener("submit", (e) => {
    if (e.target.id === "new-project-form") {
      e.preventDefault();
      const nameInput = $("new-project-name");
      const name = nameInput?.value.trim();
      if (!name) return;
      state.projects.unshift({ id: "p_" + Date.now(), name, desc: "Custom Optima workspace project" });
      saveUserData();
      openWorkspaceView("projects");
      showToast(`Project "${name}" created!`);
    }
  });

  // Global Delegated Clicks
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#profile-menu") && !e.target.closest("#profile-trigger-btn")) {
      $("profile-menu").classList.add("hidden");
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) $(closeBtn.dataset.closeModal).classList.add("hidden");
    if (e.target.classList.contains("modal-overlay")) e.target.classList.add("hidden");

    const toastEl = e.target.closest("[data-toast]");
    if (toastEl) showToast(toastEl.dataset.toast);

    const chip = e.target.closest(".suggestion-chip");
    if (chip) sendMessage(chip.dataset.prompt);

    const modelBtn = e.target.closest(".model-option");
    if (modelBtn) {
      state.model = modelBtn.dataset.model;
      saveUserData();
      updateUIForUser();
      closeAllModals();
      showToast(`Switched to ${state.model}`);
    }

    const planBtn = e.target.closest("[data-select-plan]");
    if (planBtn) {
      state.plan = planBtn.dataset.selectPlan;
      saveUserData();
      updateUIForUser();
      closeAllModals();
      showToast(`Active plan updated to ${state.plan}!`);
    }

    const tabBtn = e.target.closest("[data-settings-tab]");
    if (tabBtn) {
      document.querySelectorAll(".settings-tab").forEach((t) =>
        t.classList.remove("border-claudeOrange", "text-claudeText", "font-medium")
      );
      tabBtn.classList.add("border-claudeOrange", "text-claudeText", "font-medium");
      document.querySelectorAll(".settings-pane").forEach((p) => p.classList.add("hidden"));
      $(`tab-${tabBtn.dataset.settingsTab}`).classList.remove("hidden");
    }

    const delBtn = e.target.closest("[data-delete-chat]");
    if (delBtn) {
      e.stopPropagation();
      const id = delBtn.dataset.deleteChat;
      state.chats = state.chats.filter((c) => c.id !== id);
      if (state.activeChatId === id) state.activeChatId = state.chats[0]?.id || null;
      saveUserData();
      renderSidebarHistory();
      renderActiveChat();
      showToast("Chat deleted.");
      return;
    }

    const chatItem = e.target.closest(".chat-item");
    if (chatItem) {
      state.activeChatId = chatItem.dataset.chatId;
      renderSidebarHistory();
      renderActiveChat();
      if (window.innerWidth < 768) toggleSidebar(false);
      return;
    }

    const copyMsgBtn = e.target.closest("[data-copy-msg]");
    if (copyMsgBtn) {
      const chat = state.chats.find((c) => c.id === state.activeChatId);
      const msg = chat?.messages[Number(copyMsgBtn.dataset.copyMsg)];
      if (msg && navigator.clipboard) {
        navigator.clipboard.writeText(msg.text).then(() => showToast("Response copied!"));
      }
      return;
    }

    const retryMsgBtn = e.target.closest("[data-retry-msg]");
    if (retryMsgBtn) {
      const idx = Number(retryMsgBtn.dataset.retryMsg);
      const chat = state.chats.find((c) => c.id === state.activeChatId);
      if (chat && chat.messages[idx] && idx > 0) {
        const prevUserMsg = chat.messages[idx - 1];
        const aiMsg = chat.messages[idx];
        aiMsg.model = state.model;
        aiMsg.thought = state.thinking ? `Re-analyzed prompt using ${state.model}.` : "";
        streamReplyIntoMessage(aiMsg, generateDemoReply(prevUserMsg.text));
      }
      return;
    }

    if (e.target.id === "clear-code-badge") {
      state.codeMode = false;
      renderActiveBadges();
      return;
    }

    if (e.target.id === "clear-file-badge") {
      state.attachedFile = null;
      $("file-upload-input").value = "";
      renderActiveBadges();
      return;
    }

    const projEl = e.target.closest("[data-open-project]");
    if (projEl) {
      closeAllModals();
      showToast(`Opened project: ${projEl.dataset.openProject}`);
      return;
    }

    const copyArtBtn = e.target.closest("[data-copy-artifact]");
    if (copyArtBtn) {
      const art = state.artifacts[Number(copyArtBtn.dataset.copyArtifact)];
      if (art && navigator.clipboard) {
        navigator.clipboard.writeText(art.code).then(() => showToast(`Copied ${art.title}!`));
      }
      return;
    }

    const togglePluginBtn = e.target.closest("[data-toggle-plugin]");
    if (togglePluginBtn) {
      const key = togglePluginBtn.dataset.togglePlugin;
      state.plugins[key] = !state.plugins[key];
      saveUserData();
      openWorkspaceView("plugins");
      showToast(`${key} ${state.plugins[key] ? "enabled" : "disabled"}`);
    }
  });
}

// ==================== INITIALIZE APP ====================
async function initApp() {
  refreshIcons();
  bindEvents();
  applyPreferences();

  if (!supabaseClient) {
    handleAuthSession(null);
    showLoginError("লগইন চালু করতে script.js-এর একদম উপরে আপনার SUPABASE_URL এবং SUPABASE_ANON_KEY বসান।");
    return;
  }

  try {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) console.warn("Session error:", error.message);
    handleAuthSession(data?.session || null);
  } catch (err) {
    console.warn("Supabase init error:", err);
    handleAuthSession(null);
  }

  supabaseClient.auth.onAuthStateChange((_event, session) => {
    handleAuthSession(session);
  });
}

document.addEventListener("DOMContentLoaded", initApp);