// BANIk AI — Complete Master Router (All Claude 1:1 Public & Workspace Routes)
import { authService } from './config/supabaseClient.js';
import { store } from './state/store.js';
import { closeOverlaySmooth, transitionRoute } from './utils/motion.js';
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
import { renderCompanyHome } from './components/companyHome.js';
import { renderContactSalesView } from './components/contactSalesView.js';
import { renderSearchView } from './components/searchView.js';
import { renderConsoleView } from './components/consoleView.js';
import { renderDownloadsView } from './components/downloadsView.js';
import { renderSupportArticleView } from './components/supportArticleView.js';

const appRoot = document.getElementById('app-root');

function clearOverlays() {
  ['drawer-root', 'sheet-root', 'modal-root', 'support-root'].forEach((id) => {
    closeOverlaySmooth(id, 180);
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
  renderRoute(true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function mountCurrentView() {
  const path = window.location.pathname || '/';
  const search = window.location.search || '';
  const hash = window.location.hash || '';
  store.route = path;

  if (path.startsWith('/legal')) { renderLegalReader(appRoot, navigate); return; }
  if (path.startsWith('/company')) { renderCompanyHome(appRoot, navigate); return; }
  if (path.startsWith('/contact-sales')) { renderContactSalesView(appRoot, navigate, callbacks); return; }
  if (path.startsWith('/search')) { renderSearchView(appRoot, navigate); return; }
  if (path.startsWith('/console')) { renderConsoleView(appRoot, navigate); return; }
  if (path.startsWith('/downloads')) { renderDownloadsView(appRoot, navigate); return; }
  if (path.startsWith('/support')) { renderSupportArticleView(appRoot, navigate, callbacks); return; }
  if (path === '/login' || !store.isAuthenticated()) { renderLandingView(appRoot, navigate); return; }

  if (path === '/projects') renderProjectsHub(appRoot, navigate, callbacks);
  else if (path === '/artifacts') renderArtifactsHub(appRoot, navigate, callbacks);
  else if (path === '/plugins') renderPluginsHub(appRoot, navigate, callbacks);
  else if (path === '/upgrade') renderUpgradeView(appRoot, navigate, callbacks);
  else if (path.startsWith('/chat/')) {
    store.activeChatId = path.replace('/chat/', '').trim();
    store.isIncognito = false;
    renderChatWorkspace(appRoot, navigate, callbacks);
  } else {
    store.activeChatId = null;
    store.isIncognito = search.includes('incognito');
    renderChatWorkspace(appRoot, navigate, callbacks);
  }

  if (hash.startsWith('#settings/')) {
    const tab = hash.replace('#settings/', '').split('/')[0] || 'account';
    openSettingsModal(tab, navigate);
  }
}

function renderRoute(animate = false) {
  transitionRoute(appRoot, mountCurrentView, animate);
}

async function initApp() {
  store.applyAppearance();
  const session = await authService.getSession();
  if (session) {
    store.setSession(session);
    if (window.location.pathname === '/' || window.location.pathname === '/login') {
      window.history.replaceState({}, '', '/new');
    }
  }

  authService.onAuthStateChange((event, liveSession) => {
    if (liveSession) {
      const wasLoggedOut = !store.isAuthenticated();
      store.setSession(liveSession);
      const onPublic = window.location.pathname === '/' || window.location.pathname === '/login';
      if (event === 'SIGNED_IN' && (wasLoggedOut || onPublic)) navigate('/new');
    } else if (event === 'SIGNED_OUT') {
      store.clearAuth();
      navigate('/login');
    }
  });

  window.addEventListener('popstate', () => renderRoute(true));
  window.addEventListener('hashchange', () => renderRoute(false));
  renderRoute(false);
}

initApp();
