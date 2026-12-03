// BANIk AI — Corporate Research & Announcements Page (/company, 1:1 with Video)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';
import { DARK_FOOTER_GROUPS } from '../data/legalDocs.js';
import { renderCorporateHeaderHtml, bindCorporateHeader } from './corporateNav.js';
import { closeOverlaySmooth } from '../utils/motion.js';

const ANNOUNCEMENTS = [
  { date: 'Nov 9, 2026', title: 'Introducing Fable 5.2 and Mythos 5.2', desc: 'Our most capable models for daunting technical work, setting a new bar in coding, finance, and the sciences.', details: 'Fable →  Mythos →', bg: 'linear-gradient(180deg,#4D7FA8 0%,#E89B5A 52%,#171311 100%)' },
  { date: 'Sep 22, 2026', title: 'Introducing BANIk Opus 5.5', desc: 'BANIk Opus 5.5 leads in agentic coding and knowledge work, and costs 40% less to run than Opus 5 on typical workloads.', details: 'Opus →', bg: 'linear-gradient(180deg,#2C5578 0%,#D97757 55%,#141413 100%)' },
  { date: 'Sep 28, 2026', title: 'Introducing BANIk Sonnet 5.5', desc: 'BANIk Sonnet 5.5 is a clear upgrade over Sonnet 5, runs 30%+ faster, and costs up to 30% less for most work.', details: 'Sonnet →', bg: 'linear-gradient(180deg,#5E6B8C 0%,#C88E6E 55%,#1B1A19 100%)' }
];

const SAFETY_SLIDES = [
  { title: 'The BANIk Institute', desc: 'Our effort to confront the most significant challenges that powerful AI will pose to our societies.', bg: 'linear-gradient(135deg,#EAE4D8,#D6CFC0)' },
  { title: "BANIk's Constitution", desc: 'A detailed description of our vision for BANIk values, ethics, and safe behavior.', bg: 'linear-gradient(135deg,#F3EED9,#DDD5BC)' },
  { title: 'Responsible Scaling Policy', desc: 'Our voluntary framework for managing catastrophic risks from frontier AI systems.', bg: 'linear-gradient(135deg,#B8D4BE,#7AA384)' },
  { title: 'Core views on AI safety', desc: 'Why we believe AI safety research is critical, and how we approach it at BANIk.', bg: 'linear-gradient(135deg,#8DA9C4,#5C738A)' }
];

