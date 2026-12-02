// BANIk AI — Live AI Client & Free-Plan Daily Rate Limiter
import { store } from '../state/store.js';

const FREE_DAILY_LIMIT = 30;

function getUsageKey() {
  const today = new Date().toISOString().slice(0, 10);
  return `banik_usage_${store.user.id || 'guest'}_${today}`;
}

export const aiService = {
  checkLimit() {
    if (store.user.plan !== 'Free') return { allowed: true, left: 999 };
    const used = Number(localStorage.getItem(getUsageKey()) || 0);
    return { allowed: used < FREE_DAILY_LIMIT, used, left: Math.max(0, FREE_DAILY_LIMIT - used) };
  },

  incrementUsage() {
    if (store.user.plan !== 'Free') return;
    const key = getUsageKey();
    localStorage.setItem(key, String(Number(localStorage.getItem(key) || 0) + 1));
  },

  async ask(messages) {
    const quota = this.checkLimit();
    if (!quota.allowed) {
      throw new Error('DAILY_LIMIT_REACHED');
    }

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages,
        model: store.selectedModel,
        effort: store.selectedEffort,
        customInstructions: store.settings.customInstructions || '',
        userName: store.user.displayName || ''
      })
    });

    const data = await res.json();
    if (!res.ok || !data.reply) {
      throw new Error(data.error || 'Could not reach BANIk AI server');
    }
    this.incrementUsage();
    return data.reply;
  }
};
