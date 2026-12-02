// BANIk AI — Self-Healing Multi-API Serverless Router (Auto-Discovers Active Model)
function buildSystemPrompt(model, effort, customInstructions, userName) {
  const depthMap = {
    Low: 'Be concise and direct.',
    Medium: 'Give clear, balanced, well-structured answers.',
    High: 'Think deeply and provide thorough, detailed analysis.',
    Extra: 'Provide comprehensive, expert-level depth and edge cases.',
    Max: 'Deliver maximum-depth, exhaustive, step-by-step mastery.'
  };
  return [
    `You are BANIk (running as BANIk ${model || 'Sonnet 5'}), a next-generation AI assistant built to be helpful, accurate, safe, and clear.`,
    `Always identify yourself strictly as BANIk. Never claim to be made by any other AI company.`,
    `Reply in the same language the user writes in (e.g., Bangla if they write in Bangla, English if English).`,
    userName ? `The user's preferred name is ${userName}.` : '',
    `Reasoning effort: ${depthMap[effort] || depthMap.Medium}`,
    customInstructions ? `User custom instructions: ${customInstructions}` : ''
  ].filter(Boolean).join('\n');
}

async function discoverModels(apiKey) {
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const d = await r.json();
    return (d.models || [])
      .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map((m) => m.name.replace(/^models\//, ''))
      .filter((n) => n.includes('gemini') && n.includes('flash'))
      .reverse();
  } catch {
    return [];
  }
}

async function callGemini(apiKey, systemPrompt, history, maxTokens) {
  const contents = history.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.text || '') }]
  }));

  const preferred = ['gemini-3.5-flash-lite', 'gemini-3.8-flash-lite', 'gemini-2.5-flash-lite'];
  const discovered = await discoverModels(apiKey);
  const candidates = [...new Set([...preferred, ...discovered])];

  let lastErr = 'No active Gemini model found';
  for (const mName of candidates) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${mName}:generateContent?key=${apiKey}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: maxTokens }
      })
    });
    const data = await resp.json();
    if (resp.ok && data?.candidates?.[0]?.content?.parts?.[0]?.text) {
      return data.candidates[0].content.parts[0].text;
    }
    lastErr = data?.error?.message || `HTTP ${resp.status}`;
  }
  throw new Error(lastErr);
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const rawKeys = (process.env.GEMINI_API_KEY || '').split(',').map((k) => k.trim()).filter(Boolean);
  if (!rawKeys.length) {
    return res.status(500).json({ error: 'GEMINI_API_KEY missing in Vercel Environment Variables.' });
  }

  const { messages = [], model = 'Sonnet 5', effort = 'Medium', customInstructions = '', userName = '' } = req.body || {};
  const systemPrompt = buildSystemPrompt(model, effort, customInstructions, userName);
  const maxTokens = effort === 'Max' || effort === 'Extra' ? 4096 : effort === 'High' ? 2048 : 1200;

  const startIdx = Math.floor(Math.random() * rawKeys.length);
  let lastError = 'All API keys busy';

  for (let i = 0; i < rawKeys.length; i++) {
    const key = rawKeys[(startIdx + i) % rawKeys.length];
    try {
      const reply = await callGemini(key, systemPrompt, messages.slice(-12), maxTokens);
      return res.status(200).json({ reply, model });
    } catch (err) {
      lastError = err.message;
    }
  }
  return res.status(502).json({ error: lastError });
};
