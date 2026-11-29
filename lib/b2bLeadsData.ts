import type { FaqItem } from '@/components/landing/FaqAccordion'

export type B2bLeadSlug =
  | 'signalhire'
  | 'skrapp'
  | 'evaboot'
  | 'contactout'
  | 'getprospect'
  | 'rocketreach'
  | 'wiza'
  | 'aeroleads'

export interface ExternalResourceLink {
  title: string
  sourceName: string
  kind: 'Official Docs' | 'YouTube Guide' | 'Sender Standard'
  url: string
  description: string
}

export interface PlatformStatusRow {
  nativeStatus: string
  whatItMeans: string
  bounceRisk: string
  giggalAction: string
}

export interface B2bLeadBrandConfig {
  slug: B2bLeadSlug
  name: string
  shortName: string
  tagline: string
  focusTag: string
  defaultCatchAllRate: 30 | 40
  heroTitlePrefix: string
  heroTitleAccent: string
  heroSummary: string
  metaTitle: string
  metaDescription: string
  primaryKeyword: string
  secondaryKeywords: string[]
  hazardSummary: string
  dataMechanismOverview: string[]
  whyStaleOrRisky: string[]
  catchAllReality: string[]
  exportSteps: { stepTitle: string; stepDetail: string }[]
  statusRows: PlatformStatusRow[]
  externalResources: ExternalResourceLink[]
  faqs: FaqItem[]
}

const SHARED_SENDER_DOCS: ExternalResourceLink[] = [
  {
    title: 'Google Email Sender Guidelines (Bulk Bounce & Auth Rules)',
    sourceName: 'Google Workspace Support',
    kind: 'Sender Standard',
    url: 'https://support.google.com/mail/answer/81126',
    description:
      'Official Google sender rules explaining bounce thresholds, spam complaint limits below 0.3%, and mandatory SPF, DKIM, and DMARC checks.',
  },
  {
    title: 'Microsoft Defender Email Authentication Standards',
    sourceName: 'Microsoft Learn',
    kind: 'Sender Standard',
    url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about',
    description:
      'Official Microsoft 365 documentation covering mailbox authentication, bounce handling, and sender domain trust.',
  },
  {
    title: 'How to Verify Catch-All Emails for High Deliverability',
    sourceName: 'YouTube Tutorial (Instantly)',
    kind: 'YouTube Guide',
    url: 'https://www.youtube.com/watch?v=AkK4LHPfDyk',
    description:
      'Practical video walkthrough covering why standard verifiers label accept-all servers risky and how verifying catch-all rows improves campaign delivery.',
  },
]

