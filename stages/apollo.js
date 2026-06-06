const axios = require('axios');

async function findLookalikeCompanies(domain) {
  try {
    const response = await axios.post(
      'https://api.apollo.io/api/v1/organizations/search',
      {
        q_organization_keyword_tags: [domain.split('.')[0]],
        page: 1,
        per_page: 10
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.APOLLO_API_KEY
        }
      }
    );

    const companies = response.data.organizations || [];
    return companies.map(c => ({
      name: c.name,
      domain: c.primary_domain,
      industry: c.industry
    })).filter(c => c.domain);

  } catch (error) {
    console.error('Apollo error:', error.response?.data || error.message);
    return [];
  }
}

module.exports = { findLookalikeCompanies };