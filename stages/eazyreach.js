const axios = require('axios');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function resolveEmails(contacts) {
  const resolved = [];

  for (const contact of contacts) {
    try {
      await sleep(500);

      if (contact.email) {
        resolved.push(contact);
        continue;
      }

      // Try Eazyreach API
      if (process.env.EAZYREACH_API_KEY && contact.linkedin_url) {
        try {
          const response = await axios.post(
            'https://studio.eazyreach.app/api/v1/find-email',
            { linkedin_url: contact.linkedin_url },
            {
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.EAZYREACH_API_KEY}`
              }
            }
          );
          const email = response.data?.email;
          if (email) {
            resolved.push({ ...contact, email });
            continue;
          }
        } catch (e) {
          // Eazyreach failed, use fallback
        }
      }

      // Fallback to domain email
      resolved.push({ ...contact, email: `info@${contact.domain}` });

    } catch (error) {
      console.error(`Email resolve error for ${contact.name}:`, error.response?.data || error.message);
      resolved.push({ ...contact, email: `info@${contact.domain}` });
    }
  }

  return resolved.filter(c => c.email);
}

module.exports = { resolveEmails };