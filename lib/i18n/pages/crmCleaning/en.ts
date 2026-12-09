import type { CrmCleaningStrings } from './types'

// English, the binding source for every translation. Facts only: HubSpot billing
// and bounce facts come from HubSpot's own pages (see /blog/what-is-hubspot). Do
// not add decay rates, bounce targets or sample audit numbers without a source.
export const en: CrmCleaningStrings = {
  metaTitle: 'CRM Data Cleansing and Cleanup: A CRM Hygiene Guide | Giggal.ai',
  description:
    'CRM data cleansing in 7 steps: find bad records, verify every email, keep catch-all contacts and set a CRM hygiene schedule for HubSpot, Salesforce or CSV.',
  ogTitle: 'CRM Data Cleansing and Cleanup: A CRM Hygiene Guide',
  ogAlt: 'Giggal.ai CRM data cleansing and CRM hygiene',
  crumb: 'CRM Data Cleaning',

  softwareName: 'Giggal.ai CRM Data Cleansing',
  softwareSubCategory: 'CRM Data Cleansing and Email Verification',
  softwareDescription:
    'Verify every email address in your CRM. Clean HubSpot contacts directly, or Salesforce and other CRMs through CSV, Zapier or n8n. Catch-all addresses get a valid or invalid result.',
  softwareFeatures: [
    'Direct HubSpot integration that writes results to five contact properties',
    'CSV and Excel upload for Salesforce, Pipedrive and other CRM exports',
    'Valid or invalid results on catch-all and SEG-protected addresses',
    'Flags for disposable, role-based and free webmail addresses',
    'Zapier, n8n and REST API for checks on new records',
    '1,000 free credits with no card',
  ],

  h1Lead: 'CRM data cleansing and',
  h1Highlight: 'CRM hygiene',
  heroIntro:
    'CRM data cleansing means finding and fixing bad records in your CRM: dead email addresses, duplicates, messy formats and empty fields. This guide shows the full cleanup, step by step. Giggal.ai does the email part: it verifies every address in HubSpot, Salesforce or a CSV file, catch-all contacts included.',
  ctaPrimary: 'Clean a CRM export free',
  ctaSteps: 'See the 7 steps',
  heroChecks: [
    'Direct HubSpot integration',
    'Salesforce through CSV, Zapier or n8n',
    'Catch-all contacts get valid or invalid',
    '1,000 free credits, no card',
  ],

  defTitle: 'What is CRM data cleansing?',
  defParas: [
    'CRM data cleansing is the process of finding records in your CRM that are wrong, out of date, duplicated or incomplete, and then fixing or removing them. You will also see it called CRM cleansing, CRM data cleaning or a CRM data cleanup.',
    'A CRM data cleanup is usually a single project, such as cleaning the database before a migration or a big campaign. CRM hygiene is the routine after that. It keeps new bad data out and checks old records on a schedule.',
    'Cleansing is not the same as data enrichment. Cleansing fixes or removes bad data. Enrichment adds data that is missing, such as a job title or company size. Most teams need both, in that order: clean first, then enrich the records that are worth keeping.',
    'CRM data goes bad on its own. People change jobs, companies close or rebrand, and forms collect typos. A record that was correct last year can bounce today, even if nobody touched it.',
  ],

  badTitle: 'The 6 kinds of bad CRM data',
  badIntro: 'Each one needs a different fix. Giggal.ai handles the three email problems. The other three are fixed inside your CRM.',
  badBadgeGiggal: 'Giggal checks this',
  badBadgeCrm: 'Fix in your CRM',
  bad: [
    {
      title: 'Invalid email addresses',
      body: 'Typos, made-up addresses and domains with no mail server. Every send to them is a hard bounce.',
      fix: 'Email verification finds them.',
    },
    {
      title: 'Contacts who left the company',
      body: 'When a person leaves, the company usually closes their mailbox. The record looks fine in your CRM, but the address now bounces.',
      fix: 'Email verification finds closed mailboxes.',
    },
    {
      title: 'Catch-all and gateway contacts with no clear status',
      body: 'Most verifiers mark catch-all addresses as risky or accept-all, and addresses behind a secure email gateway as unknown. Teams then guess.',
      fix: 'Giggal returns valid or invalid for both.',
    },
    {
      title: 'Duplicate records',
      body: 'The same person saved twice, often from a form fill and a list import. Duplicates split activity history and inflate contact counts.',
      fix: 'Merge them with your CRM’s duplicate tool.',
    },
    {
      title: 'Inconsistent formats',
      body: 'One country written three ways, phone numbers with and without codes, job titles in free text. Filters and reports miss records.',
      fix: 'Set picklists and fix values in your CRM.',
    },
    {
      title: 'Missing fields',
      body: 'No company, no job title or no lifecycle stage. These records cannot be routed, scored or segmented.',
      fix: 'Make key fields required, or enrich them.',
    },
  ],

  stepsTitle: 'How to clean CRM data in 7 steps',
  stepsIntro:
    'This order matters. Merge duplicates before you verify, so you do not pay to check the same address twice. Verify before you enrich, so you do not pay to enrich dead contacts.',
  steps: [
    {
      title: '1. Export a backup',
      body: 'Export every contact, lead and account before you change anything. If a merge or an import goes wrong, you can restore the old values.',
    },
    {
      title: '2. Write down your rules',
      body: 'Decide what counts as a duplicate, which fields every record must have, and what happens to invalid addresses. Write it in one short document so sales, marketing and operations follow the same rules.',
    },
    {
      title: '3. Merge duplicate records',
      body: 'Use the duplicate tool built into your CRM. HubSpot has a duplicate management tool, and Salesforce uses matching rules and duplicate rules. Keep the record with the most activity history.',
    },
    {
      title: '4. Fix formats',
      body: 'Pick one format for countries, states, phone numbers and company names. Turn free-text fields into picklists where you can, so new records follow the format.',
    },
    {
      title: '5. Verify every email address',
      body: 'This is the step that protects your sending domain. In HubSpot, connect the [Giggal.ai HubSpot integration](/integrations/hubspot), choose a list and verify it. The result is written to five Giggal properties on each contact. For Salesforce, Pipedrive or any other CRM, export a CSV file and upload it to the [bulk email verifier](/bulk-email-verifier). Each file can hold up to 50,000 addresses.',
    },
    {
      title: '6. Act on the results',
      body: 'Suppress invalid addresses, or set them as non-marketing contacts. Do not delete a record that has deals, calls or notes on it. Keep catch-all contacts that were checked valid. The table below shows what to do with each result.',
    },
    {
      title: '7. Keep new bad data out',
      body: 'Check each new address when it enters the CRM. Connect your forms and list imports to the [email verification API](/email-verification-api), or use Zapier or n8n if you do not write code. Then follow the schedule further down this page.',
    },
  ],

  resultsTitle: 'What to do with each email result in your CRM',
  resultsIntro: 'Giggal.ai gives every address a valid or invalid result, plus flags for the address type.',
  resultsCols: ['Result', 'What it means', 'What to do in the CRM'],
  resultRows: [
    ['Valid', 'The mailbox exists and accepts mail.', 'Keep the contact. It is safe to email.'],
    ['Invalid', 'The mailbox or domain does not exist.', 'Stop emailing it. Suppress it or set it as non-marketing. Keep the record if it has deal history.'],
    ['Catch-all, checked valid', 'The domain accepts all mail, and Giggal confirmed this mailbox exists.', 'Keep it. Most tools would have marked it risky.'],
    ['Catch-all, checked invalid', 'The domain accepts all mail, but this mailbox does not exist.', 'Treat it as invalid.'],
    ['Disposable', 'A temporary inbox service. The address will stop working soon.', 'Do not use it for sales follow-up. Ask for a work email.'],
    ['Role-based', 'A shared inbox such as info@ or sales@, not one person.', 'Keep it for support or billing. Leave it out of personal sales sequences.'],
    ['Free webmail', 'A personal Gmail, Outlook or Yahoo address.', 'Keep it, but mark it as personal if you sell to companies.'],
  ],
  resultsNote: 'Why catch-all contacts are hard for other tools: [catch-all verification explained](/catch-all-verification).',

  scheduleTitle: 'A CRM hygiene schedule you can follow',
  scheduleIntro: 'A one-time cleanup does not last. These six tasks keep the CRM clean after it.',
  scheduleCols: ['Task', 'How often', 'Tool'],
  scheduleRows: [
    ['Verify each new lead when it enters the CRM', 'Every new record', 'Giggal API, Zapier or n8n on your forms and imports'],
    ['Verify a segment before you email it', 'Before every campaign or sequence', 'HubSpot integration or CSV upload'],
    ['Verify the whole database', 'Every quarter (our suggestion)', 'HubSpot integration or CSV upload'],
    ['Merge duplicate records', 'Every month', 'Your CRM’s duplicate tool'],
    ['Review records with missing key fields', 'Every month', 'A saved CRM report or view'],
    ['Suppress addresses that hard bounced', 'After every send', 'Your CRM or email platform'],
  ],

  crmsTitle: 'CRM data cleansing in HubSpot, Salesforce and other CRMs',
  crms: [
    {
      title: 'HubSpot',
      paras: [
        'Connect Giggal.ai once, pick All contacts or a list, and verify it. Each contact gets five Giggal properties, such as Giggal email status and Giggal verified at. Use them in filters and active lists.',
        "Two HubSpot rules make this worth doing. On paid Marketing Hub plans, you pay for marketing contacts, so setting invalid addresses as non-marketing saves money. HubSpot's knowledge base also says a 5% hard bounce rate in a month can lead to a marketing email suspension.",
      ],
    },
    {
      title: 'Salesforce',
      paras: [
        'Run a report of contacts or leads and export it as CSV. Upload the file to Giggal.ai, then import the result column back, for example with the Data Import Wizard. Build a list view that hides invalid addresses.',
        'To check new leads as they arrive, connect Salesforce to Giggal.ai through Zapier or n8n.',
      ],
    },
    {
      title: 'Pipedrive, Zoho and other CRMs',
      paras: [
        'Any CRM that exports CSV works. Export, upload, download the results as CSV, Excel or JSON, and import the result field back.',
        'For ongoing checks, the [Zapier integration](/integrations/zapier) connects Giggal.ai to Pipedrive and many other apps.',
      ],
    },
  ],

  servicesTitle: 'CRM data cleaning services or software?',
  servicesParas: [
    'You can clean CRM data in two ways. A CRM data cleaning service or company does the work for you, usually as a paid project. Software lets your own team do it, and repeat it whenever you need.',
    'A service makes sense for a one-time cleanup that needs many manual decisions, such as merging two CRMs after a company merger. Software makes sense for hygiene, because the checks repeat every month and every campaign.',
    'Giggal.ai is software for the email part of the job. For large databases, with hundreds of thousands or millions of contacts, see our [enterprise email verification](/enterprise) plans. They include volume pricing, higher API limits and help with the setup.',
  ],

  faqTitle: 'CRM data cleansing questions',
  faqs: [
    {
      q: 'What is CRM hygiene?',
      a: 'CRM hygiene is the ongoing habit of keeping CRM records accurate and complete. It includes checking email addresses, merging duplicates, fixing formats and filling key fields. It is a routine you repeat, not a single project.',
    },
    {
      q: 'What is the difference between CRM data cleansing and CRM data cleanup?',
      a: 'They mean almost the same thing. CRM data cleansing is the process of finding and fixing bad records. A CRM data cleanup usually means one project to clean the whole database at once. CRM hygiene is the routine that keeps it clean after that.',
    },
    {
      q: 'How often should we clean CRM data?',
      a: 'Verify new records when they enter the CRM and check each segment before you email it. Then verify the whole database on a regular schedule. We suggest every quarter for an active B2B sales team.',
    },
    {
      q: 'Can CRM data cleansing lower our HubSpot bill?',
      a: 'It can. On paid Marketing Hub plans, HubSpot bills for marketing contacts, the contacts you send marketing email to. HubSpot lets you store non-marketing contacts for free, up to 15 million contacts in total. When you set invalid addresses as non-marketing, you stop paying for them.',
    },
    {
      q: 'Does Giggal.ai merge duplicate CRM records?',
      a: 'No. Giggal.ai verifies email addresses. When you upload a file, it removes duplicate email addresses inside that file before checking. Merging duplicate contact records happens in your CRM, with its own duplicate tool.',
    },
    {
      q: 'Does Giggal.ai delete contacts from our CRM?',
      a: 'No. Giggal.ai never creates or deletes contacts. In HubSpot, it writes the result to five Giggal properties on each contact. You decide what to do with each result.',
    },
    {
      q: 'How do we clean Salesforce data with Giggal.ai?',
      a: 'Export your contacts or leads as a CSV file and upload it to Giggal.ai. Then import the result column back into Salesforce, for example with the Data Import Wizard, and filter on it. To check new leads as they arrive, connect Salesforce through Zapier or n8n.',
    },
    {
      q: 'Do you offer CRM data cleaning services for large databases?',
      a: 'Giggal.ai is software, and you run the cleanup yourself. For databases with hundreds of thousands or millions of contacts, we offer volume pricing, higher limits and help setting up the cleanup. Ask on the enterprise page.',
    },
  ],

  ctaHeadline: 'Clean one CRM segment free',
  ctaSupporting: 'Upload a HubSpot or Salesforce export with 1,000 free credits. No card required.',
  ctaButton: 'Start your CRM cleanup',
}
