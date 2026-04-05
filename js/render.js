/* render.js — DOM rendering helpers */

function riskClass(level) {
  if (!level) return 'medium';
  const l = level.toLowerCase();
  if (l === 'high') return 'high';
  if (l === 'low') return 'low';
  return 'medium';
}

function renderResults(data) {
  // Clear errors
  const errEl = document.getElementById('resultsError');
  errEl.textContent = '';
  errEl.classList.remove('show');

  // Executive summary
  document.getElementById('execToolName').textContent = data.tool_name || 'Unknown Tool';
  document.getElementById('execSummary').textContent = data.executive_summary || '';

  const badge = document.getElementById('overallRiskBadge');
  const rc = riskClass(data.overall_risk);
  badge.className = `risk-badge risk-${rc}`;
  document.getElementById('overallRiskText').textContent =
    `${(data.overall_risk || 'Unknown').toUpperCase()} RISK`;

  // Buckets grid
  const grid = document.getElementById('bucketsGrid');
  grid.innerHTML = '';

  (data.buckets || []).forEach((bucket) => {
    const tileRC = riskClass(bucket.risk_level);
    const tile = document.createElement('div');
    tile.className = `bucket-tile ${tileRC}`;

    const issuesHTML =
      bucket.issues && bucket.issues.length
        ? `<div class="bucket-subsection">
             <div class="bucket-sub-label">Issues Identified</div>
             <ul class="issue-list">
               ${bucket.issues.map((i) => `<li>${escapeHTML(i)}</li>`).join('')}
             </ul>
           </div>`
        : '';

    const lawsHTML =
      bucket.state_laws && bucket.state_laws.length
        ? `<div class="bucket-subsection">
             <div class="bucket-sub-label">Applicable Laws</div>
             <div class="tag-list">
               ${bucket.state_laws.map((l) => `<span class="tag">${escapeHTML(l)}</span>`).join('')}
             </div>
           </div>`
        : '';

    const citesHTML =
      bucket.citations && bucket.citations.length
        ? `<div class="bucket-subsection">
             <div class="bucket-sub-label">Citations</div>
             <div class="tag-list">
               ${bucket.citations.map((c) => `<span class="cite-tag">${escapeHTML(c)}</span>`).join('')}
             </div>
           </div>`
        : '';

    tile.innerHTML = `
      <div class="bucket-tile-header">
        <div>
          <div style="margin-bottom:5px;">
            <span class="risk-badge risk-${tileRC}" style="font-size:9px; padding:3px 10px;">
              <span class="risk-dot"></span>${(bucket.risk_level || '').toUpperCase()}
            </span>
          </div>
          <div class="bucket-tile-name">${escapeHTML(bucket.name)}</div>
        </div>
        <span class="bucket-chevron">▼</span>
      </div>
      <div class="bucket-tile-body">
        ${issuesHTML}${lawsHTML}${citesHTML}
      </div>`;

    tile.querySelector('.bucket-tile-header').addEventListener('click', () => {
      tile.classList.toggle('open');
    });

    grid.appendChild(tile);
  });

  // Recommendation
  document.getElementById('recText').textContent = data.recommendation || '';

  const actionsList = document.getElementById('actionsList');
  actionsList.innerHTML = '';
  (data.recommended_actions || []).forEach((action, i) => {
    const item = document.createElement('div');
    item.className = 'action-item';
    item.innerHTML = `
      <div class="action-num">${i + 1}</div>
      <div class="action-text">${escapeHTML(action)}</div>`;
    actionsList.appendChild(item);
  });
}

function renderEmail(emailText) {
  document.getElementById('emailBody').textContent = emailText;
}

function showError(elementId, message) {
  const el = document.getElementById(elementId);
  el.textContent = message;
  el.classList.add('show');
}

function hideError(elementId) {
  const el = document.getElementById(elementId);
  el.textContent = '';
  el.classList.remove('show');
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
