const axios = require('axios');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function resolveEmails(contacts) {
  const resolved = [];

  for (const contact of contacts) {
    try {
      await sleep(1000);

      if (contact.email) {
        resolved.push(contact);
        continue;
      }

      if (!contact.person_id) {
        resolved.push({ ...contact, email: `info@${contact.domain}` });
        continue;
      }

      const response = await axios.post(
        'https://api.prospeo.io/enrich-person',
        {
          id: contact.person_id,
          reveal_email: true
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-KEY': process.env.PROSPEO_API_KEY
          }
        }
      );

      const emailData = response.data?.person?.email;
      const email = (emailData?.revealed && emailData?.email) 
        ? emailData.email 
        : `info@${contact.domain}`;
      
      resolved.push({ ...contact, email });

    } catch (error) {
      console.error(`Email resolve error for ${contact.name}:`, error.response?.data || error.message);
      resolved.push({ ...contact, email: `info@${contact.domain}` });
    }
  }

  return resolved.filter(c => c.email);
}

module.exports = { resolveEmails };