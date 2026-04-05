/* app.js — main application logic, state, and event wiring */

/* ── State ── */
let API_KEY = '';
let analysisData = null;
let loadingInterval = null;

/* ── Screen helpers ── */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

/* ── Loading message cycling ── */
function startLoadingMessages() {
  let i = 0;
  document.getElementById('loadingLabel').textContent = LOADING_MESSAGES[0][0];
  document.getElementById('loadingSub').textContent = LOADING_MESSAGES[0][1];

  loadingInterval = setInterval(() => {
    i = (i + 1) % LOADING_MESSAGES.length;
    document.getElementById('loadingLabel').textContent = LOADING_MESSAGES[i][0];
    document.getElementById('loadingSub').textContent = LOADING_MESSAGES[i][1];
  }, 2800);
}

function stopLoadingMessages() {
  if (loadingInterval) {
    clearInterval(loadingInterval);
    loadingInterval = null;
  }
}

/* ── API Key Modal ── */
document.getElementById('apiKeySubmit').addEventListener('click', () => {
  const key = document.getElementById('apiKeyInput').value.trim();
  const errEl = document.getElementById('apiKeyError');

  if (!key || (!key.startsWith('sk-ant-') && !key.startsWith('sk-'))) {
    errEl.classList.add('show');
    return;
  }

  errEl.classList.remove('show');
  API_KEY = key;
  document.getElementById('apiModal').classList.add('hidden');
});

document.getElementById('apiKeyInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('apiKeySubmit').click();
});

/* ── Example pills ── */
document.querySelectorAll('.pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    document.getElementById('toolInput').value = pill.dataset.tool;
  });
});

/* ── Step 1: Analyze ── */
async function startAnalysis() {
  const tool = document.getElementById('toolInput').value.trim();
  if (!tool) return;

  if (!API_KEY) {
    document.getElementById('apiModal').classList.remove('hidden');
    return;
  }

  showScreen('screen-loading');
  startLoadingMessages();
  hideError('resultsError');

  try {
    analysisData = await runLegalAnalysis(API_KEY, tool);
    stopLoadingMessages();
    renderResults(analysisData);
    showScreen('screen-results');
  } catch (err) {
    stopLoadingMessages();
    showScreen('screen-results');
    showError('resultsError', `Analysis failed: ${err.message}. Please check your API key and try again.`);
  }
}

document.getElementById('analyzeBtn').addEventListener('click', startAnalysis);

document.getElementById('toolInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') startAnalysis();
});

/* ── Step 2: Navigation ── */
document.getElementById('backToInputBtn').addEventListener('click', () => {
  showScreen('screen-input');
});

document.getElementById('genEmailBtn').addEventListener('click', () => {
  // Reset email screen state
  document.getElementById('emailMetaCard').style.display = 'block';
  document.getElementById('emailLoadingWrap').style.display = 'none';
  document.getElementById('emailResultWrap').style.display = 'none';
  hideError('emailError');
  showScreen('screen-email');
});

/* ── Step 3: Email generation ── */
document.getElementById('backToResultsBtn').addEventListener('click', () => {
  showScreen('screen-results');
});

document.getElementById('generateEmailBtn').addEventListener('click', async () => {
  const userName = document.getElementById('userName').value.trim();
  const userTitle = document.getElementById('userTitle').value.trim();
  const supervisorName = document.getElementById('supervisorName').value.trim();
  const supervisorEmail = document.getElementById('supervisorEmail').value.trim();

  if (!userName || !userTitle || !supervisorName || !supervisorEmail) {
    showError('emailError', 'Please fill in all four fields before generating the memo.');
    return;
  }

  hideError('emailError');
  document.getElementById('emailMetaCard').style.display = 'none';
  document.getElementById('emailLoadingWrap').style.display = 'block';
  document.getElementById('emailResultWrap').style.display = 'none';

  const d = analysisData;
  const bucketsText = (d.buckets || [])
    .map(
      (b) =>
        `${b.name} (${b.risk_level}):\n` +
        `  Issues: ${(b.issues || []).join('; ')}\n` +
        `  Applicable Laws: ${(b.state_laws || []).join(', ')}\n` +
        `  Citations: ${(b.citations || []).join(', ')}`
    )
    .join('\n\n');

  try {
    const emailText = await runEmailGeneration(API_KEY, {
      toolName: d.tool_name,
      overallRisk: d.overall_risk,
      executiveSummary: d.executive_summary,
      bucketsText,
      recommendation: d.recommendation,
      recommendedActions: d.recommended_actions || [],
      userName,
      userTitle,
      supervisorName,
      supervisorEmail,
    });

    document.getElementById('emailLoadingWrap').style.display = 'none';
    renderEmail(emailText);
    document.getElementById('emailResultWrap').style.display = 'block';
  } catch (err) {
    document.getElementById('emailLoadingWrap').style.display = 'none';
    document.getElementById('emailMetaCard').style.display = 'block';
    showError('emailError', `Failed to generate email: ${err.message}`);
  }
});

/* ── Copy to clipboard ── */
document.getElementById('copyBtn').addEventListener('click', () => {
  const text = document.getElementById('emailBody').textContent;
  navigator.clipboard.writeText(text).then(() => {
    const s = document.getElementById('copySuccess');
    s.classList.add('show');
    setTimeout(() => s.classList.remove('show'), 2500);
  });
});
