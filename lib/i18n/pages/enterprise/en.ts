import type { EnterpriseStrings } from './types'

// English, the binding source for every translation.
export const en: EnterpriseStrings = {
  metaTitle: 'Enterprise Email Verification for High-Volume Lists | Giggal.ai',
  description:
    'Enterprise email verification for agencies, data providers and sales teams. Valid or invalid results on catch-all and SEG addresses, with volume pricing.',
  ogTitle: 'Enterprise Email Verification for High-Volume Lists | Giggal.ai',
  ogAlt: 'Giggal.ai enterprise email verification',
  crumb: 'Enterprise',

  h1Lead: 'Enterprise email verification for',
  h1Highlight: 'high-volume lists',
  heroIntro:
    'Giggal.ai verifies large B2B lists for agencies, data providers, SaaS platforms and sales teams. Most verifiers mark catch-all addresses as risky and addresses behind a secure email gateway as unknown. Giggal returns valid or invalid for both, at 1 credit per address.',
  ctaQuote: 'Get a volume quote',
  ctaFree: 'Test 1,000 emails free',
  heroChecks: [
    '98.5% accuracy on business lists',
    '15 secure email gateways detected',
    '1 credit per address, catch-all included',
    'Credits never expire',
  ],

  teamsTitle: 'Who uses high-volume email verification',
  teamsIntro: 'Giggal.ai volume plans are built for four kinds of teams. Each one verifies large lists on a regular schedule.',
  teams: [
    {
      title: 'Lead generation and cold email agencies',
      body: 'You clean lists for many clients every week. Verify each client list before it reaches a sending domain, so one bad list does not damage that domain. Credits never expire, so a quiet month costs nothing.',
    },
    {
      title: 'B2B data providers and lead databases',
      body: 'Your customers judge your data by its bounce rate. Verify records before you sell or refresh them. The API takes batch jobs of up to 50,000 addresses each.',
    },
    {
      title: 'SaaS platforms',
      body: 'Check addresses at signup or inside your own product with the REST API. Each call returns a status, a score from 0 to 100 and mailbox flags in one JSON response.',
    },
    {
      title: 'Sales and marketing teams with large CRMs',
      body: 'Keep a large contact database accurate. Verify HubSpot contacts directly, or connect Salesforce and other tools through Zapier or n8n.',
    },
  ],

  whyTitle: 'Why catch-all and SEG results matter at high volume',
  whyParas: [
    "A standard verifier asks the recipient's mail server if a mailbox exists. A catch-all domain answers yes for every address, real or fake. A secure email gateway, such as Proofpoint, Mimecast or Barracuda, accepts every address at the edge and filters the mail later.",
    'So most verifiers mark catch-all addresses as risky or accept-all, and they mark addresses behind a gateway as unknown. On a B2B list, these are often company addresses, the contacts sales teams want most.',
    'With a small list, you can check these contacts by hand. With a million contacts, you have two bad choices. You can send to them and risk hard bounces, or delete them and lose real buyers.',
    'Giggal.ai checks these addresses as well and returns valid or invalid. Read how it works for [catch-all verification](/catch-all-verification) and for [addresses behind secure email gateways](/seg-email-verification).',
  ],

  pricingTitle: 'Enterprise email verification pricing by volume',
  pricingIntro:
    'These prices come from our public price list. Monthly plans are {monthlyPct}% off the pack price. Yearly plans are {yearlyPct}% off, with all 12 months of credits added at once.',
  pricingCols: ['Credits a month', 'One-time pack', 'Monthly plan', 'Yearly plan, per month', 'Yearly cost per 1,000 emails'],
  customRowLabel: 'More than 1,000,000',
  customRowText: 'Custom plan.',
  customRowLink: 'Get a volume quote',
  pricingNote: 'Prices in US dollars. Every plan includes catch-all and SEG verification. See all packs on the [pricing page](/pricing).',

  includedTitle: 'What high-volume accounts get',
  includedIntro: 'Every feature works on every plan. Large accounts also get custom volume, higher limits and a dedicated IP pool.',
  included: [
    {
      title: 'Custom credit volume',
      body: 'Plans above the public price list, sized to your monthly volume. Tell us the volume and we quote a price.',
    },
    {
      title: 'Dedicated IP verification pool',
      body: 'High-volume accounts can have a separate pool of verification IP addresses, set up on request.',
    },
    {
      title: 'Higher API rate limits',
      body: 'A standard API key allows 300 requests every 15 minutes. For high-volume accounts, we raise this limit on your account to match your traffic.',
    },
    {
      title: 'Integrations',
      body: 'A direct HubSpot integration, Zapier, n8n, and an MCP server for Claude, ChatGPT, Cursor and VS Code.',
    },
    {
      title: 'Credits never expire',
      body: 'Credits stay in your account until you use them, on every plan. Buy once and use them over months or years.',
    },
    {
      title: 'More bulk files at once',
      body: 'A standard account can queue 2 bulk files at a time in the app. High-volume accounts can run more files side by side. Each file holds up to 50,000 addresses.',
    },
  ],
  apiNote: 'Building verification into your own product? Read the [email verification API](/email-verification-api) page.',

  stepsTitle: 'How to verify a large email list with Giggal.ai',
  steps: [
    {
      title: 'Test on your own data',
      body: 'Create an account and get 1,000 free credits with no card. Run a sample of your real list, including catch-all contacts.',
    },
    {
      title: 'Upload or connect',
      body: 'Upload CSV or Excel files, send batch jobs through the API, or verify contacts inside HubSpot.',
    },
    {
      title: 'Read the results',
      body: 'Each row gets a valid or invalid result, plus flags for catch-all, disposable, role-based and free webmail addresses.',
    },
    {
      title: 'Export or sync',
      body: 'Download CSV, Excel or JSON, or read the results from Giggal contact properties in HubSpot.',
    },
  ],

  dataTitle: 'How we handle your data',
  dataIntro: 'Large buyers often ask how their lists are handled before they sign. Here is what applies to every account today.',
  dataItems: [
    'Giggal.ai is run by TargetPulse Ltd. Our privacy policy sets out the legal basis for processing under GDPR.',
    'Data is encrypted in transit and at rest.',
    'Card payments go through Stripe. We do not store card details.',
    'We keep personal data only as long as the purposes in the privacy policy need it. Then we delete or anonymize it.',
    'If your security team has a questionnaire, send it with the quote form below.',
  ],
  dataNote: 'Full details are in the [privacy policy](/privacy-policy).',

  quoteTitle: 'Get a quote for your email volume',
  quoteIntro: 'Tell us how many emails you verify each month and how you work. We reply by email with a plan and a price.',
  quoteItems: [
    'Custom pricing above 1 million credits a month',
    'Higher API rate limits and more bulk files at once',
    'Dedicated IP verification pool on request',
    'A setup for bulk files, the API or HubSpot',
    'Answers for your security team',
  ],

  faqTitle: 'Enterprise email verification questions',
  faqs: [
    {
      q: 'What is enterprise email verification?',
      a: 'It is email verification for large and regular volumes, often hundreds of thousands or millions of addresses a month. It usually comes with custom pricing, API access at scale and a direct contact at the vendor.',
    },
    {
      q: 'How much does high-volume email verification cost at Giggal.ai?',
      a: 'A pack of 1,000,000 credits costs {pay} as a one-time purchase. On the yearly plan, the same monthly volume costs {yearMonthly} a month, which is {perThousand} per 1,000 emails. Above 1 million credits a month, we quote a custom price.',
    },
    {
      q: 'Do catch-all and SEG-protected addresses cost extra?',
      a: 'No. In the app and on single API checks, every address costs 1 credit, including catch-all, accept-all and SEG-protected addresses. In API batch jobs, catch-all addresses are checked in a second job, at 1 credit for each catch-all address.',
    },
    {
      q: 'Can we verify large lists through the API?',
      a: 'Yes. The REST API accepts batch jobs of up to 50,000 addresses each. You submit a job with one call and check its status until it is complete. Single real-time checks are also available.',
    },
    {
      q: 'What are the API rate limits?',
      a: 'A standard API key allows 300 requests every 15 minutes. It can also create 30 batch jobs and make 600 job status checks every 15 minutes. Each batch job holds up to 50,000 addresses. For high-volume accounts, we raise the request limit on the account to match your traffic.',
    },
    {
      q: 'How many bulk files can we upload at once?',
      a: 'A standard account can queue 2 bulk files at a time in the app, with up to 50,000 addresses in each file. High-volume accounts can run more files at once. Batch jobs sent through the API have their own limit of 30 jobs every 15 minutes.',
    },
    {
      q: 'Do credits expire?',
      a: 'No. Credits stay in your account until you use them, on one-time packs, monthly plans and yearly plans.',
    },
    {
      q: 'Can we test Giggal.ai before we buy a volume plan?',
      a: 'Yes. Every new account gets 1,000 free credits with no card, and they work on bulk files. Use them on a sample of your own list.',
    },
    {
      q: 'Do you offer a dedicated IP verification pool?',
      a: 'Yes, for high-volume accounts, on request. Mention it in the quote form and we include it in your plan.',
    },
  ],

  ctaHeadline: 'Test Giggal.ai on your own list first',
  ctaSupporting: '1,000 free credits, no card required. They work on bulk files.',
  ctaButton: 'Start with 1,000 free credits',

  form: {
    name: 'Name *',
    email: 'Work email *',
    company: 'Company *',
    volume: 'Monthly volume *',
    volumeChoose: 'Choose a range',
    volumes: [
      'Under 100,000 emails a month',
      '100,000 to 500,000 emails a month',
      '500,000 to 1 million emails a month',
      '1 million to 5 million emails a month',
      'More than 5 million emails a month',
    ],
    team: 'Your team *',
    teamChoose: 'Choose one',
    teams: [
      'Lead generation or cold email agency',
      'B2B data provider or lead database',
      'SaaS platform (signup checks or embedded verification)',
      'Sales or marketing team',
      'Other',
    ],
    verifier: 'Current email verifier',
    verifierPlaceholder: 'For example, none or another tool',
    tools: 'CRM or sending tool',
    toolsPlaceholder: 'For example, HubSpot or Salesforce',
    notes: 'What do you need?',
    notesPlaceholder: 'Higher API limits, more bulk files at once, a dedicated IP pool, yearly billing',
    submit: 'Request a quote',
    sending: 'Sending',
    error: 'The form did not send. Please try again, or use the contact page.',
    sentTitle: 'Thanks, we have your request',
    sentBody: 'We will reply by email with a plan for your volume. You can start testing now with 1,000 free credits.',
  },
}
