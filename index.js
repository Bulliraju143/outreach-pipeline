require('dotenv').config();
const { findLookalikeCompanies } = require('./stages/apollo');
const { findDecisionMakers } = require('./stages/prospects');
const { resolveEmails } = require('./stages/eazyreach');
const { sendEmails } = require('./stages/brevo');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function main() {
  const domain = await new Promise(resolve => {
    rl.question('Enter seed domain (e.g. microsoft.com): ', resolve);
  });

  console.log('\n🔍 Stage 1: Finding lookalike companies...');
  const companies = await findLookalikeCompanies(domain);
  console.log(`✅ Found ${companies.length} companies`);

  console.log('\n👥 Stage 2: Finding decision makers...');
  const contacts = await findDecisionMakers(companies);
  console.log(`✅ Found ${contacts.length} contacts`);

  console.log('\n📧 Stage 3: Resolving emails...');
  const emailContacts = await resolveEmails(contacts);
  console.log(`✅ Resolved ${emailContacts.length} emails`);

  console.log('\n📋 Summary:');
  emailContacts.forEach(c => {
    console.log(`  - ${c.name} (${c.title}) at ${c.company}: ${c.email}`);
  });

  const confirm = await new Promise(resolve => {
    rl.question(`\n⚠️  Send emails to ${emailContacts.length} contacts? (y/n): `, resolve);
  });

  if (confirm.toLowerCase() === 'y') {
    console.log('\n📤 Stage 4: Sending emails...');
    await sendEmails(emailContacts);
    console.log('✅ All emails sent!');
  } else {
    console.log('❌ Emails cancelled.');
  }

  rl.close();
}

main().catch(console.error);