// BANIk AI — Cloud-Synced Central Store (Supabase DB + Claude Dynamic Greetings)
import { dbService } from '../services/dbService.js';

const DEFAULT_SETTINGS = {
  theme: 'system',
  uiFont: 'sans',
  responseFont: 'serif',
  transcriptWidth: 'narrow',
  motion: 'system',
  contrast: 'system',
  language: 'en',
  languageLabel: 'English',
  dictationLanguage: 'Auto',
  customInstructions: '',
  generateMemory: false,
  capabilities: { artifacts: true, charts: true, files: true, internetFiles: false },
  notifications: { pushFinished: false, emailMentions: true, emailComments: true, emailShared: true },
  privacy: { locationMetadata: true, helpImprove: true }
};

function createEmptyWorkspace() {
  return {
    chats: [],
    projects: [],
    artifacts: [],
    memories: [],
    installedPlugins: ['google-workspace', 'import-memory', 'morning', 'skill-creator'],
    supportMessages: [
      { id: 'sup-1', from: 'bot', text: 'Welcome to BANIk Support. How can we help you today?', time: 'Now' }
    ]
  };
}

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

export const store = {
  session: null,
  user: { id: '', fullName: '', displayName: '', email: '', workRole: '', avatarUrl: '', plan: 'Free' },
  settings: readJSON('banik_settings_v1', DEFAULT_SETTINGS),
  workspace: createEmptyWorkspace(),

  route: window.location.pathname || '/',
  activeChatId: null,
  isIncognito: false,
  incognitoMessages: [],
  composerMode: 'chat',
  selectedModel: 'Sonnet 5.5',
  selectedEffort: 'Medium',
  thinkingEnabled: true,
  webSearchEnabled: true,
  pendingFiles: [],
  isGenerating: false,
  showCustomizeBanner: true,
  toastTimer: null,
  syncTimer: null,
  _hydratedUser: '',
  _greetingText: '',
  listeners: new Set(),

  subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); },
  notify() { this.listeners.forEach((fn) => fn(this)); },
  _wsKey() { return this.user.id ? `banik_ws_${this.user.id}` : null; },
  _setKey() { return this.user.id ? `banik_set_${this.user.id}` : 'banik_settings_v1'; },

  _scheduleCloudSync() {
    if (!this.user.id) return;
    clearTimeout(this.syncTimer);
    this.syncTimer = setTimeout(() => {
      dbService.syncAll(this.user.id, this.workspace, this.settings);
    }, 600);
  },

  saveSettings() {
    localStorage.setItem(this._setKey(), JSON.stringify(this.settings));
    localStorage.setItem('banik_settings_v1', JSON.stringify(this.settings));
    this.applyAppearance();
    this._scheduleCloudSync();
    this.notify();
  },

  saveWorkspace() {
    const key = this._wsKey();
    if (key) localStorage.setItem(key, JSON.stringify(this.workspace));
    this._scheduleCloudSync();
    this.notify();
  },
  setSession(session) {
    this.session = session;
    if (session?.user) {
      const meta = session.user.user_metadata || {};
      const email = session.user.email || '';
      const baseName = email ? email.split('@')[0] : 'User';
      this.user = {
        id: session.user.id,
        fullName: meta.full_name || meta.name || baseName,
        displayName: meta.display_name || meta.full_name || meta.name || baseName,
        email,
        workRole: meta.work_role || '',
        avatarUrl: meta.avatar_url || '',
        plan: meta.plan || 'Free'
      };
      this.settings = readJSON(this._setKey(), DEFAULT_SETTINGS);
      this.workspace = readJSON(this._wsKey(), createEmptyWorkspace());
      this._greetingText = '';
      this.applyAppearance();

      if (this._hydratedUser !== this.user.id) {
        this._hydratedUser = this.user.id;
        dbService.loadUserData(this.user.id).then((cloud) => {
          if (!cloud) return;
          if (cloud.chats.length) this.workspace.chats = cloud.chats;
          if (cloud.projects.length) this.workspace.projects = cloud.projects;
          if (cloud.artifacts.length) this.workspace.artifacts = cloud.artifacts;
          if (cloud.state?.settings) this.settings = { ...this.settings, ...cloud.state.settings };
          if (cloud.state?.memories) this.workspace.memories = cloud.state.memories;
          if (cloud.state?.installed_plugins) this.workspace.installedPlugins = cloud.state.installed_plugins;
          this.applyAppearance();
          window.dispatchEvent(new Event('popstate'));
        });
      }
    }
    this.notify();
  },

  enableDemoMode() { this.toast('Please sign in with Google or Email to continue'); },

  clearAuth() {
    this.session = null;
    this._hydratedUser = '';
    this._greetingText = '';
    this.user = { id: '', fullName: '', displayName: '', email: '', workRole: '', avatarUrl: '', plan: 'Free' };
    this.workspace = createEmptyWorkspace();
    this.activeChatId = null;
    this.isIncognito = false;
    this.incognitoMessages = [];
    this.pendingFiles = [];
    this.notify();
  },

  isAuthenticated() { return Boolean(this.session && this.user.id); },

  applyAppearance() {
    const root = document.documentElement;
    const { theme, uiFont, responseFont, transcriptWidth, contrast, motion } = this.settings;
    const resolvedTheme = theme === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : theme;
    root.setAttribute('data-theme', resolvedTheme);
    root.setAttribute('data-ui-font', uiFont);
    root.setAttribute('data-response-font', responseFont);
    root.setAttribute('data-width', transcriptWidth);
    root.setAttribute('data-contrast', contrast);
    root.setAttribute('data-motion', motion === 'reduce' ? 'reduce' : 'default');
  },

  getGreeting() {
    if (this._greetingText) return this._greetingText;
    const raw = (this.user.displayName || this.user.fullName || '').trim();
    const first = raw.split(/\s+/)[0] || '';
    const h = new Date().getHours();
    const tod = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const isNew = this.workspace.chats.length === 0;
    const pool = isNew
      ? ["You're here!", first ? `Welcome, ${first}` : "You're here!"]
      : [
          "You're here!",
          first ? `Back at it, ${first}` : 'Back at it',
          first ? `${tod}, ${first}` : tod,
          first ? `How's it going, ${first}?` : "How's it going?",
          "What's on your mind?",
          'Ready when you are'
        ];
    this._greetingText = pool[Math.floor(Math.random() * pool.length)];
    return this._greetingText;
  },

  toast(message) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    clearTimeout(this.toastTimer);
    root.innerHTML = `<div class="toast-item">${message}</div>`;
    this.toastTimer = setTimeout(() => { root.innerHTML = ''; }, 2100);
  }
};
