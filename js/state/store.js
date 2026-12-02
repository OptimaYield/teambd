// BANIk AI — Central Reactive Store (Group 1 Local Sync, Group 2 Supabase Ready)
const STORAGE_KEYS = {
  settings: 'banik_settings_v1',
  data: 'banik_workspace_v1',
  demoAuth: 'banik_demo_session_v1'
};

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
  capabilities: {
    artifacts: true,
    charts: true,
    files: true,
    internetFiles: false
  },
  notifications: {
    pushFinished: false,
    emailMentions: true,
    emailComments: true,
    emailShared: true
  },
  privacy: {
    locationMetadata: true,
    helpImprove: true
  }
};

const DEFAULT_WORKSPACE = {
  chats: [
    {
      id: 'chat-greeting',
      title: 'Greeting',
      updatedAt: Date.now() - 120000,
      projectId: null,
      starred: false,
      messages: [
        { id: 'm1', role: 'user', text: 'Hi', time: 'just now' },
        { id: 'm2', role: 'assistant', text: 'Hi there! What can I help you with today?', time: 'just now', model: 'Sonnet 5' }
      ]
    },
    {
      id: 'chat-bn-1',
      title: 'পেমেন্ট ওয়েবসাইট আপডেট ও উন্নয়ন',
      updatedAt: Date.now() - 3600000,
      projectId: null,
      starred: false,
      messages: [
        { id: 'm3', role: 'user', text: 'আমার ওয়েবসাইটের পেমেন্ট পেজ আরও সুন্দর ও দ্রুত করতে চাই।', time: '1h ago' },
        { id: 'm4', role: 'assistant', text: 'নিশ্চয়ই! আমরা ক্লিন কার্ড লেআউট, ইনস্ট্যান্ট ভ্যালিডেশন এবং নিরাপদ চেকআউট ফ্লো দিয়ে আপনার পেমেন্ট পেজ আপগ্রেড করতে পারি। কোথা থেকে শুরু করবেন?', time: '1h ago', model: 'Sonnet 5' }
      ]
    }
  ],
  projects: [],
  artifacts: [],
  memories: [
    { id: 'mem-1', text: 'Builds web apps using GitHub mobile app and Vercel.', createdAt: 'Today' }
  ],
  installedPlugins: ['google-workspace', 'import-memory', 'morning', 'skill-creator'],
  supportMessages: [
    { id: 'sup-1', from: 'bot', text: 'Welcome to BANIk Support! Ask us anything or leave a message for our team.', time: 'Now' }
  ]
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

export const store = {
  session: null,
  demoMode: localStorage.getItem(STORAGE_KEYS.demoAuth) === '1',
  user: {
    id: '62337e8f-6741-4089-9f58-b5ed478c3471',
    fullName: 'NAHID',
    displayName: 'NAHID',
    email: 'user@banik.ai',
    workRole: '',
    avatarUrl: '',
    plan: 'Free'
  },
  settings: loadJSON(STORAGE_KEYS.settings, DEFAULT_SETTINGS),
  workspace: loadJSON(STORAGE_KEYS.data, DEFAULT_WORKSPACE),

  // Live UI State
  route: window.location.pathname || '/',
  activeChatId: null,
  isIncognito: false,
  incognitoMessages: [],
  composerMode: 'chat',
  selectedModel: 'Sonnet 5',
  selectedEffort: 'Medium',
  thinkingEnabled: true,
  webSearchEnabled: true,
  pendingFiles: [],
  isGenerating: false,
  showCustomizeBanner: true,

  listeners: new Set(),

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  },

  notify() {
    this.listeners.forEach((fn) => fn(this));
  },

  saveSettings() {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(this.settings));
    this.applyAppearance();
    this.notify();
  },

  saveWorkspace() {
    localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(this.workspace));
    this.notify();
  },

  setSession(session) {
    this.session = session;
    if (session?.user) {
      const meta = session.user.user_metadata || {};
      const email = session.user.email || 'user@banik.ai';
      const fallbackName = email.split('@')[0].toUpperCase();
      this.user = {
        id: session.user.id || this.user.id,
        fullName: meta.full_name || meta.name || fallbackName,
        displayName: meta.display_name || meta.full_name || meta.name || fallbackName,
        email,
        workRole: meta.work_role || '',
        avatarUrl: meta.avatar_url || '',
        plan: meta.plan || 'Free'
      };
    }
    this.notify();
  },

  enableDemoMode() {
    this.demoMode = true;
    localStorage.setItem(STORAGE_KEYS.demoAuth, '1');
    this.notify();
  },

  clearAuth() {
    this.session = null;
    this.demoMode = false;
    localStorage.removeItem(STORAGE_KEYS.demoAuth);
    this.notify();
  },

  isAuthenticated() {
    return Boolean(this.session || this.demoMode);
  },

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
    const h = new Date().getHours();
    const name = this.user.displayName || this.user.fullName || 'there';
    if (h < 12) return `Good morning, ${name}`;
    if (h < 18) return `Good afternoon, ${name}`;
    return `Good evening, ${name}`;
  },

  toast(message) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = message;
    root.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
};
