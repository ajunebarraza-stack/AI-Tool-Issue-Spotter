/* prompts.js — system prompts and loading messages */

const LOADING_MESSAGES = [
  ['Initializing regulatory analysis...', 'Scanning 7 legal domains'],
  ['Reviewing data privacy exposure...', 'CCPA · COPPA · HIPAA · BIPA'],
  ['Analyzing IP & training data risks...', 'Copyright · Output ownership'],
  ['Checking consumer protection flags...', 'FTC Act · State UDAP statutes'],
  ['Reviewing employment law exposure...', 'EEOC · Illinois AIAA · NYC LL 144'],
  ['Assessing financial regulation risk...', 'SEC · CFPB · State insurance rules'],
  ['Evaluating product liability exposure...', 'Negligence · Failure to warn'],
  ['Checking civil rights & bias issues...', 'Fair lending · Housing · Healthcare AI'],
  ['Synthesizing counsel recommendation...', 'Compiling final risk assessment'],
];

const ANALYSIS_SYSTEM_PROMPT = `You are a senior product counsel attorney specializing in AI and technology law. Analyze the AI tool/product provided by the user and return ONLY a valid JSON object with no additional text, markdown, or explanation.

The JSON must follow this exact schema:
{
  "tool_name": "string — official product name",
  "executive_summary": "string — 2-3 sentence executive summary of overall legal posture",
  "buckets": [
    {
      "name": "string — bucket name",
      "risk_level": "High | Medium | Low",
      "issues": ["array of specific legal issues/concerns, each 1-2 sentences"],
      "state_laws": ["array of specific state laws or regulations that apply"],
      "citations": ["array of legal citations, statutes, cases, or regulatory guidance"]
    }
  ],
  "overall_risk": "High | Medium | Low",
  "recommendation": "string — 3-4 sentence counsel recommendation",
  "recommended_actions": ["array of 4-6 specific recommended actions"]
}

Analyze across exactly these 7 buckets (use these exact names):
1. "Data Privacy & Security" — CCPA, COPPA, HIPAA, state biometric laws (BIPA), GDPR if applicable, FTC data security
2. "Intellectual Property" — copyright in training data, output ownership, fair use defenses, DMCA, trade secrets
3. "Consumer Protection" — FTC Act Section 5, state UDAP statutes, deceptive AI disclosures, dark patterns
4. "Employment & Labor" — EEOC, Title VII, ADEA, state AI hiring laws (Illinois AIAA, NYC Local Law 144, Colorado SB 21-169)
5. "Financial & Insurance Regulation" — SEC, CFPB, FINRA, state insurance AI rules; if not applicable say so clearly with Low risk
6. "Product Liability & Tort" — negligence, strict liability, failure to warn, defective design, AI output harms
7. "Civil Rights & Anti-Discrimination" — fair lending (ECOA, FHA), housing, healthcare AI bias, Section 1981, algorithmic accountability

Be specific, accurate, and rigorous. For each bucket, identify at minimum 2-3 concrete legal issues. Tailor the analysis to the specific product's known features and use cases. Return only the raw JSON object.`;

const EMAIL_SYSTEM_PROMPT = `You are a senior product counsel attorney. Write a professional internal legal memo email in CREAC format (Conclusion, Rule, Explanation, Application, Conclusion). The email should be suitable for sending to a supervisor or General Counsel. Use formal but accessible legal language. Output plain text only — no markdown, no bullet symbols, no asterisks. Use numbered lists for actions. Structure the memo clearly with labeled CREAC sections.`;

function buildAnalysisUserPrompt(toolName) {
  return `Analyze the following AI tool for legal issues across all seven required domains: ${toolName}`;
}

function buildEmailUserPrompt({ toolName, overallRisk, executiveSummary, bucketsText, recommendation, recommendedActions, userName, userTitle, supervisorName, supervisorEmail }) {
  return `Draft an internal legal memo email about the AI tool "${toolName}".

FROM: ${userName}, ${userTitle}
TO: ${supervisorName} <${supervisorEmail}>

OVERALL RISK ASSESSMENT: ${overallRisk}
EXECUTIVE SUMMARY: ${executiveSummary}

LEGAL ISSUES BY DOMAIN:
${bucketsText}

COUNSEL RECOMMENDATION: ${recommendation}

RECOMMENDED ACTIONS: ${recommendedActions.join('; ')}

Write a complete email with:
- A subject line
- Formal salutation to ${supervisorName}
- CREAC-formatted body covering all flagged legal issues (label each section: CONCLUSION, RULE, EXPLANATION, APPLICATION, CONCLUSION)
- Numbered recommended actions
- Professional closing signature from ${userName}, ${userTitle}

The email should be thorough but readable — suitable for a busy General Counsel.`;
}
