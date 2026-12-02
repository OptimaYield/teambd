// BANIk AI — Master Application Router & Bootstrapper
import { authService } from './config/supabaseClient.js';
import { store } from './state/store.js';
import { renderLandingView } from './components/landingView.js';
import { renderChatWorkspace } from './components/chatWorkspace.js';
import { openSettingsModal } from './components/settingsModal.js';
import { openLanguageModal } from './components/languageModal.js';
import { openSupportWidget } from './components/supportWidget.js';
import { renderProjectsHub } from './components/projectsHub.js';
import { renderArtifactsHub } from './components/artifactsHub.js';
import { renderPluginsHub } from './components/pluginsHub.js';
import { renderUpgradeView } from './components/upgradeView.js';
import { renderLegalReader } from './components/legalReader.js';

const appRoot = document.getElementById('app-root');

function clearOverlays() {
  ['drawer-root', 'sheet-root', 'modal-root', 'support-root'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '';
  });
}

const callbacks = {
  openSettings: (tab = 'account') => openSettingsModal(tab, navigate),
  openLanguage: () => openLanguageModal(),
  openSupport: () => openSupportWidget()
};

function navigate(path) {
  clearOverlays();
  if (window.location.pathname + window.location.search !== path) {
    window.history.pushState({}, '', path);
  }
  renderRoute();
  window.scrollTo(0, 0);
}

function renderRoute() {
  const path = window.location.pathname || '/';
  const search = window.location.search || '';
  const hash = window.location.hash || '';
  store.route = path;

  // Legal Center is accessible both logged-in and logged-out
  if (path.startsWith('/legal')) {
    renderLegalReader(appRoot, navigate);
    return;
  }

  // Unauthenticated users go to Landing/Login
  if (path === '/login' || (!store.isAuthenticated() && path === '/')) {
    renderLandingView(appRoot, navigate);
    return;
  }

  // If user visits an app route while logged out, allow Demo entry or redirect
  if (!store.isAuthenticated()) {
    renderLandingView(appRoot, navigate);
    return;
  }

  // Authenticated Workspace Routes
  if (path === '/projects') {
    renderProjectsHub(appRoot, navigate, callbacks);
  } else if (path === '/artifacts') {
    renderArtifactsHub(appRoot, navigate, callbacks);
  } else if (path === '/plugins') {
    renderPluginsHub(appRoot, navigate, callbacks);
  } else if (path === '/upgrade') {
    renderUpgradeView(appRoot, navigate, callbacks);
  } else if (path.startsWith('/chat/')) {
    store.activeChatId = path.replace('/chat/', '').trim();
    store.isIncognito = false;
    renderChatWorkspace(appRoot, navigate, callbacks);
  } else {
    store.activeChatId = null;
    store.isIncognito = search.includes('incognito');
    renderChatWorkspace(appRoot, navigate, callbacks);
  }

  // Deep-link #settings/<tab> support
  if (hash.startsWith('#settings/')) {
    const tab = hash.replace('#settings/', '').split('/')[0] || 'account';
    openSettingsModal(tab, navigate);
  }
}

async function initApp() {
  store.applyAppearance();

  // Check active Supabase session on load
  const session = await authService.getSession();
  if (session) {
    store.setSession(session);
    if (window.location.pathname === '/' || window.location.pathname === '/login') {
      window.history.replaceState({}, '', '/new');
    }
  }

  // Listen for live Google OAuth / Magic Link / Logout changes
  authService.onAuthStateChange((event, liveSession) => {
    if (liveSession) {
      store.setSession(liveSession);
      if (event === 'SIGNED_IN') navigate('/new');
    } else if (event === 'SIGNED_OUT') {
      store.clearAuth();
      navigate('/login');
    }
  });

  window.addEventListener('popstate', renderRoute);
  window.addEventListener('hashchange', renderRoute);
  renderRoute();
}

initApp();
