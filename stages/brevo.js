const axios = require('axios');

async function sendEmails(contacts) {
  for (const contact of contacts) {
    try {
      await axios.post(
        'https://api.brevo.com/v3/smtp/email',
        {
          sender: {
            name: 'Bulliraju Miriyala',
            email: 'bullirajumiriyala143@gmail.com'
          },
          to: [
            {
              email: contact.email,
              name: contact.name
            }
          ],
          subject: `Quick intro — would love to connect, ${contact.name.split(' ')[0]}`,
          htmlContent: `
            <p>Hi ${contact.name.split(' ')[0]},</p>
            <p>I came across ${contact.company} and was genuinely impressed by what you're building.</p>
            <p>I'm reaching out because I believe there's a strong fit between your team's goals and what we offer — specifically around automating outreach and lead generation.</p>
            <p>Would you be open to a quick 15-minute call this week to explore if there's a mutual fit?</p>
            <p>Looking forward to hearing from you.</p>
            <br/>
            <p>Best regards,<br/>Bulliraju Miriyala</p>
          `
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'api-key': process.env.BREVO_API_KEY
          }
        }
      );

      console.log(`  ✅ Email sent to ${contact.name} (${contact.email})`);

    } catch (error) {
      console.error(`  ❌ Failed to send to ${contact.name}:`, error.response?.data || error.message);
    }
  }
}

module.exports = { sendEmails };