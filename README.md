# AI Tool Legal Issue Spotter

A browser-based legal analysis tool for product counsel. Enter any AI tool name and receive a structured risk assessment across seven regulatory domains, powered by Claude (Anthropic).

## Features

- **7 Legal Domains**: Data Privacy & Security, Intellectual Property, Consumer Protection, Employment & Labor, Financial Regulation, Product Liability, Civil Rights & Anti-Discrimination
- **Structured JSON analysis** with risk levels (High / Medium / Low) per domain
- **Color-coded expandable tiles** for each legal bucket
- **CREAC-format legal memo email generator** for internal escalation
- **Session-only API key** — never stored to disk
- No build step, no dependencies, no backend

## Project Structure

```
legal-spotter/
├── index.html         # App shell and markup
├── css/
│   └── style.css      # All styles (navy + gold theme)
└── js/
    ├── prompts.js     # System prompts and message builders
    ├── api.js         # Anthropic API call wrappers
    ├── render.js      # DOM rendering helpers
    └── app.js         # Main app logic and event wiring
```

## Setup

1. Clone or download this repository
2. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge)
3. Enter your [Anthropic API key](https://console.anthropic.com/) when prompted
4. Type an AI tool name and click **Analyze**

> **No server required.** This is a pure static site. You can also host it on GitHub Pages, Netlify, or any static host.

## Usage

### Step 1 — Analysis
Enter an AI tool name (e.g., "ChatGPT", "Midjourney", "Harvey AI") and click **Analyze Legal Issues**. The tool calls the Claude API and returns a structured JSON risk assessment.

### Step 2 — Review Results
- Read the executive summary and overall risk badge
- Expand any legal domain tile to see specific issues, applicable laws, and legal citations
- Review the Counsel's Recommendation and recommended actions

### Step 3 — Generate Memo Email
Click **Confirm & Generate Memo Email**, fill in your name, title, and supervisor details, and generate a CREAC-format internal legal memo ready to copy and send.

## API Key

This app uses the [Anthropic Messages API](https://docs.anthropic.com/en/api/messages) directly from the browser. You need an Anthropic API key with access to `claude-sonnet-4-20250514`.

- Your key is stored in a JavaScript variable only — it is cleared when you close or refresh the tab
- The key is transmitted only to `api.anthropic.com`

## Disclaimer

This tool is for informational purposes only and does not constitute legal advice. All output should be reviewed by qualified outside counsel before any action is taken.

## License

MIT
