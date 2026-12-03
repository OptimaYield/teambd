// BANIk AI — 1:1 /support Help Article Reader (Copy for LLM + Related Articles + Feedback)
import { ICONS } from '../../assets/icons.js';
import { store } from '../state/store.js';

const ARTICLES = [
  {
    id: 'usage-limits',
    cat: 'Usage and limits',
    title: 'Usage limit best practices',
    date: 'October 30, 2026',
    intro: 'The number of messages you can send varies based on your BANIk plan, message length, file attachments, conversation length, and selected model or effort level.',
    sections: [
      { h: '1. Start by planning your conversations', p: 'Consider what specific information or assistance you need, and combine related questions into a clear single message.' },
      { h: '2. Be specific and concise', p: 'Provide clear instructions, avoid vague queries, and include only the context needed for BANIk to deliver an accurate answer.' },
      { h: '3. Use Projects and caching', p: 'Upload recurring reference documents into a BANIk Project so cached context counts less against your limits.' },
      { h: '4. Best practices for coding & writing', p: 'Include relevant code snippets in one prompt, or share your audience and tone upfront for cleaner first drafts.' }
    ]
  },
  {
    id: 'banik-code',
    cat: 'BANIk Code',
    title: 'Use BANIk Code with your Pro, Max, or Ultra plan',
    date: 'October 31, 2026',
    intro: 'BANIk Code gives you direct access to BANIk models inside your terminal or IDE, letting you delegate complex coding tasks while keeping full control.',
    sections: [
      { h: 'What is BANIk Code?', p: 'BANIk Code understands your repository structure, writes modular updates, debugs errors, and works seamlessly with one unified subscription.' },
      { h: 'Why use BANIk and BANIk Code together?', p: 'Use BANIk Web & Mobile for research and planning, and BANIk Code for deep multi-file engineering.' }
    ]
  },
  {
    id: 'how-limits-work',
    cat: 'Usage and limits',
    title: 'How do usage and length limits work?',
    date: 'October 28, 2026',
    intro: 'Free accounts include a generous daily quota (30 messages/day), while Pro, Max, and Ultra plans provide higher 5-hour and weekly allocations.',
    sections: [
      { h: 'Tracking your usage', p: 'Check your current plan and upgrade anytime from Settings -> Billing or the Upgrade button.' }
    ]
  }
];

export function renderSupportArticleView(container, navigate, callbacks) {
  let activeId = 'usage-limits';

  const draw = () => {
    const art = ARTICLES.find((a) => a.id === activeId) || ARTICLES[0];
    const related = ARTICLES.filter((a) => a.id !== art.id);

    container.innerHTML = `
      <div class="hub-page" style="padding-bottom:0;">
        <header class="legal-topbar" style="position:sticky;top:0;z-index:45;">
          <button id="sa-brand" class="brand-lockup">${ICONS.starburst(22)}<span>BANIk Support</span></button>
          <div style="display:flex;align-items:center;gap:4px;">
            <button class="icon-btn" id="sa-search">${ICONS.search}</button>
            <button class="icon-btn" id="sa-back">${ICONS.arrowLeft}</button>
          </div>
        </header>

        <main class="landing-container" style="padding-top:20px;">
          <div style="font-size:13px;color:var(--text-muted);margin-bottom:14px;">All Collections &rsaquo; BANIk &rsaquo; ${art.cat}</div>
          <h1 class="font-serif" style="font-size:32px;font-weight:500;line-height:1.18;margin:0 0 14px;">${art.title}</h1>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:22px;">
            <span style="font-size:13px;color:var(--text-muted);">${art.date}</span>
            <button class="btn-outline" id="sa-copy-llm" style="padding:6px 12px;font-size:13px;">${ICONS.copy}<span>Copy for LLM</span></button>
          </div>

          <p style="font-size:15.5px;line-height:1.65;color:var(--text-primary);margin:0 0 24px;">${art.intro}</p>
          ${art.sections.map((s) => `
            <section style="margin-bottom:24px;">
              <h2 style="font-size:18px;font-weight:600;margin:0 0 8px;">${s.h}</h2>
              <p style="font-size:15px;line-height:1.62;color:var(--text-secondary);margin:0;">${s.p}</p>
            </section>`).join('')}

          <div style="border-top:1px solid var(--border-subtle);padding:20px 0;margin-top:24px;">
            <div style="font-size:14px;color:var(--text-secondary);margin-bottom:10px;">Did this answer your question?</div>
            <div style="display:flex;gap:8px;">
              <button class="btn-outline" data-sa-fb="1">Helpful</button>
              <button class="btn-outline" data-sa-fb="0">Needs work</button>
            </div>
          </div>

          <div style="border-top:1px solid var(--border-subtle);padding:22px 0 36px;">
            <h3 style="font-size:18px;font-weight:600;margin:0 0 12px;">Related Articles</h3>
            ${related.map((r) => `
              <button class="sheet-row" data-sa-open="${r.id}" style="padding:12px 4px;border-bottom:1px solid var(--border-subtle);border-radius:0;">
                <span style="text-align:left;font-size:14.5px;">${r.title}</span>${ICONS.doc}
              </button>`).join('')}
          </div>
        </main>

        <footer class="legal-dark-footer">
          <div style="max-width:480px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;">
            <span>${ICONS.monogram('#FFFFFF', 24)}</span>
            <button id="sa-chat-fab" style="width:44px;height:44px;border-radius:50%;background:var(--accent-sky);color:#FFF;display:inline-flex;align-items:center;justify-content:center;">${ICONS.chatBubble}</button>
          </div>
        </footer>
      </div>`;

    document.getElementById('sa-brand').onclick = () => navigate('/company');
    document.getElementById('sa-search').onclick = () => navigate('/search');
    document.getElementById('sa-back').onclick = () => navigate(store.isAuthenticated() ? '/new' : '/login');
    document.getElementById('sa-chat-fab').onclick = () => callbacks?.openSupport?.();
    document.getElementById('sa-copy-llm').onclick = () => {
      const md = `# ${art.title}\n\n${art.intro}\n\n` + art.sections.map((s) => `## ${s.h}\n${s.p}`).join('\n\n');
      navigator.clipboard?.writeText(md);
      store.toast('Copied article for LLM');
    };
    container.querySelectorAll('[data-sa-fb]').forEach((b) => { b.onclick = () => store.toast('Thanks for your feedback'); });
    container.querySelectorAll('[data-sa-open]').forEach((b) => { b.onclick = () => { activeId = b.dataset.saOpen; draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); }; });
  };
  draw();
}