function startHeroReel(canvas, getPlaying) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let elapsed = 0;
  let lastTs = performance.now();
  const LOOP_MS = 9000;

  const drawFrame = (now) => {
    if (!canvas.isConnected) return;
    const dt = now - lastTs;
    lastTs = now;
    if (getPlaying()) elapsed = (elapsed + dt) % LOOP_MS;
    const p = elapsed / LOOP_MS;
    const w = canvas.width = canvas.clientWidth || 360;
    const h = canvas.height = canvas.clientHeight || 440;

    let g;
    if (p < 0.34) {
      const k = p / 0.34;
      g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#D7C4B0');
      g.addColorStop(0.55 + Math.sin(k * Math.PI) * 0.05, '#CBB39B');
      g.addColorStop(0.62, '#3A6B8C');
      g.addColorStop(1, '#1A4361');
    } else if (p < 0.67) {
      const k = (p - 0.34) / 0.33;
      g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#09090B');
      g.addColorStop(0.45, '#3A192E');
      g.addColorStop(0.72 + Math.sin(k * Math.PI) * 0.04, '#36B368');
      g.addColorStop(1, '#0F1A14');
    } else {
      const k = (p - 0.67) / 0.33;
      g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#2B5B84');
      g.addColorStop(0.52, '#E5955C');
      g.addColorStop(0.75 + k * 0.05, '#2A1D17');
      g.addColorStop(1, '#0E0D0C');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    for (let i = 0; i < 18; i++) {
      const x = ((i * 73 + elapsed * 0.018) % (w + 40)) - 20;
      const y = (i * 41) % (h * 0.55);
      ctx.beginPath();
      ctx.arc(x, y, (i % 3) + 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(drawFrame);
  };
  requestAnimationFrame(drawFrame);
}
export function renderCompanyHome(container, navigate) {
  let playing = true;
  let slideIdx = 0;
  const goAi = () => navigate(store.isAuthenticated() ? '/new' : '/login');

  const openAnnouncementModal = (item) => {
    const modalRoot = document.getElementById('modal-root');
    const close = () => closeOverlaySmooth('modal-root', 280);
    modalRoot.innerHTML = `
      <div class="overlay-backdrop" id="ann-bg">
        <div class="modal-card" style="max-width:440px;">
          <div style="height:210px;background:${item.bg};color:#FFF;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;padding:20px;text-align:center;">
            <button class="icon-btn" id="ann-close" style="position:absolute;top:12px;right:12px;background:rgba(0,0,0,0.45);color:#FFF;">${ICONS.close}</button>
            <div class="font-serif" style="font-size:28px;font-weight:500;">Introducing</div>
            <div style="font-size:15px;opacity:0.9;margin-top:4px;">${item.title.replace('Introducing ', '')}</div>
          </div>
          <div style="padding:20px;">
            <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:8px;">Announcement &middot; ${item.date}</div>
            <p style="margin:0 0 18px;font-size:14.5px;color:var(--text-secondary);line-height:1.6;">${item.desc}</p>
            <button class="btn-primary" id="ann-try">Try in BANIk AI</button>
          </div>
        </div>
      </div>`;
    document.getElementById('ann-close').onclick = close;
    document.getElementById('ann-bg').onclick = (e) => { if (e.target.id === 'ann-bg') close(); };
    document.getElementById('ann-try').onclick = () => { close(); goAi(); };
  };

  container.innerHTML = `
    <div class="hub-page" style="padding-bottom:0;">
      ${renderCorporateHeaderHtml()}
      <main class="landing-container" style="padding-top:26px;">
        <h1 class="font-serif" style="font-size:clamp(28px,7vw,38px);font-weight:400;line-height:1.18;margin:0 0 24px;letter-spacing:-0.02em;">
          AI research and products that put safety at the frontier. BANIk is dedicated to building reliable, beneficial AI systems.
        </h1>

        <div style="position:relative;height:420px;border-radius:18px;overflow:hidden;margin-bottom:26px;color:#FFF;">
          <canvas id="comp-reel" style="width:100%;height:100%;display:block;"></canvas>
          <div style="position:absolute;inset:0;background:rgba(0,0,0,0.22);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;">
            <h2 class="font-serif" style="font-size:32px;font-weight:500;line-height:1.15;margin:0 0 12px;">BANIk Fable 5.2<br/>and Mythos 5.2</h2>
            <p style="font-size:14.5px;max-width:300px;margin:0 0 20px;color:rgba(255,255,255,0.92);">Our most capable models for daunting technical work, setting a new bar in coding, finance, and the sciences.</p>
            <div style="display:flex;gap:10px;">
              <button id="comp-hero-read" style="padding:10px 18px;border-radius:10px;background:#FFF;color:#141413;font-size:14px;font-weight:500;">Read more</button>
              <button id="comp-hero-try" style="padding:10px 18px;border-radius:10px;background:rgba(20,20,19,0.75);color:#FFF;font-size:14px;font-weight:500;">Try BANIk</button>
            </div>
          </div>
          <button id="comp-reel-toggle" style="position:absolute;right:12px;bottom:12px;width:32px;height:32px;border-radius:8px;background:rgba(0,0,0,0.62);color:#FFF;font-size:12px;font-weight:700;">||</button>
        </div>

        ${ANNOUNCEMENTS.map((a, i) => `
          <div class="landing-card" style="padding:20px;">
            <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;">Announcements &middot; ${a.date}</div>
            <h3 class="font-serif" style="font-size:22px;font-weight:500;margin:0 0 8px;">${a.title}</h3>
            <p style="font-size:14px;color:var(--text-secondary);margin:0 0 16px;line-height:1.55;">${a.desc}</p>
            <div style="display:flex;justify-content:space-between;padding:10px 0;border-top:1px solid var(--border-subtle);font-size:13.5px;">
              <span style="color:var(--text-muted);">Model Details</span><span>${a.details}</span>
            </div>
            <div style="display:flex;justify-content:space-between;padding:10px 0;border-top:1px solid var(--border-subtle);font-size:13.5px;margin-bottom:14px;">
              <span style="color:var(--text-muted);">System Card</span><span style="display:inline-flex;align-items:center;gap:4px;">View ${ICONS.download}</span>
            </div>
            <button class="btn-subtle" data-read-ann="${i}">Read announcement &rarr;</button>
          </div>`).join('')}

        <section style="margin:34px 0 42px;">
          <div id="comp-safety-stage"></div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px;">
            <button class="icon-btn" id="cs-prev" style="border:1px solid var(--border-subtle);">${ICONS.arrowLeft}</button>
            <span id="cs-count" style="font-size:13px;color:var(--text-muted);font-family:var(--font-mono);">01 / 04</span>
            <button class="icon-btn" id="cs-next" style="border:1px solid var(--border-subtle);">${ICONS.arrowRight}</button>
          </div>
        </section>
      </main>

      <footer class="legal-dark-footer">
        <div style="max-width:480px;margin:0 auto;">
          <div style="margin-bottom:22px;">${ICONS.monogram('#FFFFFF', 28)}</div>
          ${DARK_FOOTER_GROUPS.map((g, i) => `
            <div>
              <button class="dark-acc-row" data-cacc="${i}"><span>${g.title}</span>${ICONS.chevDown}</button>
              <div id="cacc-b-${i}" style="display:none;padding:8px 0 12px;font-size:13.5px;color:#D4D2CB;">
                ${g.items.map((it) => `<div style="padding:5px 0;">${it}</div>`).join('')}
              </div>
            </div>`).join('')}
          <div style="margin-top:28px;">
            <div style="font-weight:600;color:#FFF;margin-bottom:6px;">Our mission</div>
            <p style="margin:0 0 20px;font-size:13.5px;color:#A8A69E;line-height:1.55;">BANIk is dedicated to building reliable, safe, and helpful AI for the long-term benefit of humanity.</p>
            <div style="font-size:12px;color:#7A7873;">&copy; 2026 BANIK AI</div>
          </div>
        </div>
      </footer>
    </div>`;

  bindCorporateHeader(container, navigate);
  startHeroReel(document.getElementById('comp-reel'), () => playing);

  const renderSafety = () => {
    const s = SAFETY_SLIDES[slideIdx];
    document.getElementById('comp-safety-stage').innerHTML = `
      <div style="height:210px;border-radius:16px;background:${s.bg};margin-bottom:14px;"></div>
      <h3 class="font-serif" style="font-size:23px;font-weight:500;margin:0 0 6px;">${s.title}</h3>
      <p style="font-size:14px;color:var(--text-secondary);margin:0;">${s.desc}</p>`;
    document.getElementById('cs-count').textContent = `0${slideIdx + 1} / 0${SAFETY_SLIDES.length}`;
  };
  renderSafety();

  document.getElementById('comp-reel-toggle').onclick = (e) => { playing = !playing; e.currentTarget.textContent = playing ? '||' : '▶'; };
  document.getElementById('comp-hero-try').onclick = goAi;
  document.getElementById('comp-hero-read').onclick = () => openAnnouncementModal(ANNOUNCEMENTS[0]);
  document.getElementById('cs-prev').onclick = () => { slideIdx = (slideIdx - 1 + SAFETY_SLIDES.length) % SAFETY_SLIDES.length; renderSafety(); };
  document.getElementById('cs-next').onclick = () => { slideIdx = (slideIdx + 1) % SAFETY_SLIDES.length; renderSafety(); };
  container.querySelectorAll('[data-read-ann]').forEach((b) => { b.onclick = () => openAnnouncementModal(ANNOUNCEMENTS[Number(b.dataset.readAnn)]); });
  container.querySelectorAll('[data-cacc]').forEach((b) => {
    b.onclick = () => { const p = document.getElementById(`cacc-b-${b.dataset.cacc}`); if (p) p.style.display = p.style.display === 'none' ? 'block' : 'none'; };
  });
}
