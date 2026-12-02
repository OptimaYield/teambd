// BANIk AI — Pro Multi-API Router (Real Model & Effort Behavior + Sottojit Banik)
function buildSystemPrompt(model, effort, customInstructions) {
  const modelStyle = {
    'Haiku 5.5': 'Style: Ultra-fast, crisp, concise. Answer in 2-4 clear sentences unless asked for more.',
    'Sonnet 5': 'Style: Balanced, warm, articulate, and thoughtful—clear prose with natural structure.',
    'Sonnet 5.5': 'Style: High-precision analytical & engineering clarity. Use clean structure, concrete specifics, and sharp reasoning.',
    'Sonnet 4.6': 'Style: Reliable, well-organized, practical assistance.'
  };
  const effortGuide = {
    Low: 'Depth: Brief direct answer (under 80 words). No unnecessary preamble.',
    Medium: 'Depth: Clear, balanced explanation covering key points cleanly.',
    High: 'Depth: Thorough, deep analysis with structured sections and practical examples.',
    Extra: 'Depth: Comprehensive expert breakdown covering nuances, trade-offs, and actionable steps.',
    Max: 'Depth: Maximum-depth exhaustive mastery—analyze from first principles, include edge cases, step-by-step details, and examples.'
  };
  return [
    `You are BANIk, an AI assistant developed by BANIk.ai (founded by CEO Sottojit Banik).`,
    `STRICT LANGUAGE RULE: Always reply in the EXACT language of the user's latest message. If the user writes in English, reply ONLY in English. If the user writes in Bangla, reply in fluent, natural Bangla (write the founder's name as "সত্যজিৎ বণিক (Sottojit Banik)" and your name as "BANIk").`,
    `IDENTITY & TONE: Speak with calm, polished, professional warmth—like a thoughtful peer. Never sound robotic, never use cheesy greetings, and never awkwardly repeat the user's full name. Only mention Sottojit Banik or BANIk.ai when asked who you are or who created you.`,
    modelStyle[model] || modelStyle['Sonnet 5'],
    effortGuide[effort] || effortGuide.Medium,
    customInstructions ? `User instructions: ${customInstructions}` : ''
  ].filter(Boolean).join('\n');
}

function getGenParams(model, effort) {
  const tokenMap = { Low: 260, Medium: 900, High: 2000, Extra: 3000, Max: 4096 };
  const tempMap = { 'Haiku 5.5': 0.3, 'Sonnet 5': 0.5, 'Sonnet 5.5': 0.4 };
  return {
    maxTokens: model === 'Haiku 5.5' && effort === 'Low' ? 180 : (tokenMap[effort] || 900),
    temperature: tempMap[model] ?? 0.45
  };
}

async function callOpenAICompat(url, apiKey, modelName, sys, history, params) {
  const messages = [
    { role: 'system', content: sys },
    ...history.map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.text || '') }))
  ];
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model: modelName, messages, temperature: params.temperature, max_tokens: params.maxTokens })
  });
  const data = await resp.json();
  if (resp.ok && data?.choices?.[0]?.message?.content) return data.choices[0].message.content;
  throw new Error(data?.error?.message || `HTTP ${resp.status}`);
}

async function callGemini(apiKey, sys, history, params) {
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
        system_instruction: { parts: [{ text: sys }] },
        contents,
        generationConfig: { temperature: params.temperature, maxOutputTokens: params.maxTokens }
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

  const { messages = [], model = 'Sonnet 5', effort = 'Medium', customInstructions = '' } = req.body || {};
  const sys = buildSystemPrompt(model, effort, customInstructions);
  const params = getGenParams(model, effort);
  const recent = messages.slice(-14);

  const pool = [
    ...splitKeys(process.env.GROQ_API_KEY).map((k) => () => callOpenAICompat('https://api.groq.com/openai/v1/chat/completions', k, 'llama-3.3-70b-versatile', sys, recent, params)),
    ...splitKeys(process.env.OPENROUTER_API_KEY).map((k) => () => callOpenAICompat('https://openrouter.ai/api/v1/chat/completions', k, 'meta-llama/llama-3.3-70b-instruct:free', sys, recent, params)),
    ...splitKeys(process.env.GEMINI_API_KEY).map((k) => () => callGemini(k, sys, recent, params))
  ];

  if (!pool.length) return res.status(500).json({ error: 'No AI API key configured in Vercel.' });

  let lastError = 'All API keys busy';
  for (const run of pool) {
    try {
      const reply = await run();
      return res.status(200).json({ reply, model, effort });
    } catch (err) {
      lastError = err.message;
    }
  }
  return res.status(502).json({ error: lastError });
};
