// BANIk AI — 1:1 /console Developer Platform Login & Menu (Dot-Grid + Drawer)
import { ICONS } from '../../assets/icons.js';
import { authService } from '../config/supabaseClient.js';
import { store } from '../state/store.js';
import { closeOverlaySmooth } from '../utils/motion.js';

const MENU_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="17" y2="12"/><line x1="4" y1="17" x2="13" y2="17"/></svg>';

export function renderConsoleView(container, navigate) {
  const openConsoleMenu = () => {
    const root = document.getElementById('drawer-root');
    if (!root) return;
    const close = () => closeOverlaySmooth('drawer-root', 300);
    root.innerHTML = `
      <div class="drawer-backdrop" id="cm-bg" style="background:var(--bg-canvas);">
        <aside class="sidebar-panel" style="width:100vw;max-width:100vw;background:var(--bg-canvas);">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;">
            <span class="font-serif" style="font-size:22px;font-weight:500;">BANIk Console</span>
            <button class="icon-btn" id="cm-close">${ICONS.close}</button>
          </div>
          <div style="padding:18px 22px;display:flex;flex-direction:column;gap:22px;font-size:16px;font-weight:500;">
            <button data-cm-go="/company" style="text-align:left;">Developer docs</button>
            <button data-cm-go="/company" style="text-align:left;">API reference</button>
            <button data-cm-go="/company" style="text-align:left;">Cookbooks</button>
            <button data-cm-go="/company" style="text-align:left;">Quickstart</button>
            <button class="btn-subtle" id="cm-sales" style="margin-top:8px;">Contact sales</button>
          </div>
        </aside>
      </div>`;
    document.getElementById('cm-close').onclick = close;
    document.getElementById('cm-sales').onclick = () => { close(); navigate('/contact-sales'); };
    root.querySelectorAll('[data-cm-go]').forEach((b) => { b.onclick = () => { close(); navigate(b.dataset.cmGo); }; });
  };

  container.innerHTML = `
    <div style="min-height:100dvh;display:flex;flex-direction:column;background-color:var(--bg-canvas);background-image:radial-gradient(var(--border-strong) 1px,transparent 1px);background-size:20px 20px;">
      <header class="legal-topbar" style="background:var(--bg-canvas);border-bottom:1px solid var(--border-subtle);">
        <button id="con-title" class="font-serif" style="font-size:22px;font-weight:500;">BANIk Console</button>
        <button class="icon-btn" id="con-menu">${MENU_SVG}</button>
      </header>
      <main style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px 18px 48px;">
        <h1 style="font-size:28px;font-weight:500;text-align:center;line-height:1.25;margin:0 0 12px;">Build on the<br/>BANIk Platform</h1>
        <p style="max-width:330px;text-align:center;font-size:14.5px;color:var(--text-secondary);margin:0 0 28px;line-height:1.5;">
          Create agents and applications with frontier BANIk models and managed agent infrastructure.
        </p>
        <div class="landing-card" style="width:100%;max-width:390px;padding:24px;border-radius:22px;box-shadow:0 12px 34px rgba(0,0,0,0.06);">
          <div class="auth-stack">
            <button class="btn-subtle" id="con-google">${ICONS.google()}<span>Continue with Google</span></button>
            <div class="auth-or">OR</div>
            <input type="email" id="con-email" class="auth-input" placeholder="Enter your email" />
            <button class="btn-primary" id="con-email-btn">Continue with email</button>
          </div>
          <p class="auth-legal" style="margin-top:14px;">
            By continuing, you agree to BANIk's <button class="link-blue" data-cl="/legal/consumer-terms">Commercial Terms</button> and <button class="link-blue" data-cl="/legal/privacy-policy">Usage Policy</button>, and acknowledge our <button class="link-blue" data-cl="/legal/privacy-policy">Privacy Policy</button>.
          </p>
        </div>
      </main>
    </div>`;

  document.getElementById('con-title').onclick = () => navigate('/company');
  document.getElementById('con-menu').onclick = openConsoleMenu;
  document.getElementById('con-google').onclick = async () => {
    try { await authService.signInWithGoogle(); } catch (err) { store.toast(err.message || 'Login failed'); }
  };
  document.getElementById('con-email-btn').onclick = async () => {
    const email = document.getElementById('con-email').value.trim();
    if (!email || !email.includes('@')) { store.toast('Please enter a valid email address.'); return; }
    try { await authService.signInWithEmail(email); store.toast(`Magic link sent to ${email}`); }
    catch (err) { store.toast(err.message || 'Could not send link'); }
  };
  container.querySelectorAll('[data-cl]').forEach((b) => { b.onclick = () => navigate(b.dataset.cl); });
}
