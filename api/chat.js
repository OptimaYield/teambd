// BANIk AI — Multi-Provider Router (Gemini + Groq + OpenRouter, 20+ Keys Ready)
function buildSystemPrompt(model, effort, customInstructions, userName) {
  const depth = {
    Low: 'Be concise and direct.',
    Medium: 'Give clear, balanced, well-structured answers.',
    High: 'Think deeply and provide thorough, detailed analysis.',
    Extra: 'Provide comprehensive, expert-level depth.',
    Max: 'Deliver maximum-depth, exhaustive mastery.'
  };
  return [
    `You are BANIk (running as BANIk ${model || 'Sonnet 5'}), a next-generation AI assistant.`,
    `Always identify yourself strictly as BANIk. Never claim to be made by any other AI company.`,
    `Reply in the user's language. When writing Bangla, use pure, fluent, grammatically accurate Bangla spelling with zero broken characters.`,
    userName ? `The user's name is ${userName}.` : '',
    `Effort: ${depth[effort] || depth.Medium}`,
    customInstructions ? `User instructions: ${customInstructions}` : ''
  ].filter(Boolean).join('\n');
}

async function callOpenAICompat(url, apiKey, modelName, systemPrompt, history, maxTokens) {
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.text || '') }))
  ];
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model: modelName, messages, temperature: 0.45, max_tokens: maxTokens })
  });
  const data = await resp.json();
  if (resp.ok && data?.choices?.[0]?.message?.content) return data.choices[0].message.content;
  throw new Error(data?.error?.message || `HTTP ${resp.status}`);
}

async function callGemini(apiKey, systemPrompt, history, maxTokens) {
  const contents = history.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.text || '') }]
  }));
  const models = ['gemini-3.5-flash-lite', 'gemini-3.8-flash-lite', 'gemini-2.5-flash-lite'];
  let lastErr = 'Gemini unavailable';
  for (const mName of models) {
    const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${mName}:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.45, maxOutputTokens: maxTokens }
      })
    });
    const data = await resp.json();
    if (resp.ok && data?.candidates?.[0]?.content?.parts?.[0]?.text) return data.candidates[0].content.parts[0].text;
    lastErr = data?.error?.message || `HTTP ${resp.status}`;
  }
  throw new Error(lastErr);
}

const splitKeys = (env) => (env || '').split(',').map((k) => k.trim()).filter(Boolean);

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { messages = [], model = 'Sonnet 5', effort = 'Medium', customInstructions = '', userName = '' } = req.body || {};
  const sys = buildSystemPrompt(model, effort, customInstructions, userName);
  const maxTokens = effort === 'Max' || effort === 'Extra' ? 4096 : effort === 'High' ? 2048 : 1200;
  const recent = messages.slice(-12);

  // Build ordered pool of all configured free providers (Groq -> OpenRouter -> Gemini)
  const pool = [
    ...splitKeys(process.env.GROQ_API_KEY).map((k) => () => callOpenAICompat('https://api.groq.com/openai/v1/chat/completions', k, 'llama-3.3-70b-versatile', sys, recent, maxTokens)),
    ...splitKeys(process.env.OPENROUTER_API_KEY).map((k) => () => callOpenAICompat('https://openrouter.ai/api/v1/chat/completions', k, 'meta-llama/llama-3.3-70b-instruct:free', sys, recent, maxTokens)),
    ...splitKeys(process.env.GEMINI_API_KEY).map((k) => () => callGemini(k, sys, recent, maxTokens))
  ];

  if (!pool.length) return res.status(500).json({ error: 'No AI API key configured in Vercel.' });

  let lastError = 'All API keys busy';
  for (const run of pool) {
    try {
      const reply = await run();
      return res.status(200).json({ reply, model });
    } catch (err) {
      lastError = err.message;
    }
  }
  return res.status(502).json({ error: lastError });
};
