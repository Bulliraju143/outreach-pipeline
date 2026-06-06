const axios = require('axios');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function resolveEmails(contacts) {
  const resolved = [];

  for (const contact of contacts) {
    try {
      await sleep(1000);

      // If already has email, use it
      if (contact.email) {
        resolved.push(contact);
        continue;
      }

      // If no person_id, use fallback
      if (!contact.person_id) {
        resolved.push({ ...contact, email: `info@${contact.domain}` });
        continue;
      }

      const response = await axios.post(
        'https://api.prospeo.io/enrich-person',
        {
          id: contact.person_id
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-KEY': process.env.PROSPEO_API_KEY
          }
        }
      );

      const email = response.data?.person?.email?.value || `info@${contact.domain}`;
      resolved.push({ ...contact, email });

    } catch (error) {
      console.error(`Email resolve error for ${contact.name}:`, error.response?.data || error.message);
      resolved.push({ ...contact, email: `info@${contact.domain}` });
    }
  }

  return resolved.filter(c => c.email);
}

module.exports = { resolveEmails };