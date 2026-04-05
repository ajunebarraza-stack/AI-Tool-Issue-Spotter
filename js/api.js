/* api.js — Anthropic API call wrappers */

const MODEL = 'claude-sonnet-4-20250514';
const API_URL = 'https://api.anthropic.com/v1/messages';

async function callClaude({ apiKey, system, userMessage, maxTokens = 4000 }) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: userMessage }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const msg = err?.error?.message || `API error: ${response.status}`;
    throw new Error(msg);
  }

  const data = await response.json();
  return data.content.map((b) => b.text || '').join('');
}

async function runLegalAnalysis(apiKey, toolName) {
  const rawText = await callClaude({
    apiKey,
    system: ANALYSIS_SYSTEM_PROMPT,
    userMessage: buildAnalysisUserPrompt(toolName),
    maxTokens: 4000,
  });

  // Strip any accidental markdown fences
  const clean = rawText.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}

async function runEmailGeneration(apiKey, params) {
  const emailText = await callClaude({
    apiKey,
    system: EMAIL_SYSTEM_PROMPT,
    userMessage: buildEmailUserPrompt(params),
    maxTokens: 2000,
  });

  return emailText;
}
