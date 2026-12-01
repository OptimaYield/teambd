// ==================== FIREBASE v10+ IMPORTS ====================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  onAuthStateChanged,
  signOut,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// ==================== আপনার FIREBASE CONFIG এখানে বসান ====================
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const isFirebaseConfigured = !firebaseConfig.apiKey.startsWith("YOUR_");
let auth = null;
let googleProvider = null;

if (isFirebaseConfigured) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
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
    { id: "p1", name: "Optima Web Launch", desc: "UI/UX & Firebase architecture guidelines" },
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
  return str.replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function showToast(msg, isError = false) {
  const box = $("toast-container");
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
  return `optima_data_${state.user ? state.user.uid : "guest"}`;
}

function saveUserData() {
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

// ==================== FIREBASE AUTH FUNCTIONS ====================
function showLoginError(message) {
  const errEl = $("login-error");
  errEl.textContent = message;
  errEl.classList.remove("hidden");
}

async function sendMagicLink(email) {
  if (!auth) {
    showLoginError("script.js-এ আপনার Firebase Config বসানো হয়নি!");
    return;
  }
  const btn = $("email-login-btn");
  btn.disabled = true;
  btn.textContent = "Sending magic link...";
  $("login-error").classList.add("hidden");

  const actionCodeSettings = {
    url: window.location.origin + window.location.pathname,
    handleCodeInApp: true
  };

  try {
    await sendSignInLinkToEmail(auth, email, actionCodeSettings);
    window.localStorage.setItem("optimaEmailForSignIn", email);
    state.lastMagicEmail = email;
    $("sent-email-display").textContent = email;
    $("login-form-box").classList.add("hidden");
    $("magic-link-sent-box").classList.remove("hidden");
    showToast("Magic login link sent to your email!");
  } catch (error) {
    showLoginError(error.message || "Failed to send sign-in link.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Continue with email";
  }
}

async function completeMagicLinkSignIn(email) {
  try {
    await signInWithEmailLink(auth, email, window.location.href);
    window.localStorage.removeItem("optimaEmailForSignIn");
    window.history.replaceState({}, document.title, window.location.pathname);
    showToast("Successfully signed in to BANIK!");
  } catch (error) {
    $("auth-loader").classList.add("hidden");
    $("login-view").classList.remove("hidden");
    showLoginError("Link expired or invalid. Please request a new magic link.");
  }
}

async function handleGoogleLogin() {
  if (!auth) {
    showLoginError("script.js-এ আপনার Firebase Config বসানো হয়নি!");
    return;
  }
  $("login-error").classList.add("hidden");
  try {
    await signInWithPopup(auth, googleProvider);
    showToast("Welcome to BANIK!");
  } catch (error) {
    if (error.code === "auth/popup-closed-by-user") return;
    showLoginError(error.message || "Google sign-in failed.");
  }
}

async function handleLogout() {
  if (!auth) return;
  try {
    await signOut(auth);
    state.user = null;
    state.activeChatId = null;
    $("profile-menu").classList.add("hidden");
    closeAllModals();
    showToast("Signed out successfully.");
  } catch (error) {
    showToast("Sign out failed: " + error.message, true);
  }
}// ==================== UI SYNC & PREFERENCES ====================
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
  $("input-model-name").textContent = state.model;

  const avatar = $("sidebar-avatar");
  if (state.user?.photoURL) {
    avatar.innerHTML = `<img src="${state.user.photoURL}" alt="Avatar" class="w-full h-full object-cover" />`;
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
    ? `<details class="mb-2 text-xs text-claudeMuted bg-claudeSubtle/60 rounded-xl px-3 py-2"><summary class="cursor-pointer font-medium">Thought process (${msg.model})</summary><p class="mt-1.5 leading-relaxed">${escapeHTML(msg.thought)}</p></details>`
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
          <span class="text-[11px] ml-1 opacity-70">${msg.model || state.model}</span>
        </div>
      </div>
    </div>`;
}

function renderActiveChat() {
  const chat = state.chats.find((c) => c.id === state.activeChatId);
  const hasMsgs = chat && chat.messages.length > 0;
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
    state.artifacts.unshift({ id: "art_" + Date.now(), title: "Snippet_" + (state.artifacts.length + 1) + ".js", lang: "js", code: sampleCode });
    return `Here is a clean, modular code snippet tailored for **${prompt.slice(0, 45)}**:\n\n\`\`\`javascript\n${sampleCode}\n\`\`\`\n\nI've also saved this to your **Artifacts** panel! *(Demo Mode — real AI API will connect here next.)*`;
  }
  return `Thanks for asking! You're chatting with **BANIK (${state.model})** inside Optima.\n\n**Your request:** "${prompt}"\n\nHere is a structured demo response:\n1. **Clarity:** Every UI screen, Firebase Auth flow, and modal is now active.\n2. **Next Step:** Whenever you're ready, connect your AI API endpoint inside \`generateDemoReply()\` in \`script.js\`.\n\nHow would you like to continue?`;
}

function sendMessage(customText = null) {
  const input = $("chat-input");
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
  const words = fullReply.split(" ");
  let i = 0;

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
  $("confirm-email-form").addEventListener("submit", (e) => {
    e.preventDefault();
    completeMagicLinkSignIn($("confirm-email-input").value.trim());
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
    $("billing-knob").classList.toggle("translate-x-6", state.yearlyBilling);
    $("billing-toggle-btn").classList.toggle("bg-claudeOrange", state.yearlyBilling);
    $("max-price").textContent = state.yearlyBilling ? "$17" : "$20";
    $("ultra-price").textContent = state.yearlyBilling ? "$85" : "$100";
  });

  // Settings Actions
  $("save-profile-btn").addEventListener("click", async () => {
    const newName = $("settings-name-input").value.trim() || "User";
    state.displayName = newName;
    state.bio = $("settings-bio-input").value.trim();
    if (auth?.currentUser) {
      try { await updateProfile(auth.currentUser, { displayName: newName }); } catch (_) {}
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
      document.querySelectorAll(".settings-tab").forEach((t) => t.classList.remove("border-claudeOrange", "text-claudeText", "font-medium"));
      tabBtn.classList.add("border-claudeOrange", "text-claudeText", "font-medium");
      document.querySelectorAll(".settings-pane").forEach((p) => p.classList.add("hidden"));
      $(`tab-${tabBtn.dataset.settingsTab}`).classList.remove("hidden");
    }

    const del1