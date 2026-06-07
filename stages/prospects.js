const axios = require('axios');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function findDecisionMakers(companies) {
  const contacts = [];

  for (const company of companies) {
    try {
      await sleep(1500);

      const response = await axios.post(
        'https://api.prospeo.io/search-person',
        {
          page: 1,
          filters: {
            company: {
              websites: {
                include: [company.domain]
              }
            },
            person_seniority: {
              include: ['C-Suite', 'Founder/Owner']
            }
          }
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-KEY': process.env.PROSPEO_API_KEY
          }
        }
      );

      const results = response.data.results || [];
      results.slice(0, 3).forEach(r => {
        const p = r.person;
        contacts.push({
          name: `${p.first_name} ${p.last_name}`,
          title: p.current_job_title || p.headline || 'Decision Maker',
          company: company.name,
          domain: company.domain,
          linkedin_url: p.linkedin_url || null,
          person_id: p.person_id,
          email: null
        });
      });

    } catch (error) {
      if (error.response?.data?.error_code !== 'NO_RESULTS') {
  console.error(`Prospecting error for ${company.domain}:`, error.response?.data || error.message);
}
    }
  }

  return contacts;
}

module.exports = { findDecisionMakers };