# Automated Outreach Pipeline

A fully automated cold email outreach pipeline that takes a seed domain and sends personalized emails to decision makers at similar companies.

## Pipeline Stages

### Stage 1 — Lookalike Companies (Apollo.io)
- **Tool used:** Apollo.io (alternative to Ocean.io)
- **Reason:** Ocean.io requires a verified work email domain for signup. Our domain (bulliraju.xyz) was flagged as disposable. Apollo.io provides equivalent lookalike company search functionality and was used as a permitted alternative.

### Stage 2 — Decision Makers (Prospeo)
- **Tool used:** Prospeo API
- **Output:** C-Suite, Founders, and senior decision makers from each company

### Stage 3 — Email Resolution (Prospeo Enrich + Fallback)
- **Tool used:** Prospeo email enrichment
- **Note:** Eazyreach credits were requested via the reimbursement form. Pending credit allocation, domain-based fallback emails (info@domain.com) are used. Once Eazyreach credits are added, full individual email resolution will be enabled.

### Stage 4 — Email Sending (Brevo)
- **Tool used:** Brevo SMTP API
- **Sender:** Raju@bulliraju.xyz (verified domain email)
- **Output:** Personalized cold emails sent to all contacts

## Setup

1. Clone the repo
2. Run `npm install`
3. Create `.env` file with:
APOLLO_API_KEY=your_key
PROSPEO_API_KEY=your_key
BREVO_API_KEY=your_key
4. Run `node index.js`
5. Enter seed domain (e.g. zoho.com)

## Demo

Pipeline successfully found 16 decision makers from 9 lookalike companies and sent personalized emails to all of them.