export const B2B_LEADS_LIST: B2bLeadBrandConfig[] = [
  {
    slug: 'signalhire',
    name: 'SignalHire',
    shortName: 'SignalHire Verification',
    tagline: 'Chrome Extension & Recruiting Contact Finder',
    focusTag: 'Work vs Personal Split & Job Decay',
    defaultCatchAllRate: 30,
    heroTitlePrefix: 'SignalHire email verification for',
    heroTitleAccent: 'bounce-free outbound and recruiting',
    heroSummary:
      'SignalHire CSV exports combine work addresses, personal webmail, and historical database reveals. Verify SignalHire emails with 98.5% accuracy, resolve catch-all domains, and keep hard bounces under 2%.',
    metaTitle: 'SignalHire Email Verification | Clean SignalHire CSV Exports | Giggal.ai',
    metaDescription:
      'Verify SignalHire emails before sending cold campaigns. Resolve catch-all domains at 98.5% accuracy, split multi-email columns, remove job-change bounces, and get 1,000 free credits.',
    primaryKeyword: 'SignalHire email verification',
    secondaryKeywords: [
      'verify SignalHire emails',
      'SignalHire CSV export',
      'clean SignalHire leads',
      'SignalHire catch-all check',
    ],
    hazardSummary: 'Multi-email rows (work + personal webmail), historical profile decay, and unresolved corporate catch-alls.',
    dataMechanismOverview: [
      'SignalHire pulls contact records across LinkedIn profiles, public web pages, and its historical database via browser extension and bulk dashboard exports. Because profiles frequently collect both corporate emails and personal Gmail or Yahoo addresses, uncleaned SignalHire CSV exports often carry mixed deliverability profiles.',
      'Running SignalHire email verification through Giggal.ai checks every row right before launch. Instead of relying on static database confidence marks from months ago, our verifier checks the live mail server for each target mailbox without sending a single message.',
    ],
    whyStaleOrRisky: [
      'Employees change roles every 18 to 24 months. A corporate inbox that looked healthy when SignalHire indexed the profile may already be deactivated and returning 550 user unknown bounces.',
      'SignalHire rows often export multiple addresses per contact, mixing corporate domains with personal webmail. Sending B2B cold outreach to personal consumer inboxes triggers higher spam complaint rates.',
      'Mid-market and enterprise recruiting prospects sit heavily behind Google Workspace and Microsoft 365 catch-all servers plus gateways such as Proofpoint and Mimecast.',
    ],
    catchAllReality: [
      'Roughly 30% of corporate rows inside a typical SignalHire CSV export sit on catch-all (accept-all) domains where the company mail host accepts any username during an ordinary ping. Standard tools stop and stamp those rows as Risky or Unknown.',
      'Giggal.ai performs deep catch-all verification across SignalHire leads, turning vague Risky labels into plain Deliverable or Undeliverable answers at 98.5% accuracy on business lists.',
    ],
    exportSteps: [
      {
        stepTitle: 'Run search filters and reveal prospects in SignalHire',
        stepDetail: 'Build your candidate or buyer list in the SignalHire web app or browser extension and save contacts to a project list.',
      },
      {
        stepTitle: 'Download your SignalHire CSV export',
        stepDetail: 'Select your saved list, choose Export to CSV, and map separate columns for primary work email, secondary email, first name, and company domain.',
      },
      {
        stepTitle: 'Upload the CSV file to Giggal.ai (up to 50,000 rows)',
        stepDetail: 'Open the bulk email verifier in Giggal.ai, drop your SignalHire CSV or Excel file, and verify every address at 1 credit per row with catch-all resolution included.',
      },
      {
        stepTitle: 'Filter out Undeliverable, Disposable, and Role-based rows',
        stepDetail: 'Download the clean verified CSV, drop invalid and unwanted role addresses, and review personal webmail rows before sending.',
      },
      {
        stepTitle: 'Load clean SignalHire leads into your outreach sequencer',
        stepDetail: 'Import only Deliverable records into Smartlead, Woodpecker, HubSpot, or your ATS to keep cold bounce rates below 2%.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Verified Work Email',
        whatItMeans: 'Historical match plus basic mail check at reveal time.',
        bounceRisk: 'Low to Moderate (decays with job changes)',
        giggalAction: 'Re-verify live mailbox state and confirm catch-all delivery.',
      },
      {
        nativeStatus: 'Catch-All / Confidence Score',
        whatItMeans: 'Domain accepts any username; server cannot prove inbox exists.',
        bounceRisk: 'High (can trigger 10% to 25% bounces)',
        giggalAction: 'Resolve hidden mailbox validity cleanly to Deliverable or Undeliverable.',
      },
      {
        nativeStatus: 'Personal Email Column (Gmail/Yahoo)',
        whatItMeans: 'Personal consumer inbox captured from social profiles.',
        bounceRisk: 'Low bounce, High spam complaint hazard',
        giggalAction: 'Flag free_email = true so B2B teams segment work vs personal rows.',
      },
      {
        nativeStatus: 'Unverified / Pending',
        whatItMeans: 'Pattern-guessed format without server confirmation.',
        bounceRisk: 'Very High',
        giggalAction: 'Test live existence directly; refund credit if server returns Unknown.',
      },
    ],
    externalResources: [
      {
        title: 'SignalHire Official Platform & Search Overview',
        sourceName: 'SignalHire Official Website',
        kind: 'Official Docs',
        url: 'https://www.signalhire.com/',
        description: 'Official overview of SignalHire contact discovery, extension features, and team search workflows.',
      },
      {
        title: 'How to Find a Business Email Address with SignalHire',
        sourceName: 'YouTube (SignalHire Official)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=B33hIvgEch8',
        description: 'Official SignalHire YouTube walkthrough demonstrating contact extraction and email lookup inside the extension.',
      },
      ...SHARED_SENDER_DOCS,
    ],
    faqs: [
      {
        q: 'Why should I run SignalHire email verification before sending cold outreach?',
        a: 'SignalHire stores historical contact reveals and predicted patterns from web profiles. When people switch jobs or companies re-configure domains, older SignalHire leads turn into hard bounces. Running live SignalHire email verification in Giggal.ai catches dead inboxes before they hurt your domain reputation.',
      },
      {
        q: 'How does Giggal.ai verify SignalHire catch-all email addresses?',
        a: 'Around 30% of corporate leads in a SignalHire CSV export sit on catch-all domains that tell basic checkers yes for every address. Giggal.ai runs deep catch-all verification to check whether each target mailbox exists, achieving 98.5% accuracy on business lists.',
      },
      {
        q: 'Does SignalHire CSV export include personal Gmail or Yahoo addresses?',
        a: 'Yes. Recruiting and social profiles inside SignalHire often include both a work email and a personal webmail inbox. Giggal.ai sets a free_email flag on consumer domains so B2B sales teams can separate corporate addresses from personal accounts easily.',
      },
      {
        q: 'Can I upload a multi-column SignalHire CSV directly to Giggal.ai?',
        a: 'Yes. Upload your SignalHire CSV or Excel file up to 50,000 rows per file without deleting other columns. Giggal.ai preserves your original columns and appends status and catch-all flags to the downloaded CSV.',
      },
      {
        q: 'How do credits and Unknown refunds work when cleaning SignalHire leads?',
        a: 'Every check costs a flat 1 credit per email with catch-all and Secure Email Gateway verification included. If a mail server defers verification with temporary greylisting and returns Unknown, Giggal.ai refunds that credit automatically.',
      },
      {
        q: 'What bounce rate should I aim for after SignalHire email verification?',
        a: 'Cleaned lists verified with Giggal.ai typically bounce under 3%. For strict cold sales campaigns on Google Workspace or Microsoft 365, remove all Undeliverable and unwanted Role-based rows so bounces stay under 2%.',
      },
      {
        q: 'Can I verify SignalHire leads automatically via Zapier, n8n, or REST API?',
        a: 'Yes. You can connect Giggal.ai through our REST API, official Zapier and n8n nodes, Clay API workflows, or MCP integrations so every exported SignalHire contact gets verified before entering HubSpot, Smartlead, or Woodpecker.',
      },
      {
        q: 'How many free credits can I use to test my SignalHire export?',
        a: 'New accounts receive 1,000 free credits on signup with no card needed, and credits never expire. You can test your first 1,000 SignalHire contacts right away.',
      },
    ],
  },
  {
    slug: 'skrapp',
    name: 'Skrapp.io',
    shortName: 'Skrapp.io Verification',
    tagline: 'LinkedIn & Domain Email Finder',
    focusTag: 'Catch-All Filter & Export Check',
    defaultCatchAllRate: 30,
    heroTitlePrefix: 'Skrapp.io email verification for',
    heroTitleAccent: 'safe catch-all cold outreach',
    heroSummary:
      'Skrapp.io CSV exports bundle Valid and Catch-all statuses together by default. Verify Skrapp leads in Giggal.ai to resolve catch-all ambiguity at 98.5% accuracy and keep campaign bounces under 2%.',
    metaTitle: 'Skrapp.io Email Verification | Verify Skrapp Catch-All CSVs | Giggal.ai',
    metaDescription:
      'Clean and verify Skrapp.io email lists before launching cold email sequences. Turn Skrapp Catch-all and Unknown statuses into clear Deliverable or Undeliverable answers.',
    primaryKeyword: 'Skrapp.io email verification',
    secondaryKeywords: [
      'verify Skrapp emails',
      'Skrapp CSV export',
      'Skrapp catch-all check',
      'clean Skrapp leads',
    ],
    hazardSummary: 'Default export includes unverified Catch-all rows, pattern-matched formats, and Pending/Unknown tags.',
    dataMechanismOverview: [
      'Skrapp.io extracts decision-maker data from LinkedIn, Sales Navigator, and company domains using corporate naming pattern matching plus server checks. Its verifier marks addresses as Valid, Invalid, Catch-all, Pending, or Unknown.',
      'By default, Skrapp list downloads often check both Valid and Catch-all boxes together. Pushing raw Skrapp CSV exports straight into a sequencer exposes your domain reputation to unverified accept-all mailboxes.',
    ],
    whyStaleOrRisky: [
      'Domain mail servers marked Catch-all respond yes to every address guess. Skrapp cannot distinguish a real executive inbox from a non-existent format behind that catch-all gate.',
      'Pattern guesses across large mid-market firms fail when specific employees use middle initials, hyphens, or alternate subsidiary domains.',
      'Large list exports occasionally contain Pending or Unknown rows that timed out during rapid bulk scraping.',
    ],
    catchAllReality: [
      'Instead of deleting 30% to 40% of your Skrapp leads just because they show Catch-all or Unknown, upload the full CSV to Giggal.ai.',
      'Our verification resolves catch-all mailboxes at 98.5% accuracy on business lists, keeping the valid decision-makers other verifiers discard while removing every dead inbox.',
    ],
    exportSteps: [
      {
        stepTitle: 'Open your lead list inside Skrapp.io',
        stepDetail: 'Open your saved LinkedIn or Domain Search list inside the Skrapp dashboard once extraction finishes.',
      },
      {
        stepTitle: 'Export your Skrapp CSV or Excel file',
        stepDetail: 'Click Download / Export List and export rows (you can keep Catch-all and Unknown rows in the CSV so Giggal.ai can rescue valid prospects).',
      },
      {
        stepTitle: 'Upload the Skrapp CSV export into Giggal.ai',
        stepDetail: 'Drop files up to 50,000 rows into Giggal.ai. Each check runs deep mailbox and catch-all resolution for 1 credit per row.',
      },
      {
        stepTitle: 'Inspect resolved Catch-all and Pending rows',
        stepDetail: 'See clear Deliverable vs Undeliverable status across previously flagged Catch-all rows plus role_account flags.',
      },
      {
        stepTitle: 'Sync clean leads into HubSpot, Smartlead, or Lemlist',
        stepDetail: 'Import only Deliverable rows to achieve higher reply volume without risking domain blocks.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Valid',
        whatItMeans: 'Server answered positively during Skrapp lookup.',
        bounceRisk: 'Low (still check older saved lists)',
        giggalAction: 'Double-check live inbox status and remove any stale departures.',
      },
      {
        nativeStatus: 'Catch-all',
        whatItMeans: 'Server accepts all emails; mailbox existence is unconfirmed.',
        bounceRisk: 'High if sent blindly',
        giggalAction: 'Resolve hidden catch-all status to Deliverable or Undeliverable.',
      },
      {
        nativeStatus: 'Pending / Unknown',
        whatItMeans: 'Timeout or temporary block paused lookup during bulk scrape.',
        bounceRisk: 'Unpredictable',
        giggalAction: 'Run dedicated check with automatic credit refund if still Unknown.',
      },
      {
        nativeStatus: 'Invalid',
        whatItMeans: 'Malformed string, missing MX, or dead mailbox.',
        bounceRisk: 'Immediate Hard Bounce',
        giggalAction: 'Exclude before export or filter out cleanly.',
      },
    ],
    externalResources: [
      {
        title: 'Skrapp.io Email Search & Integrated Verification Guide',
        sourceName: 'Skrapp.io Help Center',
        kind: 'Official Docs',
        url: 'https://support.skrapp.io/hc/en-us/articles/360019198398-Email-Search-Integrated-Email-Verification',
        description: 'Official Skrapp support documentation explaining Valid, Invalid, Catch-all, and Unknown statuses.',
      },
      {
        title: 'How to Download a Single Lead List from Skrapp.io',
        sourceName: 'Skrapp.io Help Center',
        kind: 'Official Docs',
        url: 'https://support.skrapp.io/hc/en-us/articles/34134870963857-Download-a-Single-List',
        description: 'Official instructions for filtering verification statuses and exporting clean CSV/Excel spreadsheets from Skrapp.',
      },
      {
        title: 'Skrapp.io Onboarding Guide: Find, Verify & Export Leads',
        sourceName: 'YouTube (Skrapp Official)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=8tI3YWJjwWQ',
        description: 'Official Skrapp YouTube walkthrough demonstrating Sales Navigator list extraction, verification filtering, and CSV export.',
      },
      ...SHARED_SENDER_DOCS,
    ],
    faqs: [
      {
        q: 'Why do Skrapp Catch-all emails bounce even when verified?',
        a: 'Official Skrapp documentation explains that Catch-all servers accept every incoming address during a basic probe. Because the server never rejects fake names upfront, Skrapp cannot tell whether a specific inbox exists. Sending cold campaigns directly to unfiltered Catch-all exports often spikes bounce rates past 5% to 15%.',
      },
      {
        q: 'Should I export Catch-all rows from Skrapp.io or leave them out?',
        a: 'Include them in your Skrapp CSV export and upload that file to Giggal.ai. Because Giggal.ai checks catch-all mailboxes at 98.5% accuracy, you recover the valid buyers hidden inside Skrapp Catch-all buckets without absorbing the dead bounces.',
      },
      {
        q: 'What does Pending or Unknown mean in a Skrapp CSV export?',
        a: 'During large bulk scrapes, target servers occasionally rate-limit probes or defer answers. Giggal.ai re-tests those addresses cleanly and automatically refunds credits for any row that stays Unknown due to strict greylisting.',
      },
      {
        q: 'How many Skrapp leads can I clean in one file on Giggal.ai?',
        a: 'Upload up to 50,000 rows per CSV or Excel file. Split larger archives into batches and download clean CSV outputs with all original Skrapp columns intact.',
      },
      {
        q: 'Does Giggal.ai flag role accounts like info@ or sales@ pulled by Skrapp domain searches?',
        a: 'Yes. Skrapp domain searches sometimes pull shared departmental mailboxes. Giggal.ai marks every row with role_account and disposable flags so outreach teams keep only direct decision-maker emails.',
      },
      {
        q: 'Can I connect Skrapp exports to my sequencer automatically?',
        a: 'Yes. Use Giggal.ai Zapier, n8n, REST API, or Clay API workflows to verify Skrapp leads automatically before syncing into Woodpecker, Smartlead, or HubSpot.',
      },
      {
        q: 'How accurate is Giggal.ai compared to Skrapp built-in checks?',
        a: 'Giggal.ai achieves 98.5% accuracy on standard business lists and resolves both catch-all domains and enterprise Secure Email Gateways such as Proofpoint and Mimecast.',
      },
      {
        q: 'Can I test my Skrapp list for free first?',
        a: 'Yes. Every new Giggal.ai signup gets 1,000 free credits with no card required, and credits never expire.',
      },
    ],
  },
  {
    slug: 'evaboot',
    name: 'Evaboot',
    shortName: 'Evaboot Verification',
    tagline: 'LinkedIn Sales Navigator Scraper & Cleaner',
    focusTag: 'Resolving Evaboot Riskier Catch-Alls',
    defaultCatchAllRate: 40,
    heroTitlePrefix: 'Evaboot email verification for',
    heroTitleAccent: 'recovering Riskier Sales Navigator leads',
    heroSummary:
      'Evaboot labels catch-all contacts as Riskier (~83% deliverability) and exports them alongside Safe leads without pre-filtering. Verify Evaboot CSVs in Giggal.ai to resolve Riskier catch-alls at 98.5% accuracy.',
    metaTitle: 'Evaboot Email Verification | Verify Evaboot Riskier Catch-Alls | Giggal.ai',
    metaDescription:
      'Clean and verify Evaboot Sales Navigator CSV exports. Resolve Riskier catch-all labels into Deliverable or Undeliverable answers at 98.5% accuracy and keep bounces under 2%.',
    primaryKeyword: 'Evaboot email verification',
    secondaryKeywords: [
      'verify Evaboot emails',
      'Evaboot Riskier catch-all',
      'Evaboot CSV export',
      'clean Evaboot leads',
    ],
    hazardSummary: 'Riskier catch-all bucket averages ~83% deliverability (up to 25% bounce exposure); no pre-download filter.',
    dataMechanismOverview: [
      'Evaboot extracts and cleans Sales Navigator search results, formats company names, and runs an email finder and verifier. As documented on the Evaboot Help Center, verified rows split into Safe (~97% estimated deliverability) and Riskier (catch-all servers at ~83% deliverability).',
      'Because Evaboot does not allow filtering out Riskier catch-all emails prior to CSV download, every export mixes Safe prospects with higher-risk catch-all addresses that can damage cold sending domains if uploaded unfiltered.',
    ],
    whyStaleOrRisky: [
      'According to Evaboot documentation, Riskier emails carry 0% to 25% bounce risk because the corporate catch-all server accepts every pattern check without confirming the individual inbox.',
      'Deleting every Riskier row in Excel throws away roughly a third or more of your hard-earned Sales Navigator search results.',
      'Sales Navigator profiles include enterprise executives behind Mimecast, Proofpoint, and Barracuda gateways where basic verifiers leave leads unresolved.',
    ],
    catchAllReality: [
      'Instead of discarding your entire Evaboot Riskier column, upload your downloaded Evaboot CSV straight into Giggal.ai.',
      'Our deep catch-all verification tests each Riskier address against the live corporate host, rescuing valid buyers at 98.5% accuracy while pruning real dead emails before your first email sends.',
    ],
    exportSteps: [
      {
        stepTitle: 'Extract and clean your Sales Navigator list in Evaboot',
        stepDetail: 'Run the Evaboot Chrome extension on your LinkedIn Sales Navigator search and trigger Find & Verify Emails.',
      },
      {
        stepTitle: 'Download the Evaboot CSV export (Safe + Riskier)',
        stepDetail: 'Download the complete Evaboot spreadsheet containing Email Status, Prospect details, and LinkedIn URL columns.',
      },
      {
        stepTitle: 'Upload the Evaboot CSV to Giggal.ai',
        stepDetail: 'Upload all rows (or isolate only Riskier rows for fast targeted cleaning) up to 50,000 rows per file.',
      },
      {
        stepTitle: 'Check Deliverable vs Undeliverable answers on Riskier leads',
        stepDetail: 'Giggal.ai turns Evaboot Riskier tags into plain Deliverable or Undeliverable results, recovering valid B2B prospects safely.',
      },
      {
        stepTitle: 'Push verified contacts into Smartlead, Instantly, or HubSpot',
        stepDetail: 'Load clean Deliverable rows into your cold outbound tool with typical cleaned bounce rates well under 2% to 3%.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Safe',
        whatItMeans: 'Direct mail server confirmation (~97% deliverability per Evaboot docs).',
        bounceRisk: 'Low (~3%)',
        giggalAction: 'Fast check confirms live mailbox status without job-decay surprises.',
      },
      {
        nativeStatus: 'Riskier (Catch-All)',
        whatItMeans: 'Domain accepts any username; Evaboot cites ~83% deliverability (up to 25% bounce risk).',
        bounceRisk: 'High for cold outreach',
        giggalAction: 'Resolve hidden catch-all mailboxes at 98.5% accuracy into Deliverable vs Undeliverable.',
      },
      {
        nativeStatus: 'No Email Found',
        whatItMeans: 'Pattern lookup returned zero usable formats.',
        bounceRisk: 'N/A',
        giggalAction: 'Skip or run secondary domain lookup without wasting credits.',
      },
    ],
    externalResources: [
      {
        title: 'Evaboot Safe vs Riskier Emails Explained',
        sourceName: 'Evaboot Help Center',
        kind: 'Official Docs',
        url: 'https://help.evaboot.com/public/email-finder-verifier/what-is-the-difference-between-safe-riskier-emails/',
        description: 'Official Evaboot documentation explaining Safe (~97%) vs Riskier catch-all (~83%) emails and export filtering rules.',
      },
      {
        title: 'How Does the Evaboot Email Verifier Work?',
        sourceName: 'Evaboot Help Center',
        kind: 'Official Docs',
        url: 'https://help.evaboot.com/public/email-finder-verifier/how-does-the-email-verifier-work/',
        description: 'Breakdown of syntax, MX record, domain validation, and catch-all probing inside Evaboot.',
      },
      {
        title: 'Fixing Broken Evaboot CSV Files in Excel and Google Sheets',
        sourceName: 'Evaboot Help Center',
        kind: 'Official Docs',
        url: 'https://help.evaboot.com/public/bug-fixing/broken-csv-file-how-to-fix-that/',
        description: 'Official Evaboot troubleshooting guide for semicolon vs comma delimiters when opening Sales Navigator CSVs.',
      },
      {
        title: 'How To Export Leads From LinkedIn Sales Navigator To Excel (Evaboot)',
        sourceName: 'YouTube (JB - Evaboot Official)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=Q8cWRGggHjM',
        description: 'Official video guide by Evaboot co-founder JB Jezequel walking through Sales Navigator scraping, cleaning, and CSV exports.',
      },
      ...SHARED_SENDER_DOCS,
    ],
    faqs: [
      {
        q: 'Why does Evaboot mark so many Sales Navigator emails as Riskier?',
        a: 'Official Evaboot documentation explains that Riskier emails belong to catch-all (accept-all) corporate domains that accept all mail checks without validating specific usernames. Evaboot reports roughly 83% average deliverability on Riskier rows, leaving up to 25% bounce risk on unfiltered lists.',
      },
      {
        q: 'How can I recover valid buyers from Evaboot Riskier exports safely?',
        a: 'Instead of deleting your entire Riskier column or damaging your sending domain, upload the Evaboot CSV to Giggal.ai. Our deep catch-all verification checks the actual mailbox behind accept-all domains at 98.5% accuracy and separates real Deliverable buyers from dead addresses.',
      },
      {
        q: 'Can I filter out Evaboot Riskier emails inside Evaboot before downloading?',
        a: 'Evaboot Help Center confirms that Evaboot exports all found rows together with a status column and does not filter out Riskier emails prior to CSV download. You either filter in Excel or verify the Riskier segment inside Giggal.ai.',
      },
      {
        q: 'How many credits does Giggal.ai charge to verify an Evaboot CSV?',
        a: 'Verification costs 1 credit per email across all checks, including catch-all and Secure Email Gateway verification. You can upload just your Riskier column or the full spreadsheet (up to 50,000 rows per file).',
      },
      {
        q: 'What if Evaboot CSV columns look scrambled in Excel?',
        a: 'Evaboot documents UTF-8 comma encoding nuances in Excel. You can upload raw Evaboot CSV exports straight into Giggal.ai without reformatting, and Giggal.ai downloads a clean standard UTF-8 CSV ready for Smartlead, Instantly, or HubSpot.',
      },
      {
        q: 'Does Giggal.ai support Proofpoint and Mimecast enterprise accounts from Sales Navigator?',
        a: 'Yes. Enterprise Sales Navigator searches regularly hit companies running Proofpoint, Mimecast, Barracuda, or Cisco IronPort. Giggal.ai supports 12 Secure Email Gateways directly.',
      },
      {
        q: 'Are Unknown results refunded on Evaboot exports?',
        a: 'Yes. If an individual mail host returns a temporary greylisting deferral marked Unknown, Giggal.ai refunds that credit automatically.',
      },
      {
        q: 'Do I get free credits to test my Evaboot export first?',
        a: 'Every new Giggal.ai account starts with 1,000 free credits (no card needed) and credits never expire.',
      },
    ],
  },
  {
    slug: 'contactout',
    name: 'ContactOut',
    shortName: 'ContactOut Verification',
    tagline: 'LinkedIn Extension & B2B Search Portal',
    focusTag: 'Extension vs API Variance & SEG Checks',
    defaultCatchAllRate: 30,
    heroTitlePrefix: 'ContactOut email verification for',
    heroTitleAccent: 'clean enterprise B2B outreach',
    heroSummary:
      'ContactOut exports combine work emails, personal webmail, and catch-all enterprise domains. Verify ContactOut CSVs with 98.5% accuracy, clear Security Gateways, and keep cold bounce rates under 2%.',
    metaTitle: 'ContactOut Email Verification | Verify ContactOut CSV Lists | Giggal.ai',
    metaDescription:
      'Verify ContactOut email exports before sending outreach. Separate personal vs corporate addresses, resolve catch-all and Proofpoint/Mimecast domains at 98.5% accuracy.',
    primaryKeyword: 'ContactOut email verification',
    secondaryKeywords: [
      'verify ContactOut emails',
      'ContactOut CSV export',
      'clean ContactOut leads',
      'ContactOut catch-all check',
    ],
    hazardSummary: 'Extension vs bulk data sync variance, mixed corporate/personal addresses, and enterprise catch-alls.',
    dataMechanismOverview: [
      'ContactOut collects corporate emails, personal addresses, and phone numbers across LinkedIn and its web search portal. Teams save prospects into lists and export CSVs directly or sync into CRMs.',
      'As ContactOut support notes in its Freshdesk knowledge base, browser extension reveals and bulk/API exports can show sync discrepancies across cached profiles, and high-value enterprise leads frequently sit on catch-all domains behind Secure Email Gateways.',
    ],
    whyStaleOrRisky: [
      'Enterprise technology, consulting, and financial contacts retrieved by ContactOut commonly use catch-all routing or security appliances such as Proofpoint and Mimecast.',
      'Recruiting-focused ContactOut lists mix personal webmail domains with work accounts inside multi-email exports.',
      'Cached profile entries exported in bulk can include employees who recently left the company.',
    ],
    catchAllReality: [
      'Passing ContactOut CSV files through Giggal.ai removes stale bounces before your outbound team hits send, protecting primary domain reputation.',
      'Giggal.ai resolves catch-all mailboxes at 98.5% accuracy and detects 12 Secure Email Gateways cleanly instead of abandoning unresolved rows as Unknown.',
    ],
    exportSteps: [
      {
        stepTitle: 'Build your prospect list in ContactOut',
        stepDetail: 'Save LinkedIn profiles via the ContactOut Chrome extension or search portal into a dedicated folder.',
      },
      {
        stepTitle: 'Export ContactOut leads as a CSV spreadsheet',
        stepDetail: 'Open Lists inside ContactOut, choose your folder, and trigger Export to CSV with work and secondary email columns.',
      },
      {
        stepTitle: 'Upload the ContactOut CSV to Giggal.ai',
        stepDetail: 'Load up to 50,000 rows per file into Giggal.ai. Our engine inspects every domain MX record and live mailbox.',
      },
      {
        stepTitle: 'Separate corporate vs personal and prune dead rows',
        stepDetail: 'Use Giggal.ai Deliverable status alongside free_email and role_account flags to prepare a clean campaign file.',
      },
      {
        stepTitle: 'Launch outreach safely across sequencers',
        stepDetail: 'Push clean Deliverable leads into Saleshandy, Lemlist, Woodpecker, or HubSpot while keeping bounces below 2%.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Work Email (Extension / Portal)',
        whatItMeans: 'Primary corporate email matched by ContactOut lookup engine.',
        bounceRisk: 'Moderate on cached profiles',
        giggalAction: 'Live mailbox check validates active status and catch-all inbox existence.',
      },
      {
        nativeStatus: 'Catch-All Corporate Domain',
        whatItMeans: 'Target enterprise domain accepts all usernames without rejection.',
        bounceRisk: 'High without secondary check',
        giggalAction: 'Resolve catch-all status cleanly to Deliverable or Undeliverable.',
      },
      {
        nativeStatus: 'Personal Email (Gmail / Hotmail)',
        whatItMeans: 'Consumer mailbox gathered for candidate recruiting outreach.',
        bounceRisk: 'High spam risk in B2B sales',
        giggalAction: 'Flagged via free_email so B2B teams exclude consumer inboxes.',
      },
      {
        nativeStatus: 'Extension vs Bulk Variance',
        whatItMeans: 'API/CSV export lags recent profile edits noted by ContactOut support.',
        bounceRisk: 'Moderate',
        giggalAction: 'Live verification at export time ensures current deliverability.',
      },
    ],
    externalResources: [
      {
        title: 'ContactOut Official Platform & Search Overview',
        sourceName: 'ContactOut Official Website',
        kind: 'Official Docs',
        url: 'https://contactout.com/',
        description: 'Official overview of ContactOut email finder, search portal, and LinkedIn extension workflows.',
      },
      {
        title: 'Data Variance Between ContactOut Extension and Bulk/API',
        sourceName: 'ContactOut Support (Freshdesk)',
        kind: 'Official Docs',
        url: 'https://contactout.freshdesk.com/support/solutions/articles/70000654467-data-discrepancy-between-contactout-chrome-extension-and-api',
        description: 'Official ContactOut support note explaining why extension reveals and bulk/API outputs can show differing email sets.',
      },
      {
        title: 'ContactOut Tutorial: Find Verified Work Emails & Phone Numbers',
        sourceName: 'YouTube (Advert Asif)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=4qhIUvxwfzs',
        description: 'Step-by-step video walkthrough demonstrating ContactOut LinkedIn list saving and contact exporting.',
      },
      ...SHARED_SENDER_DOCS,
    ],
    faqs: [
      {
        q: 'Why run ContactOut email verification through Giggal.ai before sending campaigns?',
        a: 'ContactOut lists often mix live corporate emails, personal webmail domains, cached stale profiles, and enterprise catch-all addresses. Running ContactOut email verification in Giggal.ai confirms real mailbox reachability right before you import leads into a cold sender.',
      },
      {
        q: 'How does Giggal.ai handle Proofpoint and Mimecast gateways in ContactOut exports?',
        a: 'Enterprise contacts sourced via ContactOut regularly use Secure Email Gateways such as Proofpoint, Mimecast, Barracuda, and Cisco IronPort. Standard verifiers stall and return Unknown; Giggal.ai resolves 12 major gateways cleanly.',
      },
      {
        q: 'Can Giggal.ai separate personal Gmail/Yahoo addresses from ContactOut CSV exports?',
        a: 'Yes. Every verified row carries a free_email attribute flag so sales teams running B2B outreach can exclude personal consumer inboxes with a single filter.',
      },
      {
        q: 'Does Giggal.ai modify my existing ContactOut CSV columns?',
        a: 'No. All original ContactOut columns stay untouched in your exported spreadsheet, with Giggal verification results and attribute flags added cleanly.',
      },
      {
        q: 'What is the maximum file size when uploading ContactOut exports?',
        a: 'Upload CSV or Excel files containing up to 50,000 addresses per upload, or verify single addresses directly through the REST API and Zapier/n8n.',
      },
      {
        q: 'Are Unknown checks refunded when verifying ContactOut lists?',
        a: 'Yes. Credits for any address returning Unknown due to temporary mail server greylisting are refunded automatically.',
      },
      {
        q: 'How accurate is Giggal.ai on ContactOut catch-all leads?',
        a: 'Giggal.ai achieves 98.5% accuracy across business email lists including catch-all domains, keeping typical cleaned campaign bounce rates below 3% (aiming under 2% for cold send).',
      },
      {
        q: 'How many free credits can I test on my first ContactOut list?',
        a: 'New accounts receive 1,000 free credits on signup with no card needed, and credits never expire.',
      },
    ],
  },
  {
    slug: 'getprospect',
    name: 'GetProspect',
    shortName: 'GetProspect Verification',
    tagline: 'B2B Email Finder & Workspace Verifier',
    focusTag: 'Accept-All & Database Status Audits',
    defaultCatchAllRate: 30,
    heroTitlePrefix: 'GetProspect email verification for',
    heroTitleAccent: 'resolving Accept-all exports accurately',
    heroSummary:
      'GetProspect saved database tables omit status labels while its verifier leaves Accept-all emails unresolved. Verify GetProspect CSV exports at 98.5% accuracy and keep cold bounce rates below 2%.',
    metaTitle: 'GetProspect Email Verification | Clean GetProspect CSV Exports | Giggal.ai',
    metaDescription:
      'Verify GetProspect email lists before cold outreach. Resolve Accept-all and Unknown statuses at 98.5% accuracy, keep credits safe with Unknown refunds, and get 1,000 free credits.',
    primaryKeyword: 'GetProspect email verification',
    secondaryKeywords: [
      'verify GetProspect emails',
      'GetProspect CSV export',
      'GetProspect Accept-all',
      'clean GetProspect list',
    ],
    hazardSummary: 'Saved database exports hide status metadata; bulk Accept-all rows remain unresolved yet bill credits.',
    dataMechanismOverview: [
      'GetProspect provides a Chrome extension, B2B contact database, and workspace verifier categorizing checks into Valid, Invalid, Accept-all, and Unknown. Official GetProspect docs explain that contacts exported straight from the B2B database do not include a live verification status column because they rely on prior filtering.',
      'Meanwhile, custom CSV checks classify catch-all servers as Accept-all without resolving the true underlying inbox, yet still deduct balance for Accept-all and Invalid rows.',
    ],
    whyStaleOrRisky: [
      'Saved database leads without live re-verification carry job-change staleness from the date GetProspect last indexed the prospect.',
      'Accept-all (catch-all) domains pass basic server probes because the mail exchanger responds yes to every prefix.',
      'Sending cold campaigns to unverified Accept-all rows triggers silent hard bounces days after send or drags bounce metrics past Google and Yahoo thresholds.',
    ],
    catchAllReality: [
      'Giggal.ai bridges both gaps for GetProspect users: re-verify previously saved database leads live before send, and resolve Accept-all rows into plain Deliverable or Undeliverable answers at 98.5% accuracy.',
      'Even better, Giggal.ai refunds Unknown results automatically and gives 1,000 free credits with zero expiry on signup.',
    ],
    exportSteps: [
      {
        stepTitle: 'Select your saved list inside GetProspect People or Lists',
        stepDetail: 'Filter your leads inside GetProspect and choose either All contacts or Contacts with valid email.',
      },
      {
        stepTitle: 'Download your GetProspect CSV or XLSX file',
        stepDetail: 'Click Export inside the list toolbar, select your columns, and download the spreadsheet.',
      },
      {
        stepTitle: 'Upload the GetProspect export into Giggal.ai',
        stepDetail: 'Upload CSV or Excel lists up to 50,000 rows per file to test live mailbox delivery and resolve Accept-all domains.',
      },
      {
        stepTitle: 'Remove Undeliverable and unwanted Role-based contacts',
        stepDetail: 'Download the clean result CSV keeping verified Deliverable addresses and recovered catch-all prospects.',
      },
      {
        stepTitle: 'Import into your cold email platform',
        stepDetail: 'Load your scrubbed GetProspect list into QuickMail, Woodpecker, Mailmeteor, or HubSpot with bounce protection.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Valid',
        whatItMeans: 'Mail server confirmed the mailbox during GetProspect check.',
        bounceRisk: 'Low (increases over 30 to 90 days)',
        giggalAction: 'Confirm mailbox remains active right at campaign launch.',
      },
      {
        nativeStatus: 'Accept-all (Catch-all)',
        whatItMeans: 'Domain accepts any address; billed in GetProspect verifier without definitive inbox answer.',
        bounceRisk: 'High if emailed unfiltered',
        giggalAction: 'Resolve hidden catch-all status cleanly to Deliverable or Undeliverable.',
      },
      {
        nativeStatus: 'Database Export (No Status Col)',
        whatItMeans: 'Pre-indexed database pull lacking live per-send verification stamp.',
        bounceRisk: 'Moderate (job-change decay)',
        giggalAction: 'Verify live right before sequence launch to catch departures.',
      },
      {
        nativeStatus: 'Unknown / Invalid',
        whatItMeans: 'Unresponsive server or confirmed bad mailbox.',
        bounceRisk: 'High / Severe',
        giggalAction: 'Prune Invalid rows immediately; Giggal refunds Unknown credits.',
      },
    ],
    externalResources: [
      {
        title: 'GetProspect Email Verification Statuses & Billing Rules',
        sourceName: 'GetProspect Help Center',
        kind: 'Official Docs',
        url: 'https://getprospect.com/help-center/enrichment-and-verification/verification-statuses',
        description: 'Official GetProspect documentation defining Valid, Invalid, Accept-all, Unknown, and saved database status behavior.',
      },
      {
        title: 'How to Export People and Companies from GetProspect to CSV/Excel',
        sourceName: 'GetProspect Help Center',
        kind: 'Official Docs',
        url: 'https://getprospect.com/help-center/integrations-and-api/export',
        description: 'Official GetProspect step-by-step instructions for exporting contacts, selecting columns, and choosing CSV formats.',
      },
      ...SHARED_SENDER_DOCS,
    ],
    faqs: [
      {
        q: 'Why does my GetProspect CSV export lack a verification status column?',
        a: 'According to GetProspect Help Center, leads exported directly from its B2B database rely on historical filtering and omit a per-row verification column unless passed through a separate verifier. Re-verifying those contacts in Giggal.ai confirms live deliverability right before you mail them.',
      },
      {
        q: 'How does Giggal.ai handle GetProspect Accept-all addresses?',
        a: 'Standard checks stop at Accept-all when a domain responds yes to every probe. Giggal.ai verifies whether each specific mailbox exists behind the Accept-all domain at 98.5% accuracy, giving you clear Deliverable or Undeliverable answers.',
      },
      {
        q: 'Are credits charged for Unknown results in Giggal.ai?',
        a: 'No. Every check costs 1 credit including catch-all checks, and any address returning Unknown due to temporary greylisting gets refunded automatically.',
      },
      {
        q: 'Can I upload GetProspect XLSX files directly without converting to CSV?',
        a: 'Yes. Giggal.ai supports both CSV and Excel spreadsheets up to 50,000 rows per batch and exports clean CSV results.',
      },
      {
        q: 'Does Giggal.ai detect role accounts inside GetProspect company searches?',
        a: 'Yes. Company exports sometimes surface shared addresses like info@ or sales@. Giggal.ai flags role_account rows cleanly so sales reps keep direct buyer emails.',
      },
      {
        q: 'Can we automate GetProspect list verification via API or Zapier?',
        a: 'Yes. Connect Giggal.ai using our REST API, Zapier, n8n, Clay API, or MCP integrations before feeding leads to your sequencer.',
      },
      {
        q: 'What bounce rate should cleaned GetProspect lists achieve?',
        a: 'Verified lists generally bounce under 3%, and removing Undeliverable and unwanted Role-based addresses helps keep cold outbound hard bounces below 2%.',
      },
      {
        q: 'How many free credits are included to test GetProspect leads?',
        a: 'New accounts receive 1,000 free credits on signup (no card needed) with zero expiration.',
      },
    ],
  },
  {
    slug: 'rocketreach',
    name: 'RocketReach',
    shortName: 'RocketReach Verification',
    tagline: 'Waterfall Contact Discovery & Executive Search',
    focusTag: 'Data Decay, Grades & Catch-All Audits',
    defaultCatchAllRate: 40,
    heroTitlePrefix: 'RocketReach email verification for',
    heroTitleAccent: 'bounce-free executive outreach',
    heroSummary:
      'RocketReach waterfall lookups surface corporate, personal, and executive aliases across large companies. Verify RocketReach CSV exports at 98.5% accuracy, clear Security Gateways, and keep cold bounces below 2%.',
    metaTitle: 'RocketReach Email Verification | Clean RocketReach CSVs | Giggal.ai',
    metaDescription:
      'Verify RocketReach CSV exports before launching outreach. Clean stale lookups, resolve corporate catch-all domains and Proofpoint/Mimecast gateways at 98.5% accuracy.',
    primaryKeyword: 'RocketReach email verification',
    secondaryKeywords: [
      'verify RocketReach emails',
      'RocketReach CSV export',
      'clean RocketReach list',
      'RocketReach catch-all check',
    ],
    hazardSummary: 'Aged profile lookups, multi-grade aliases, and enterprise catch-all or SEG domains.',
    dataMechanismOverview: [
      'RocketReach compiles executive profiles across public records and directory sources, returning graded work and personal emails. After revealing profiles into My Contacts, teams export CSV sheets into outreach tools.',
      'Because corporate executives switch employers, companies change MX routing, and enterprise domains enforce catch-all policies alongside Mimecast or Proofpoint gateways, unverified RocketReach exports often bounce when sent directly.',
    ],
    whyStaleOrRisky: [
      'Even pre-graded lookups decay over 30 to 90 days as executives depart or companies merge email domains.',
      'Enterprise buyers inside RocketReach disproportionately sit behind Google Workspace / Microsoft 365 catch-alls and Secure Email Gateways.',
      'Revealed contact records frequently bundle personal emails alongside corporate addresses inside exported CSV files.',
    ],
    catchAllReality: [
      'Standard verifiers mark half of an enterprise RocketReach list as Risky or Unknown because of catch-all policies and perimeter mail gateways.',
      'Giggal.ai resolves catch-all mailboxes and 12 Secure Email Gateways at 98.5% accuracy on business lists, saving valid executive targets while preventing hard bounces.',
    ],
    exportSteps: [
      {
        stepTitle: 'Search and add contacts to My Contacts in RocketReach',
        stepDetail: 'Run people or company filters inside RocketReach and reveal emails into your saved My Contacts list.',
      },
      {
        stepTitle: 'Export RocketReach contacts to CSV',
        stepDetail: 'Open My Contacts, select your target prospects, click Export, and download your CSV spreadsheet.',
      },
      {
        stepTitle: 'Upload the RocketReach CSV to Giggal.ai',
        stepDetail: 'Drop files up to 50,000 rows into Giggal.ai for real-time mailbox verification across all work and catch-all emails.',
      },
      {
        stepTitle: 'Prune Undeliverable, Disposable, and unwanted Role/Personal rows',
        stepDetail: 'Filter the verified CSV export to keep only Deliverable corporate emails before launching cold campaigns.',
      },
      {
        stepTitle: 'Send clean campaigns through Smartlead, Outreach, or HubSpot',
        stepDetail: 'Maintain high inbox placement and keep hard bounce rates below 2% across sending domains.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Verified / Recommended Grade',
        whatItMeans: 'Primary lookup matched domain format and recent validation signal.',
        bounceRisk: 'Low to Moderate (decays over time)',
        giggalAction: 'Live verification confirms inbox still accepts mail today.',
      },
      {
        nativeStatus: 'Catch-All / Accept-All',
        whatItMeans: 'Enterprise mail server accepts all addresses indiscriminately.',
        bounceRisk: 'High on uncleaned enterprise sends',
        giggalAction: 'Deep verification determines Deliverable vs Undeliverable at 98.5% accuracy.',
      },
      {
        nativeStatus: 'SEG-Protected Domain',
        whatItMeans: 'Target enterprise uses Proofpoint, Mimecast, or Barracuda edge filters.',
        bounceRisk: 'High (basic checkers return Unknown)',
        giggalAction: 'Direct SEG handling isolates valid vs inactive corporate mailboxes.',
      },
      {
        nativeStatus: 'Personal Webmail Reveal',
        whatItMeans: 'Consumer Gmail/Outlook inbox alongside work history.',
        bounceRisk: 'Spam complaint risk in cold B2B outreach',
        giggalAction: 'Flagged cleanly via free_email attribute for easy exclusion.',
      },
    ],
    externalResources: [
      {
        title: 'RocketReach Official Platform & Search Documentation',
        sourceName: 'RocketReach Official Website',
        kind: 'Official Docs',
        url: 'https://rocketreach.co/',
        description: 'Official RocketReach site covering executive lookups, contact lists, and CRM exports.',
      },
      {
        title: 'What are Lookups and Exports in RocketReach?',
        sourceName: 'YouTube (RocketReach Official)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=5Ekj4VEkwn8',
        description: 'Official RocketReach video explaining how contact lookups, saved lists, and CSV exports operate.',
      },
      ...SHARED_SENDER_DOCS,
    ],
    faqs: [
      {
        q: 'Why do graded emails in RocketReach still need external verification?',
        a: 'Executive turnover and domain changes cause cached profile lookups to go stale quickly. Running RocketReach email verification in Giggal.ai tests live mailbox status right before you send, keeping bounce rates under 2% to 3%.',
      },
      {
        q: 'How does Giggal.ai handle RocketReach corporate catch-all domains?',
        a: 'Mid-market and Fortune 1000 companies inside RocketReach heavily use catch-all routing. While standard checkers stop at Risky, Giggal.ai checks whether the target mailbox actually exists behind the catch-all setup with 98.5% accuracy.',
      },
      {
        q: 'Can Giggal.ai check RocketReach contacts behind Mimecast and Proofpoint?',
        a: 'Yes. Enterprise domains frequently route through Proofpoint, Mimecast, Barracuda, and Cisco IronPort. Giggal.ai resolves 12 Secure Email Gateways cleanly.',
      },
      {
        q: 'Does RocketReach CSV verification flag personal webmail accounts?',
        a: 'Yes. Every row in the Giggal.ai result CSV marks free_email = true for Gmail, Yahoo, or Hotmail addresses so you keep outreach strictly B2B.',
      },
      {
        q: 'How many RocketReach rows can I verify per upload?',
        a: 'Upload CSV or Excel files containing up to 50,000 rows per file and download results cleanly as CSV with all original columns preserved.',
      },
      {
        q: 'What happens if a RocketReach contact domain temporarily greylists checks?',
        a: 'Giggal.ai marks deferred checks as Unknown and refunds that 1 credit automatically to your account.',
      },
      {
        q: 'Can I integrate RocketReach list cleaning via API, Zapier, or Clay?',
        a: 'Yes. Giggal.ai connects cleanly through REST API, Zapier, n8n, Clay API enrichment columns, and MCP servers for AI agents.',
      },
      {
        q: 'Do new accounts receive free credits to test a RocketReach CSV?',
        a: 'Yes. Every new signup gets 1,000 free credits with no card required, and credits never expire.',
      },
    ],
  },
  {
    slug: 'wiza',
    name: 'Wiza',
    shortName: 'Wiza Verification',
    tagline: 'Sales Navigator Bulk Scraper & Enricher',
    focusTag: 'Risky Labels & Export Cap Protection',
    defaultCatchAllRate: 30,
    heroTitlePrefix: 'Wiza email verification for',
    heroTitleAccent: 'rescuing Risky catch-all leads',
    heroSummary:
      'Wiza extracts Sales Navigator lists with real-time verification into Valid and Risky buckets while capping bulk export credits. Resolve Wiza Risky catch-all leads at 98.5% accuracy and waste zero prospects.',
    metaTitle: 'Wiza Email Verification | Verify Wiza Risky Catch-All CSVs | Giggal.ai',
    metaDescription:
      'Verify Wiza Sales Navigator CSV exports before outreach. Turn Wiza Risky catch-all prospects into verified Deliverable buyers at 98.5% accuracy and keep bounces under 2%.',
    primaryKeyword: 'Wiza email verification',
    secondaryKeywords: [
      'verify Wiza emails',
      'Wiza Risky catch-all',
      'Wiza CSV export',
      'clean Wiza leads',
    ],
    hazardSummary: 'Unresolved Risky catch-all outputs and monthly bulk export caps make every lost lead costly.',
    dataMechanismOverview: [
      'Wiza converts LinkedIn Sales Navigator searches and CSV enrichment lists into clean spreadsheets with built-in probing into Valid and Risky categories. Official Wiza Help Center workflows center on downloading clean CSV files right after scraping.',
      'However, standard probing leaves Risky catch-all rows unresolved. When teams work within monthly export credit limits, deleting 30% of their valid Sales Navigator buyers just because Wiza flagged them Risky lowers campaign ROI.',
    ],
    whyStaleOrRisky: [
      'Domains configured as catch-all always respond positively to standard mailbox handshakes, leaving Wiza no choice except marking them Risky.',
      'Deleting Risky rows blindly cuts reachable decision-makers out of expensive monthly Sales Navigator export quotas.',
      'Enterprise buyers behind Secure Email Gateways can also return ambiguous states during quick extension runs.',
    ],
    catchAllReality: [
      'Instead of discarding Risky leads from your Wiza CSV export, pass those rows through Giggal.ai deep catch-all verification.',
      'At 98.5% accuracy on business lists, Giggal.ai validates real catch-all buyers as Deliverable while removing every true non-existent inbox so bounce rates stay under 2%.',
    ],
    exportSteps: [
      {
        stepTitle: 'Scrape Sales Navigator or enrich a CSV in Wiza',
        stepDetail: 'Run Wiza on your Sales Navigator search or Prospect list and wait for real-time scanning to complete.',
      },
      {
        stepTitle: 'Download your Wiza list as CSV',
        stepDetail: 'Select your finished Wiza list and click Download as CSV (include Valid and Risky segments).',
      },
      {
        stepTitle: 'Upload the Wiza CSV export into Giggal.ai',
        stepDetail: 'Upload all rows or only the Risky bucket (up to 50,000 rows per file) at 1 credit per check.',
      },
      {
        stepTitle: 'Rescue valid buyers from Wiza Risky status',
        stepDetail: 'Giggal.ai resolves catch-all domains clearly into Deliverable vs Undeliverable and flags role accounts.',
      },
      {
        stepTitle: 'Import verified Wiza leads into your outreach sequencer',
        stepDetail: 'Load clean Deliverable leads into Smartlead, Woodpecker, Mailshake, or HubSpot.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Valid',
        whatItMeans: 'Direct mailbox confirmation passed during Wiza scan.',
        bounceRisk: 'Low',
        giggalAction: 'Fast check validates inbox readiness and SEG domain status.',
      },
      {
        nativeStatus: 'Risky (Catch-All)',
        whatItMeans: 'Accept-all server prevented definitive single-ping confirmation.',
        bounceRisk: 'High without secondary check',
        giggalAction: 'Resolve catch-all status cleanly to Deliverable or Undeliverable.',
      },
      {
        nativeStatus: 'No Email / Unverified',
        whatItMeans: 'Email pattern unavailable or server timed out during run.',
        bounceRisk: 'N/A / High',
        giggalAction: 'Exclude empty rows before verification so zero credits go wasted.',
      },
    ],
    externalResources: [
      {
        title: 'Wiza Official Help Center & Documentation',
        sourceName: 'Wiza Help Center',
        kind: 'Official Docs',
        url: 'https://help.wiza.co/en/',
        description: 'Official Wiza knowledge base covering Sales Navigator scraping, verification tags, export credits, and CSV formatting.',
      },
      {
        title: 'How to Export Sales Navigator with Emails (Wiza Tutorial)',
        sourceName: 'YouTube (Wiza Official)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=O-kvH5AXRUM',
        description: 'Official Wiza YouTube walkthrough demonstrating Sales Navigator list extraction and CSV export.',
      },
      ...SHARED_SENDER_DOCS,
    ],
    faqs: [
      {
        q: 'Why does Wiza mark many corporate leads as Risky?',
        a: 'Like other contact finders, Wiza marks addresses on catch-all (accept-all) corporate domains as Risky because ordinary mail checks accept every guess without proving whether the specific mailbox exists.',
      },
      {
        q: 'How does Giggal.ai verify Wiza Risky catch-all leads?',
        a: 'Giggal.ai inspects the actual underlying mailbox behind catch-all servers at 98.5% accuracy on business lists, turning Wiza Risky leads into plain Deliverable or Undeliverable answers so you recover reachable buyers safely.',
      },
      {
        q: 'Should I verify only Wiza Risky rows or the whole Wiza CSV?',
        a: 'If your export is fresh, verifying the Risky segment stretches your budget furthest while protecting deliverability. For older saved Wiza exports, verifying the whole CSV removes job-change decay across Valid rows too.',
      },
      {
        q: 'What if Giggal.ai returns Unknown on a strict corporate server?',
        a: 'Any address returning Unknown due to temporary greylisting gets refunded 1 credit back to your balance automatically.',
      },
      {
        q: 'Can Giggal.ai detect Secure Email Gateways in Wiza exports?',
        a: 'Yes. Enterprise domains exported via Sales Navigator often sit behind Proofpoint, Mimecast, Barracuda, or Cisco IronPort. Giggal.ai resolves 12 Secure Email Gateways cleanly.',
      },
      {
        q: 'How many Wiza contacts fit in one upload?',
        a: 'Upload CSV or Excel files up to 50,000 rows per batch with all original columns preserved in the downloaded CSV.',
      },
      {
        q: 'Can we wire Wiza verification into Clay, Zapier, or n8n?',
        a: 'Yes. Connect Giggal.ai via REST API, Clay API workflows, Zapier, n8n, or MCP before pushing rows to outreach tools.',
      },
      {
        q: 'How many free credits do new Giggal.ai users receive?',
        a: 'Every signup gets 1,000 free credits (no card needed) and credits never expire.',
      },
    ],
  },
  {
    slug: 'aeroleads',
    name: 'AeroLeads',
    shortName: 'AeroLeads Verification',
    tagline: 'Prospect Scraper & Built-In Verifier',
    focusTag: 'Export Verified Options & Catch-Alls',
    defaultCatchAllRate: 30,
    heroTitlePrefix: 'AeroLeads email verification for',
    heroTitleAccent: 'zero-surprise cold email lists',
    heroSummary:
      'AeroLeads offers Export Verified List alongside raw list dumps, yet catch-all domains and stale records still trigger unexpected bounces. Re-verify AeroLeads CSVs at 98.5% accuracy before campaign launch.',
    metaTitle: 'AeroLeads Email Verification | Clean AeroLeads CSV Exports | Giggal.ai',
    metaDescription:
      'Verify AeroLeads CSV exports before sending cold campaigns. Resolve AeroLeads Catch-all and Unknown statuses at 98.5% accuracy and keep hard bounce rates below 2%.',
    primaryKeyword: 'AeroLeads email verification',
    secondaryKeywords: [
      'verify AeroLeads emails',
      'AeroLeads CSV export',
      'clean AeroLeads list',
      'AeroLeads catch-all check',
    ],
    hazardSummary: 'Catch-all ambiguity on Export List dumps and ~97% baseline drift on older prospect saves.',
    dataMechanismOverview: [
      'AeroLeads collects B2B prospect data across LinkedIn and web directories, offering an integrated verification layer classifying addresses into Valid, Invalid, Catch-all, and Unknown alongside dashboard export presets (Export Verified List, Export Selected, Export List, Export All).',
      'While AeroLeads documents ~97% average precision on direct checks, Catch-all corporate domains and aged exports saved inside aeroleads.com/prospects still expose outbound domains to preventable hard bounces.',
    ],
    whyStaleOrRisky: [
      'Export List and Export All include Catch-all and Unknown contacts alongside Valid rows unless manually segmented.',
      'Even Valid markers from older prospect scraping projects go stale when contacts leave companies or domains migrate.',
      'Enterprise security filters (Mimecast, Proofpoint) mask dead employee addresses during lightweight extension checks.',
    ],
    catchAllReality: [
      'Running AeroLeads CSV exports through Giggal.ai verifies both direct mailboxes and Catch-all corporate domains at 98.5% accuracy on business lists.',
      'You recover real Deliverable prospects out of Catch-all rows while stripping every Invalid, Disposable, and unwanted Role-based account.',
    ],
    exportSteps: [
      {
        stepTitle: 'Collect leads and verify inside AeroLeads Prospects',
        stepDetail: 'Save prospects via the AeroLeads browser extension or search dashboard inside aeroleads.com/prospects.',
      },
      {
        stepTitle: 'Choose an Export Options dropdown preset',
        stepDetail: 'Select Export List (to resolve Catch-alls via Giggal.ai) or Export Verified List to audit green-marked entries.',
      },
      {
        stepTitle: 'Upload the AeroLeads CSV file to Giggal.ai',
        stepDetail: 'Drop your CSV or Excel file (up to 50,000 rows per file) into Giggal.ai at 1 credit per address.',
      },
      {
        stepTitle: 'Filter out Undeliverable, Disposable, and Role-based rows',
        stepDetail: 'Keep clean Deliverable corporate contacts and recovered catch-all prospects in your output CSV.',
      },
      {
        stepTitle: 'Upload to your CRM or cold outreach tool safely',
        stepDetail: 'Send campaigns through Woodpecker, Smartlead, Saleshandy, or HubSpot with hard bounces under 2%.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Valid (Green Indicator)',
        whatItMeans: 'Mail host accepted the address during AeroLeads lookup.',
        bounceRisk: 'Low (~3% on fresh checks)',
        giggalAction: 'Verify inbox stays active right before launch to stop stale departures.',
      },
      {
        nativeStatus: 'Catch-all',
        whatItMeans: 'Domain accepts all addresses without confirming individual mailbox.',
        bounceRisk: 'High without deep check',
        giggalAction: 'Resolve catch-all status cleanly to Deliverable or Undeliverable.',
      },
      {
        nativeStatus: 'Unknown / Risky',
        whatItMeans: 'Server timed out, blocked probe, or deferred verification.',
        bounceRisk: 'Unpredictable',
        giggalAction: 'Re-test cleanly; credits refunded automatically if still Unknown.',
      },
      {
        nativeStatus: 'Invalid',
        whatItMeans: 'Bad syntax, missing MX, or user unknown rejection.',
        bounceRisk: 'Immediate Hard Bounce',
        giggalAction: 'Discard before loading into any sequencer.',
      },
    ],
    externalResources: [
      {
        title: 'How to Export Data from the AeroLeads Dashboard',
        sourceName: 'AeroLeads Help Center',
        kind: 'Official Docs',
        url: 'https://help.aeroleads.com/en/article/how-to-export-data-from-aeroleads-dashboard-kfemcj/',
        description: 'Official AeroLeads article covering Export Selected, Export Verified List, Export List, and CSV export workflows.',
      },
      {
        title: 'AeroLeads Email Verification Overview & Status Guide',
        sourceName: 'AeroLeads Official Website',
        kind: 'Official Docs',
        url: 'https://aeroleads.com/sales/email-verification/',
        description: 'Official AeroLeads product overview explaining Valid, Invalid, and Catch-all verification categories.',
      },
      ...SHARED_SENDER_DOCS,
    ],
    faqs: [
      {
        q: 'Should I choose Export Verified List or Export List in AeroLeads before verifying in Giggal.ai?',
        a: 'If you want to rescue valid buyers hiding inside Catch-all corporate domains, select Export List in AeroLeads and upload the full CSV to Giggal.ai. If you only want a final safety pass on already verified leads before campaign launch, Export Verified List works great too.',
      },
      {
        q: 'How does Giggal.ai resolve AeroLeads Catch-all emails?',
        a: 'AeroLeads cannot determine whether individual mailboxes exist behind accept-all domains. Giggal.ai performs deep catch-all verification at 98.5% accuracy on business lists and outputs clear Deliverable or Undeliverable answers.',
      },
      {
        q: 'Does Giggal.ai refund credits for AeroLeads Unknown checks?',
        a: 'Yes. Every Unknown result triggered by temporary greylisting or deferred mail servers refunds 1 credit back automatically.',
      },
      {
        q: 'Can I upload AeroLeads spreadsheets with up to 50,000 rows?',
        a: 'Yes. Giggal.ai handles CSV and Excel uploads up to 50,000 rows per file and returns a clean CSV preserving all prospect columns.',
      },
      {
        q: 'Does Giggal.ai detect role accounts like support@ or info@ pulled by AeroLeads?',
        a: 'Yes. Every row includes role_account and disposable flags so outbound reps keep only direct personal business addresses.',
      },
      {
        q: 'Can we connect AeroLeads exports to HubSpot or Smartlead automatically?',
        a: 'Yes. Use Giggal.ai REST API, Zapier, n8n, Clay API workflows, or MCP integrations to automate list scrubbing before sequence import.',
      },
      {
        q: 'What bounce rate should I target after cleaning an AeroLeads list?',
        a: 'Verified lists generally bounce under 3%, and excluding Undeliverable and unwanted Role rows keeps cold campaign hard bounces below 2%.',
      },
      {
        q: 'How many free credits can I test first?',
        a: 'New accounts receive 1,000 free credits on signup (no card needed) and credits never expire.',
      },
    ],
  },
]

export const B2B_LEADS_MAP: Record<B2bLeadSlug, B2bLeadBrandConfig> = Object.fromEntries(
  B2B_LEADS_LIST.map((b) => [b.slug, b])
) as Record<B2bLeadSlug, B2bLeadBrandConfig>
