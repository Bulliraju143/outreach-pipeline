# Automated Outreach Pipeline

A fully automated cold-outreach pipeline from sourcing to mailing.

## Pipeline Stages
1. **Apollo.io** - Find lookalike companies from seed domain
2. **Prospeo** - Find C-suite decision makers
3. **Eazyreach** - Resolve verified work emails
4. **Brevo** - Send personalized outreach emails

## Setup
1. Clone the repo
2. Run `npm install`
3. Create `.env` file with your API keys:
   - APOLLO_API_KEY=your_key
   - PROSPEO_API_KEY=your_key
   - EAZYREACH_API_KEY=your_key
   - BREVO_API_KEY=your_key
4. Run `node index.js`
5. Enter a seed domain and watch the pipeline run!