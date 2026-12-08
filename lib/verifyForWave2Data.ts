import type { FaqItem } from '@/components/landing/FaqAccordion'

export type VerifyForWave2Slug =
  | 'salesloft'
  | 'waalaxy'
  | 'reply-io'
  | 'la-growth-machine'
  | 'outreach-io'

export interface ExternalResourceLink {
  title: string
  sourceName: string
  kind: 'Official Docs' | 'YouTube Guide' | 'Sender Standard'
  url: string
  description: string
}

export interface CsvSchemaField {
  columnName: string
  requirement: 'Required' | 'Recommended' | 'Optional'
  ruleSummary: string
}

export interface SequencerStatusRow {
  nativeStatus: string
  whatItMeans: string
  bounceRisk: string
  giggalAction: string
}

export interface VerifyForWave2Config {
  slug: VerifyForWave2Slug
  name: string
  shortName: string
  defaultCatchAllRate: 30 | 40
  heroTitlePrefix: string
  heroTitleAccent: string
  heroSummary: string
  metaTitle: string
  metaDescription: string
  primaryKeyword: string
  secondaryKeywords: string[]
  csvSpecNote: string
  throttleNote: string
  whyVerifyHeading: string
  whyVerifyIntro: string[]
  whyVerifyBullets: string[]
  workflowHeading: string
  workflowIntro: string
  workflowSteps: { stepTitle: string; stepDetail: string }[]
  throttleHeading: string
  throttleParagraphs: string[]
  catchAllHeading: string
  catchAllParagraphs: string[]
  csvSchemaRows: CsvSchemaField[]
  statusRows: SequencerStatusRow[]
  bestPractices: { title: string; detail: string }[]
  externalResources: ExternalResourceLink[]
  faqs: FaqItem[]
}

const SHARED_SENDER_STANDARDS: ExternalResourceLink[] = [
  {
    title: 'Google Email Sender Guidelines (Bounce Thresholds & Auth Rules)',
    sourceName: 'Google Workspace Support',
    kind: 'Sender Standard',
    url: 'https://support.google.com/mail/answer/81126',
    description:
      'Official Google bulk sender policies covering bounce limits, spam complaint ceilings below 0.3%, and mandatory SPF, DKIM, and DMARC checks.',
  },
  {
    title: 'Microsoft Defender Email Authentication Standards',
    sourceName: 'Microsoft Learn',
    kind: 'Sender Standard',
    url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about',
    description:
      'Official Microsoft 365 documentation explaining domain alignment, non-delivery bounce codes, and mailbox reputation protection.',
  },
  {
    title: 'How to Verify Catch-All Emails for Higher Deliverability',
    sourceName: 'YouTube Tutorial (Instantly)',
    kind: 'YouTube Guide',
    url: 'https://www.youtube.com/watch?v=AkK4LHPfDyk',
    description:
      'Practical video guide covering why basic verifiers flag accept-all servers as risky and how verifying catch-all rows prevents wasted leads.',
  },
]

export const VERIFY_FOR_WAVE2_LIST: VerifyForWave2Config[] = [
  {
    slug: 'salesloft',
    name: 'Salesloft',
    shortName: 'Salesloft',
    defaultCatchAllRate: 30,
    heroTitlePrefix: 'Salesloft email verification',
    heroTitleAccent: 'before cadence launch',
    heroSummary:
      'Salesloft executes cadences well, yet it does not verify CSV contact lists before sending. Clean Salesloft prospect exports with 98.5% accuracy, resolve catch-all domains, and keep your Salesloft bounce rate below 2%.',
    metaTitle: 'Salesloft Email Verification: Cut Bounces Under 2% | Giggal.ai',
    metaDescription:
      'Verify Salesloft prospect lists before CSV import. Resolve catch-all corporate domains and security gateways at 98.5% accuracy with 1,000 free credits.',
    primaryKeyword: 'Salesloft email verification',
    secondaryKeywords: [
      'verify Salesloft emails',
      'Salesloft bounce rate',
      'clean Salesloft prospect list',
      'Salesloft CSV import verification',
      'Salesloft catch-all emails',
    ],
    csvSpecNote: 'UTF-8 CSV only. Salesloft recommends 1,000 rows per batch with a 5,000-row hard ceiling.',
    throttleNote: '60-second delay between sends, ~250 emails/user/day baseline, and 5 to 10 emails/day domain send limit.',
    whyVerifyHeading: 'Why run Salesloft email verification before uploading cadences?',
    whyVerifyIntro: [
      'Salesloft is built to run multi-touch sales cadences across email, phone, and social channels. It is not a real-time list verifier. When reps upload uncleaned spreadsheets or sync raw CRM lists into Salesloft, bad addresses stay hidden until the first cadence step fires.',
      'Salesloft tracks bounces and stops future sends to hard-bounced people after the fact. Waiting for live bounces to burn bad leads means Google Workspace and Microsoft 365 have already recorded permanent delivery errors against your corporate domain and your reps lose active daily send slots.',
    ],
    whyVerifyBullets: [
      'Every imported row requires a valid Email field (or exact first name, last name, and phone combination) mapped cleanly in UTF-8 CSV format.',
      'Importing large uncleaned batches pushes reps close to their 250/day Salesloft cadence baseline with dead prospects instead of real buyers.',
      'Enterprise target accounts often route incoming mail through catch-all servers, Proofpoint, or Mimecast gateways that fool basic syntax checks.',
      'Running pre-import Salesloft email verification strips dead, disposable, and shared role accounts while rescuing valid catch-all buyers.',
    ],
    workflowHeading: 'How to clean a Salesloft prospect list step by step',
    workflowIntro:
      'Follow this five-step Salesloft email verification workflow whether you are auditing an existing Salesloft People segment or cleaning a fresh CSV file before enrollment:',
    workflowSteps: [
      {
        stepTitle: 'Export existing Salesloft People or prepare your source CSV',
        stepDetail:
          'To re-verify aged records in Salesloft, open the People page, apply filters for unengaged or older imports, select matching rows, and export CSV (requires Export People permission). Keep each upload batch around 1,000 rows and under Salesloft’s 5,000-row limit.',
      },
      {
        stepTitle: 'Format UTF-8 CSV headers cleanly',
        stepDetail:
          'Save the spreadsheet as CSV UTF-8 without stray pipes (|) or corrupted encoding. Keep one unique Email column alongside First Name, Last Name, Title, and Account so CRM sync rules match without duplicates.',
      },
      {
        stepTitle: 'Upload to Giggal.ai Bulk Email Verifier',
        stepDetail:
          'Drop the Salesloft CSV file (up to 50,000 rows per job) into Giggal.ai. Direct mail server verification checks every address, including accept-all and Proofpoint/Mimecast enterprise domains, at 1 credit per row with automatic refunds for Unknown results.',
      },
      {
        stepTitle: 'Filter Deliverable rows and review Role-Based flags',
        stepDetail:
          'Download your verified Salesloft CSV. Keep rows marked Deliverable, remove all Undeliverable and Disposable addresses, and move Role-Based aliases like info@ or sales@ out of executive outbound cadences.',
      },
      {
        stepTitle: 'Import into Salesloft and trigger cadence enrollment',
        stepDetail:
          'Go to People -> Create People -> Import from CSV inside Salesloft, map verified columns cleanly, and start your cadence knowing domain send limits and daily caps are spent strictly on working inboxes.',
      },
    ],
    throttleHeading: 'Protecting Salesloft domain send limits, pacing, and daily caps',
    throttleParagraphs: [
      'Salesloft provides strong native controls under Settings -> Communication -> Email -> Deliverability to keep reps from triggering corporate spam filters. Admins can enforce a default 60-second delay between outbound emails, recommend a ~250 emails per user daily baseline, and cap team volume toward any single prospect domain using Domain Send Limits (commonly set at 5 to 10 emails per day per company domain).',
      'Even with strict pacing, Salesloft Domain Send Limits count bounced attempts alongside delivered emails. If three dead addresses at the same target enterprise eat your 5/day domain allocation, live decision makers at that account get delayed or skipped while the domain server logs repeated user-unknown errors against your sender reputation.',
      'Verifying Salesloft email lists before upload guarantees every slot inside your daily cap and per-domain allowance reaches a real, verified inbox rather than wasting scarce outbound capacity.',
    ],
    catchAllHeading: 'Resolving Salesloft catch-all emails and enterprise security gateways',
    catchAllParagraphs: [
      'Mid-market and enterprise SDR teams using Salesloft sell heavily into Fortune 2000 and funded B2B accounts where 30% to 45% of domains run accept-all rules or enterprise gateways such as Proofpoint, Mimecast, Barracuda, and Cisco IronPort.',
      'Legacy email verification tools mark those entire enterprise domains as Risky or Unknown. If you drop Risky rows from your Salesloft CSV import, you throw away a third of your addressable accounts; if you import them unverified, bounce spikes above 2% risk triggering Microsoft and Google sender throttling.',
      'Giggal.ai resolves catch-all domains into clear Deliverable or Undeliverable outcomes at 98.5% accuracy and probes behind 12 Secure Email Gateways without sending an email. You enroll verified catch-all prospects in Salesloft safely and save bounced domains from blocking your team.',
    ],
    csvSchemaRows: [
      {
        columnName: 'Email Address',
        requirement: 'Required',
        ruleSummary: 'Primary unique identifier in Salesloft; duplicate emails update or conflict unless cleaned prior to import.',
      },
      {
        columnName: 'First Name / Last Name',
        requirement: 'Recommended',
        ruleSummary: 'Required if matching without an email, and needed for dynamic personalization tokens inside cadence steps.',
      },
      {
        columnName: 'Account / Company',
        requirement: 'Recommended',
        ruleSummary: 'Maps the person to the target Account record so Domain Send Limits count team outreach accurately.',
      },
      {
        columnName: 'Title / City / Country',
        requirement: 'Optional',
        ruleSummary: 'Used for territory segmentation, timezone send windows, and cadence routing rules.',
      },
      {
        columnName: 'File Format & Batch Size',
        requirement: 'Required',
        ruleSummary: 'CSV (UTF-8 encoded), remove pipe (|) characters; 1,000 rows recommended per import, 5,000 rows maximum.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Imported (Unverified CSV)',
        whatItMeans: 'Raw spreadsheet row accepted into Salesloft People without live mailbox verification.',
        bounceRisk: 'High (8% to 25%+)',
        giggalAction: 'Verifies live mailbox before import and removes Undeliverable rows.',
      },
      {
        nativeStatus: 'Bounced (Hard Bounce)',
        whatItMeans: 'Salesloft already attempted a cadence email, received a 550 bounce, and auto-suppressed future sends.',
        bounceRisk: 'Damage Already Done',
        giggalAction: 'Catches invalid mailboxes ahead of time so your domain never logs the hard bounce.',
      },
      {
        nativeStatus: 'Catch-All Corporate Domain',
        whatItMeans: 'Target company domain accepts every probe at the perimeter, hiding whether a rep email is active.',
        bounceRisk: 'High on Raw Lists',
        giggalAction: 'Resolves catch-all addresses at 98.5% accuracy into Deliverable or Undeliverable.',
      },
      {
        nativeStatus: 'Role / Group Inbox',
        whatItMeans: 'Shared mailbox such as info@, sales@, or support@ imported from website scrapes or directories.',
        bounceRisk: 'Low Bounce, High Complaint',
        giggalAction: 'Flags role_account clearly so reps exclude generic aliases from personal cadences.',
      },
      {
        nativeStatus: 'Temporary Defer / Timeout',
        whatItMeans: 'Target MX gateway returned temporary 4xx greylisting during verification.',
        bounceRisk: 'Uncertain',
        giggalAction: 'Outputs Unknown transparently and refunds 1 credit back to your balance automatically.',
      },
    ],
    bestPractices: [
      {
        title: 'Keep batches around 1,000 clean rows',
        detail:
          'Stay well under the 5,000-row Salesloft import cap by splitting verified exports into clean 1,000-row UTF-8 files mapped cleanly to Accounts.',
      },
      {
        title: 'Preserve your Domain Send Limit budget',
        detail:
          'When Domain Send Limits restrict sends to 5 emails/day per target domain, verified emails keep dead contacts from stealing daily account touches.',
      },
      {
        title: 'Re-verify aged Salesloft People quarterly',
        detail:
          'Before re-enrolling dormant CRM contacts older than 30 to 60 days, export filtered People rows from Salesloft and strip departed employees first.',
      },
    ],
    externalResources: [
      {
        title: 'How to Import People into Salesloft via CSV',
        sourceName: 'Salesloft Help Center',
        kind: 'Official Docs',
        url: 'https://help.salesloft.com/s/article/Import-into-Salesloft',
        description:
          'Official Salesloft CSV guide detailing UTF-8 formatting, 1,000 recommended / 5,000 max record limits, and field mapping rules.',
      },
      {
        title: 'Understanding Email Bounces & Avoiding Spam Filters',
        sourceName: 'Salesloft Help Center',
        kind: 'Official Docs',
        url: 'https://help.salesloft.com/articles/Knowledge/Understanding-Email-Bounces-and-Avoiding-Spam-Filters',
        description:
          'Salesloft knowledge base article explaining hard bounces, soft bounces, SPF/DKIM/DMARC alignment, and pre-import verification.',
      },
      {
        title: 'Managing Team Email Settings & Domain Send Limits',
        sourceName: 'Salesloft Help Center',
        kind: 'Official Docs',
        url: 'https://help.salesloft.com/s/article/Manage-Team-Email-Settings',
        description:
          'Admin settings reference covering Salesloft Domain Send Limits, daily user caps, and pacing intervals.',
      },
      {
        title: 'SalesLoft Import from CSV: Add People Quickly',
        sourceName: 'YouTube Tutorial (RichNwan)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=Vw_DO_DfTEM',
        description:
          'Step-by-step video walkthrough demonstrating how to prepare CSV headers and import prospects cleanly into Salesloft.',
      },
      ...SHARED_SENDER_STANDARDS,
    ],
    faqs: [
      {
        q: 'Does Salesloft verify emails automatically during CSV import?',
        a: 'No. Salesloft checks CSV syntax and duplicate identifiers during upload, not live mailbox existence. Salesloft only marks a contact as Bounced after a real cadence email fails delivery.',
      },
      {
        q: 'Why does pre-import Salesloft email verification lower my bounce rate?',
        a: 'By scrubbing Undeliverable, syntax-broken, and departed employee addresses before importing into Salesloft, your team avoids sending to non-existent mailboxes and stays comfortably below the 2% cold outreach bounce ceiling.',
      },
      {
        q: 'What CSV format and size limits apply to Salesloft imports?',
        a: 'Salesloft requires a UTF-8 comma-separated CSV file free of pipe (|) characters. Salesloft recommends 1,000 records per file for smooth imports and enforces a 5,000-row maximum per batch.',
      },
      {
        q: 'How should I handle catch-all enterprise emails before importing into Salesloft?',
        a: 'Run your prospect list through Giggal.ai first. Giggal.ai verifies accept-all corporate domains and resolves Proofpoint, Mimecast, and Barracuda protected accounts into clear Deliverable or Undeliverable outcomes at 98.5% accuracy.',
      },
      {
        q: 'How can I clean contacts that are already sitting inside Salesloft?',
        a: 'Open the People page in Salesloft, filter the segment you want to audit, select the contacts, click Export (requires Export People permission), verify the exported CSV with Giggal.ai, and tag or remove Undeliverable records.',
      },
      {
        q: 'Why do bounces hurt Salesloft Domain Send Limits?',
        a: 'Every outbound email attempt counts toward your team Domain Send Limit (commonly 5 to 10 sends per target domain per day). Dead addresses consume those daily slots without generating a single buyer touch.',
      },
      {
        q: 'What does Unknown mean when verifying a Salesloft CSV list in Giggal.ai?',
        a: 'Unknown means the receiving server returned a temporary greylisting deferral during verification. Giggal.ai leaves those rows clearly labeled Unknown and automatically refunds 1 credit per Unknown address.',
      },
      {
        q: 'Can I test Giggal.ai with my Salesloft prospect lists for free?',
        a: 'Yes. New accounts start with 1,000 free verification credits with no credit card required, and credits never expire.',
      },
    ],
  },
  {
    slug: 'waalaxy',
    name: 'Waalaxy',
    shortName: 'Waalaxy',
    defaultCatchAllRate: 30,
    heroTitlePrefix: 'Waalaxy email verification',
    heroTitleAccent: 'for enriched CSV leads',
    heroSummary:
      'Waalaxy Email Finder tags many valid B2B contacts as Risky when companies run catch-all servers, or leaves dead prospects behind on aged exports. Clean Waalaxy CSV lists at 98.5% accuracy before starting multi-channel campaigns.',
    metaTitle: 'Waalaxy Email Verification: Resolve Catch-All Leads | Giggal.ai',
    metaDescription:
      'Clean Waalaxy Email Finder CSV exports before outreach. Turn Risky catch-all leads into Deliverable contacts at 98.5% accuracy with 1,000 free credits.',
    primaryKeyword: 'Waalaxy email verification',
    secondaryKeywords: [
      'verify Waalaxy emails',
      'Waalaxy risky emails',
      'Waalaxy email finder verification',
      'Waalaxy CSV export clean',
      'Waalaxy catch-all emails',
    ],
    csvSpecNote: 'Filter Waalaxy Prospects by Step: Success or Email: To a pro email, then export CSV for cleaning.',
    throttleNote: 'Waalaxy relies on Dropcontact enrichment; exporting Risky rows unfiltered triggers domain bounces.',
    whyVerifyHeading: 'Why run Waalaxy email verification after Email Finder enrichment?',
    whyVerifyIntro: [
      'Waalaxy combines LinkedIn automation with built-in Email Finder enrichment powered in partnership with Dropcontact. When Waalaxy searches for work emails using a prospect’s name and company domain, it classifies found addresses as Valid, Risky / Catch-All, Invalid, or Empty.',
      'Here is the challenge cold email teams hit inside Waalaxy: anywhere from 25% to 40% of real B2B decision makers on LinkedIn work at companies with catch-all email servers. Basic finder tools label those contacts as Risky because standard probing cannot see past accept-all responses.',
    ],
    whyVerifyBullets: [
      'Shipping Risky / Catch-All rows from Waalaxy straight into email sequences pushes hard bounces far above safe Gmail and Microsoft limits.',
      'Dropping all Risky rows blindly discards up to one-third of qualified Sales Navigator leads you already paid Waalaxy credits to scrape and enrich.',
      'Reusing older Waalaxy prospect lists created months ago produces unexpected bounces as LinkedIn members change jobs.',
      'Running Waalaxy email verification with Giggal.ai resolves Risky catch-alls into clear Deliverable vs. Undeliverable contacts so you send safely.',
    ],
    workflowHeading: 'How to export and verify a Waalaxy prospect CSV step by step',
    workflowIntro:
      'Use this clean five-step pipeline whenever you extract LinkedIn leads with Waalaxy Email Finder or prepare an external CSV import for Waalaxy campaigns:',
    workflowSteps: [
      {
        stepTitle: 'Filter enriched contacts in your Waalaxy campaign',
        stepDetail:
          'Open your Waalaxy Campaign or Prospects list and apply the Step: Success filter (or Email: To a pro email) so you isolate leads where Email Finder returned a candidate address.',
      },
      {
        stepTitle: 'Export your Waalaxy prospect list to CSV',
        stepDetail:
          'Select the filtered prospects, click Export in the top bar, and download the Waalaxy CSV file containing names, company attributes, LinkedIn URLs, found emails, and Waalaxy status tags.',
      },
      {
        stepTitle: 'Verify all Valid and Risky rows in Giggal.ai',
        stepDetail:
          'Upload the Waalaxy CSV directly to Giggal.ai Bulk Email Verifier (up to 50,000 rows). Deep verification checks every Risky / Catch-All row plus older Valid rows at 1 credit per check.',
      },
      {
        stepTitle: 'Keep Deliverable contacts and recover lost catch-alls',
        stepDetail:
          'Filter your verified download strictly by Deliverable. Remove Undeliverable and Disposable entries, and flag Role-Based addresses before starting automated follow-ups.',
      },
      {
        stepTitle: 'Launch email sequences safely inside or alongside Waalaxy',
        stepDetail:
          'Sync or re-import only Giggal-verified Deliverable addresses into Waalaxy or your dedicated outbound sequencer, protecting your sending inbox reputation.',
      },
    ],
    throttleHeading: 'Balancing LinkedIn velocity and cold email safety in Waalaxy',
    throttleParagraphs: [
      'Waalaxy teams pair automated LinkedIn profile visits and connection requests with cold email steps to reach prospects who ignore InMail or LinkedIn messages. When email steps bounce at 5% or higher, Microsoft and Google filter your entire sending domain to spam across every prospect channel.',
      'Because Waalaxy Email Finder requires a Business tier plan and spends search credits per contact, throwing away every Risky email lowers your campaign ROI per LinkedIn search. Resolving those Risky rows first protects both your credit budget and your domain deliverability.',
    ],
    catchAllHeading: 'Resolving Waalaxy Risky and Catch-All statuses at 98.5% accuracy',
    catchAllParagraphs: [
      'A catch-all server responds affirmatively to every basic verification handshake, whether a mailbox exists or not. That is why Dropcontact-powered enrichments inside Waalaxy stamp catch-all corporate addresses as Risky and warn users about bounce danger.',
      'Many enterprise prospects discovered on LinkedIn sit behind catch-all configurations or Secure Email Gateways such as Proofpoint, Mimecast, and Barracuda. Generic verifiers cannot test behind those perimeter servers.',
      'Giggal.ai verifies real mailbox reachability across catch-all servers and 12 Secure Email Gateways without dispatching an email, turning Waalaxy Risky leads into plain Deliverable or Undeliverable results at 98.5% accuracy and automatically refunding credits for temporary Unknown checks.',
    ],
    csvSchemaRows: [
      {
        columnName: 'Email / Pro Email',
        requirement: 'Required',
        ruleSummary: 'Primary enriched work address returned by Waalaxy Email Finder before cleaning.',
      },
      {
        columnName: 'First Name / Last Name',
        requirement: 'Recommended',
        ruleSummary: 'Used for personalization variables and pattern validation during enrichment.',
      },
      {
        columnName: 'Company Name / Website',
        requirement: 'Recommended',
        ruleSummary: 'Provides domain context for corporate MX resolution and account segmentation.',
      },
      {
        columnName: 'LinkedIn Profile URL',
        requirement: 'Optional',
        ruleSummary: 'Retained across CSV exports so you can match verified emails back to Waalaxy LinkedIn actions.',
      },
      {
        columnName: 'Email Status (Native)',
        requirement: 'Optional',
        ruleSummary: 'Waalaxy / Dropcontact label (Valid, Risky, Invalid) replaced with definitive Giggal status columns.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Valid (Waalaxy / Dropcontact)',
        whatItMeans: 'Initial enrichment passed standard mail server checks at enrichment time.',
        bounceRisk: 'Low (Increases Over Time)',
        giggalAction: 'Re-confirms live mailbox existence to catch job-change turnover before sending.',
      },
      {
        nativeStatus: 'Risky / Catch-All',
        whatItMeans: 'Target mail server accepts all incoming addresses, masking dead or inactive mailboxes.',
        bounceRisk: 'Moderate to High (12%+)',
        giggalAction: 'Resolves catch-all ambiguity into Deliverable or Undeliverable at 98.5% accuracy.',
      },
      {
        nativeStatus: 'Invalid',
        whatItMeans: 'Syntax failure or confirmed non-existent mailbox rejected by the mail server.',
        bounceRisk: 'Guaranteed Bounce (100%)',
        giggalAction: 'Double-checks and quarantines Invalid rows out of your export.',
      },
      {
        nativeStatus: 'NotFound / Empty',
        whatItMeans: 'Waalaxy Email Finder did not return a confident email pattern for that profile.',
        bounceRisk: 'No Email Present',
        giggalAction: 'Run pattern permutations via Giggal Email Permutator and verify live candidates.',
      },
      {
        nativeStatus: 'Unknown (Giggal Output)',
        whatItMeans: 'Target host deferred connection temporarily due to strict rate limiting.',
        bounceRisk: 'Uncertain',
        giggalAction: 'Marked Unknown cleanly and refunded 1 credit automatically.',
      },
    ],
    bestPractices: [
      {
        title: 'Never bypass cleaning on Risky leads',
        detail:
          'Avoid sending blind blasts to Waalaxy Risky contacts; resolve catch-all domains externally so valid corporate buyers stay safe to contact.',
      },
      {
        title: 'Keep cold bounces strictly under 2%',
        detail:
          'Remove every Undeliverable, Disposable, and Role-Based contact from your Waalaxy CSV export before importing into email sequences.',
      },
      {
        title: 'Separate LinkedIn actions from cold email risk',
        detail:
          'Even when an email verifies as Undeliverable, keep that LinkedIn URL inside a LinkedIn-only Waalaxy sequence so you still convert the lead.',
      },
    ],
    externalResources: [
      {
        title: 'Find Professional Email Addresses with Waalaxy Email Finder',
        sourceName: 'Waalaxy Blog',
        kind: 'Official Docs',
        url: 'https://www.waalaxy.com/blog/email-contact-data/find-professional-email-addresses-with-waalaxy',
        description:
          'Official Waalaxy explanation covering Dropcontact partnership, Email Finder workflow, and Valid vs. Risky status handling.',
      },
      {
        title: 'Exporting & Managing Waalaxy Prospect CSV Files',
        sourceName: 'Waalaxy Blog',
        kind: 'Official Docs',
        url: 'https://www.waalaxy.com/blog/b2b-sales-lead-generation/csv-file',
        description:
          'Guide to filtering Waalaxy campaigns, exporting prospect CSVs cleanly, and re-importing enriched lists.',
      },
      {
        title: 'Email Enrichment: How Waalaxy Email Finder Works',
        sourceName: 'Waalaxy (Official YouTube)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=dH1mfQuk_Wc',
        description:
          'Official Waalaxy video walkthrough covering LinkedIn scraping, email enrichment, and list filtering.',
      },
      ...SHARED_SENDER_STANDARDS,
    ],
    faqs: [
      {
        q: 'What does Waalaxy Risky email status actually mean?',
        a: 'Waalaxy tags an email as Risky when the target domain operates a catch-all mail server that accepts all incoming checks. Standard enrichment cannot tell whether that specific person still works there.',
      },
      {
        q: 'Can Giggal.ai verify Waalaxy Risky and Catch-All contacts?',
        a: 'Yes. Upload your exported Waalaxy CSV to Giggal.ai and deep verification resolves catch-all domains at 98.5% accuracy into Deliverable or Undeliverable outcomes.',
      },
      {
        q: 'How do I export emails from Waalaxy to clean them?',
        a: 'Go to your Waalaxy Campaign or Prospects tab, filter by Step: Success or Email: To a pro email, select your leads, and click Export to download the CSV file.',
      },
      {
        q: 'Does exporting CSVs require a paid Waalaxy plan?',
        a: 'CSV exports work on both free and paid Waalaxy plans, though running the built-in Email Finder requires a Business subscription.',
      },
      {
        q: 'What happens if Waalaxy Email Finder marks a prospect as NotFound?',
        a: 'When Waalaxy cannot find an email, you can generate probable company formats with Giggal’s free Email Permutator, verify candidates, and re-import verified Deliverable matches.',
      },
      {
        q: 'How accurate is Giggal.ai on LinkedIn-sourced Waalaxy lists?',
        a: 'Giggal.ai achieves 98.5% accuracy on business email lists, including catch-all servers and corporate domains behind Proofpoint, Mimecast, and Barracuda.',
      },
      {
        q: 'Are Unknown checks billed when cleaning a Waalaxy CSV?',
        a: 'No. Any check returning Unknown due to temporary host deferral is refunded automatically at 1 credit per row.',
      },
      {
        q: 'How many rows can I clean in one batch?',
        a: 'Giggal.ai supports CSV and Excel uploads up to 50,000 rows per job, with 1,000 free credits on signup and credits that never expire.',
      },
    ],
  },
  {
    slug: 'reply-io',
    name: 'Reply.io',
    shortName: 'Reply.io',
    defaultCatchAllRate: 30,
    heroTitlePrefix: 'Reply.io email verification',
    heroTitleAccent: 'without wasted credits or pauses',
    heroSummary:
      'Reply.io warns at roughly 4% bounces, auto-pauses sequence steps near 8%, and bills 1 native credit even for Risky or Catch-all checks. Verify your Reply.io CSV before import with 98.5% accuracy and full catch-all resolution.',
    metaTitle: 'Reply.io Email Verification: Stop Bounce Pauses | Giggal.ai',
    metaDescription:
      'Verify Reply.io CSV lists before upload. Resolve Catch-all and Risky labels, prevent sequence auto-pauses, and clean lists at 98.5% accuracy.',
    primaryKeyword: 'Reply.io email verification',
    secondaryKeywords: [
      'verify Reply.io emails',
      'Reply.io email validation',
      'Reply.io bounce rate',
      'clean Reply.io contact list',
      'Reply.io catch-all emails',
    ],
    csvSpecNote: 'People page CSV upload outputs Imported, Updated, Skipped, plus an Import Errors download log.',
    throttleNote: 'Native checks consume 1 credit on Catch-all/Risky; bounce spikes warn near 4% and auto-pause sequences near 8%.',
    whyVerifyHeading: 'Why clean Reply.io CSV lists before native validation or launch?',
    whyVerifyIntro: [
      'Reply.io includes an optional email validation feature inside the People tab (powered by third-party validation partners such as Verifalia). While it automatically blocks Invalid emails from receiving sequence steps, every native check deducts 1 credit regardless of outcome and still stamps accept-all corporate domains as Risky or Catch-all.',
      'Even worse, importing an uncleaned CSV directly into a sequence triggers Reply.io safety monitors. Once bounces climb past early safety thresholds, Reply.io warns reps around a 4% bounce rate and can automatically pause sending steps around 8% bounces after daily baseline volume.',
    ],
    whyVerifyBullets: [
      'Reply.io deducts 1 validation credit per email checked natively even when the response is Risky, Catch-all, or unresolved.',
      'Only one manual validation batch can run at a time inside Reply.io, slowing down agencies uploading multi-client prospect lists.',
      'Shipping Risky or Catch-all contacts straight into sequences pushes bounce rates into Reply.io auto-pause territory.',
      'Pre-cleaning with Giggal.ai turns Catch-all and Proofpoint/Mimecast rows into clear Deliverable or Undeliverable statuses with automatic Unknown refunds.',
    ],
    workflowHeading: 'How to verify Reply.io contacts cleanly before CSV import',
    workflowIntro:
      'Follow this five-step Reply.io email verification workflow to eliminate Import Errors, stop sequence pauses, and recover catch-all leads before uploading:',
    workflowSteps: [
      {
        stepTitle: 'Prepare your source spreadsheet for Reply.io',
        stepDetail:
          'Export prospects from your lead source or audit existing contacts in Reply.io by hovering the Bounced metric in Reports or exporting bounced contacts from the sequence People tab.',
      },
      {
        stepTitle: 'Run bulk verification in Giggal.ai prior to upload',
        stepDetail:
          'Upload up to 50,000 rows per file to Giggal.ai. Every row receives direct mail server verification, catch-all testing, and gateway detection at 98.5% accuracy without hitting Reply.io’s single-batch queue.',
      },
      {
        stepTitle: 'Filter out Undeliverable, Disposable, and Role-Based rows',
        stepDetail:
          'Keep rows tagged Deliverable cleanly. Drop all Undeliverable contacts (saving Import Errors and hard bounces) and remove generic Role-Based inboxes such as info@ or sales@.',
      },
      {
        stepTitle: 'Import the clean CSV on the Reply.io People page',
        stepDetail:
          'Upload your cleaned CSV under People in Reply.io, map Email, First Name, Last Name, and custom variables accurately, and inspect the post-import summary (Imported, Updated, Skipped, and Import Errors log).',
      },
      {
        stepTitle: 'Launch sequences without Reply.io bounce pauses',
        stepDetail:
          'Enroll your verified contacts confidently knowing hard bounces remain well under Reply.io’s warning and auto-pause thresholds across your connected Google Workspace and Outlook mailboxes.',
      },
    ],
    throttleHeading: 'Avoiding Reply.io bounce warnings, auto-pauses, and Import Errors',
    throttleParagraphs: [
      'When high bounce counts hit a live Reply.io sequence, deliverability drops quickly across all connected sender mailboxes on that workspace. Reply.io actively monitors non-delivery notifications and suspends sequence execution when bounce thresholds signal bad list hygiene, interrupting follow-up schedules for valid prospects too.',
      'During CSV upload on the Reply.io People page, malformed email fields, broken column encoding, or duplicate rows generate Skipped counts and an Import Errors CSV file. Pre-cleaning through Giggal.ai strips broken syntax, removes duplicates, and hands Reply.io a validated UTF-8 file ready for clean enrollment.',
    ],
    catchAllHeading: 'Turning Reply.io Risky and Catch-all labels into Deliverable leads',
    catchAllParagraphs: [
      'When you trigger validation inside Reply.io (or inspect Remaining credits under Settings -> Plans & Billing), contacts return four buckets: Valid, Risky, Catch-all, and Invalid. While Reply.io safely blocks Invalid, teams are left guessing what to do with the 30% to 40% of B2B contacts sitting in Risky or Catch-all.',
      'Large corporate prospects running Microsoft 365 with Mimecast, Proofpoint, or Barracuda frequently register as Catch-all during ordinary verification checks. Excluding all of them shrinks your TAM dramatically, while sending to all of them risks tripping Reply.io bounce limits.',
      'Giggal.ai probes behind catch-all domains and 12 Secure Email Gateways cleanly to output plain Deliverable vs. Undeliverable outcomes at 98.5% accuracy. Any temporary Unknown gets an automatic 1-credit refund, so you only pay for definitive data.',
    ],
    csvSchemaRows: [
      {
        columnName: 'Email',
        requirement: 'Required',
        ruleSummary: 'Primary contact key used by Reply.io People import for matching Imported vs. Updated rows.',
      },
      {
        columnName: 'First Name / Last Name',
        requirement: 'Recommended',
        ruleSummary: 'Used for email personalization variables ({FirstName}) inside automated sequence steps.',
      },
      {
        columnName: 'Company / Title',
        requirement: 'Recommended',
        ruleSummary: 'Supports account-level personalization and prospect filtering inside Reply.io views.',
      },
      {
        columnName: 'Opt-Out / Status Safeguard',
        requirement: 'Optional',
        ruleSummary: 'Existing opted-out or bounced records stay suppressed so sequences respect prior do-not-contact rules.',
      },
      {
        columnName: 'Import Error Log Handling',
        requirement: 'Recommended',
        ruleSummary: 'Fix syntax errors and blank headers beforehand so Import Errors stays at zero on People upload.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Valid (Reply.io Partner Check)',
        whatItMeans: 'Native validation check accepted the mailbox without catch-all flags.',
        bounceRisk: 'Low (Static Check)',
        giggalAction: 'Confirms live mailbox availability and catches recent domain changes before upload.',
      },
      {
        nativeStatus: 'Catch-all (Reply.io Validation)',
        whatItMeans: 'Domain accepts every address; consumes 1 native credit yet leaves deliverability unproven.',
        bounceRisk: 'Moderate to High',
        giggalAction: 'Verifies individual catch-all mailboxes at 98.5% accuracy into Deliverable or Undeliverable.',
      },
      {
        nativeStatus: 'Risky (Reply.io Validation)',
        whatItMeans: 'Uncertain status spanning role aliases, unstable hosts, or aggressive perimeter filtering.',
        bounceRisk: 'High Bounce Risk',
        giggalAction: 'Separates safe corporate mailboxes behind gateways from disposable traps and role inboxes.',
      },
      {
        nativeStatus: 'Invalid (Auto-Blocked)',
        whatItMeans: 'Marked undeliverable and automatically blocked from Reply.io sequences after spending 1 native credit.',
        bounceRisk: '100% Bounce if Sent',
        giggalAction: 'Filtered out prior to CSV upload so you never spend Reply.io credits or upload junk rows.',
      },
      {
        nativeStatus: 'Unknown (Giggal Output)',
        whatItMeans: 'Mail server temporarily deferred verification via 4xx greylisting.',
        bounceRisk: 'Uncertain',
        giggalAction: 'Refunds 1 credit back to your account automatically instead of charging for non-definitive checks.',
      },
    ],
    bestPractices: [
      {
        title: 'Clean lists prior to Reply.io validation',
        detail:
          'Save Reply.io validation credits and avoid single-batch queues by scrubbing full CSVs through Giggal.ai ahead of People import.',
      },
      {
        title: 'Keep sequences safely below 4% bounces',
        detail:
          'Strict pre-send filtering holds cold outreach bounces under 2%, preventing Reply.io warnings and automated step pauses.',
      },
      {
        title: 'Audit exported sequence bounces cleanly',
        detail:
          'Use Reports -> Bounced and the sequence People export log to prune legacy workspaces and re-verify older contacts.',
      },
    ],
    externalResources: [
      {
        title: 'Reply.io Email Validation Service & Credit Rules',
        sourceName: 'Reply.io Help Center',
        kind: 'Official Docs',
        url: 'https://support.reply.io/hc/reply-help-center/articles/email-validation-service',
        description:
          'Official Reply.io guide explaining Valid, Risky, Catch-all, and Invalid classifications, 1-credit billing, and automatic Invalid blocking.',
      },
      {
        title: 'Why Do My Emails Bounce in Reply.io',
        sourceName: 'Reply.io Help Center',
        kind: 'Official Docs',
        url: 'https://support.reply.io/hc/reply-help-center/articles/why-do-my-emails-bounce',
        description:
          'Troubleshooting bounce causes inside Reply.io, viewing Reports bounce errors, and exporting bounced contacts to CSV.',
      },
      {
        title: 'How to Import Contacts to Reply.io from a CSV File',
        sourceName: 'Reply.io (YouTube)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=dyMWa4NhvaQ',
        description:
          'Official Reply.io tutorial demonstrating CSV field mapping, duplicate behavior, and reviewing upload summaries.',
      },
      ...SHARED_SENDER_STANDARDS,
    ],
    faqs: [
      {
        q: 'How does Reply.io native email validation handle Catch-all and Risky addresses?',
        a: 'Reply.io uses partner checks that automatically block Invalid addresses while tagging accept-all servers as Catch-all or Risky. It still deducts 1 credit for each check without resolving whether the specific mailbox exists.',
      },
      {
        q: 'Why does Reply.io auto-pause outreach sequences?',
        a: 'Reply.io tracks bounce velocity to protect connected sender mailboxes. High bounce percentages trigger warning alerts near 4% and automated sequence pauses near 8%, disrupting active outreach.',
      },
      {
        q: 'Should I verify my CSV before importing into the Reply.io People page?',
        a: 'Yes. Pre-verifying with Giggal.ai removes invalid rows before import, lowers Import Errors, protects your Reply.io validation credit balance, and resolves Catch-all prospects cleanly.',
      },
      {
        q: 'Does Reply.io let me run multiple validation batches simultaneously?',
        a: 'No, Reply.io allows only one native validation batch at a time inside the People interface. Giggal.ai lets you verify up to 50,000 rows per file rapidly prior to upload.',
      },
      {
        q: 'Can Giggal.ai resolve enterprise gateways for Reply.io campaigns?',
        a: 'Yes. Giggal.ai detects and verifies mailboxes behind 12 Secure Email Gateways including Proofpoint, Mimecast, Barracuda, and Cisco IronPort at 98.5% accuracy.',
      },
      {
        q: 'How do I inspect bounced prospects inside Reply.io?',
        a: 'Open the Reports tab to inspect bounce metrics or go into a sequence People tab, filter Bounced prospects, and export them as CSV to inspect server rejection codes.',
      },
      {
        q: 'What if Giggal.ai returns Unknown on a strict mail server?',
        a: 'Any Unknown check caused by temporary rate-limiting is labeled transparently and automatically refunded 1 credit.',
      },
      {
        q: 'How many free checks do I get to test on a Reply.io list?',
        a: 'Every new Giggal.ai account receives 1,000 free credits with no credit card required, and credits never expire.',
      },
    ],
  },
  {
    slug: 'la-growth-machine',
    name: 'La Growth Machine',
    shortName: 'La Growth Machine',
    defaultCatchAllRate: 40,
    heroTitlePrefix: 'La Growth Machine email verification',
    heroTitleAccent: 'before multi-channel outreach',
    heroSummary:
      'La Growth Machine waterfall enrichment skips catch-all emails by default, routing buyers to LinkedIn only unless you turn on risky sending and absorb bounces. Verify your LGM CSV externally to capture valid catch-alls safely.',
    metaTitle: 'La Growth Machine Email Verification & Catch-Alls | Giggal.ai',
    metaDescription:
      'Verify La Growth Machine CSV leads before launch. Recover blocked catch-all work addresses at 98.5% accuracy without risking hard bounces.',
    primaryKeyword: 'La Growth Machine email verification',
    secondaryKeywords: [
      'verify La Growth Machine emails',
      'La Growth Machine risky emails',
      'La Growth Machine catch-all emails',
      'La Growth Machine CSV import',
      'clean La Growth Machine prospect list',
    ],
    csvSpecNote: 'Requires First Name + Last Name + Company/Domain (or LinkedIn URL) plus optional pre-verified Email.',
    throttleNote: 'Skips email steps when enrichment marks catch-all; manual risky-email toggle warns of higher bounces.',
    whyVerifyHeading: 'Why run La Growth Machine email verification externally?',
    whyVerifyIntro: [
      'La Growth Machine (LGM) stands out for multi-channel outreach combining LinkedIn, Email, and X sequences powered by a multi-provider waterfall enrichment engine. During enrichment, LGM pulls professional emails across upstream data providers and checks whether each mailbox appears safe to message.',
      'By default, La Growth Machine protects domain reputation by blocking email steps for unverified or catch-all addresses. When LGM cannot confirm a catch-all inbox, it skips the email touch completely or forces users to flip a manual risky-emails toggle that directly increases bounce danger.',
    ],
    whyVerifyBullets: [
      'Leaving risky emails off in LGM means 30% to 40% of corporate buyers sitting on catch-all servers silently miss every email step in your multi-channel flow.',
      'Turning on the risky emails (catch-all) setting inside LGM exposes your sending domains to dead addresses that Microsoft and Google count as hard bounces.',
      'Pre-verifying your CSV before LGM import lets you upload clean, verified work emails directly so LGM does not waste waterfall enrichment cycles or drop qualified accounts.',
      'Giggal.ai resolves catch-alls and enterprise Proofpoint or Mimecast gateways at 98.5% accuracy before leads ever enter an LGM audience.',
    ],
    workflowHeading: 'How to verify La Growth Machine lead lists step by step',
    workflowIntro:
      'Follow this clean five-step La Growth Machine email verification pipeline to protect domain health while reaching every real buyer on catch-all domains:',
    workflowSteps: [
      {
        stepTitle: 'Prepare or export your raw lead CSV',
        stepDetail:
          'Export your prospect CSV from Sales Navigator scrapers, LGM audience exports, or enrichment sheets containing First Name, Last Name, Company/Domain, LinkedIn URL, and candidate Work Email.',
      },
      {
        stepTitle: 'Run deep catch-all verification in Giggal.ai',
        stepDetail:
          'Upload your file (up to 50,000 rows) to Giggal.ai Bulk Email Verifier. Giggal checks every address including accept-all enterprise domains behind Proofpoint, Mimecast, and Barracuda.',
      },
      {
        stepTitle: 'Segment Deliverable rows vs. LinkedIn-only prospects',
        stepDetail:
          'Download the verified CSV. Route rows marked Deliverable into your full Multi-channel (LinkedIn + Email) LGM audience, and route Undeliverable rows into a LinkedIn-only LGM sequence so no target profile goes untouched.',
      },
      {
        stepTitle: 'Configure LGM CSV import and leave risky sending disabled',
        stepDetail:
          'Import the Deliverable CSV into a dedicated La Growth Machine audience with First Name, Last Name, Company/Domain, LinkedIn URL, and Verified Email mapped cleanly while keeping unsafe risky guessing turned off.',
      },
      {
        stepTitle: 'Monitor LGM bounce and reply metrics closely',
        stepDetail:
          'Launch your LGM multi-channel campaign knowing your verified work emails stay under the 2% bounce ceiling while high-value enterprise catch-all prospects receive every follow-up step.',
      },
    ],
    throttleHeading: 'Controlling waterfall enrichment and sequence routing in La Growth Machine',
    throttleParagraphs: [
      'When importing leads with only names, companies, or LinkedIn URLs, La Growth Machine spends enrichment cycles querying multiple providers sequentially. Any catch-all corporate domain left unresolved by basic waterfall checks gets routed down fallback branches, losing valuable email touchpoints.',
      'Conversely, enabling the manual catch-all / risky email toggle pushes bounce rates above 1% to 2% very rapidly on newer domains. Verifying your spreadsheet through Giggal.ai upfront guarantees clean separation between verified Deliverable email buyers and LinkedIn-only fallback audiences.',
    ],
    catchAllHeading: 'Resolving La Growth Machine catch-all and gateway domains safely',
    catchAllParagraphs: [
      'Teams running La Growth Machine in SaaS, consulting, and mid-market B2B frequently see 35% to 40% of their Sales Navigator audiences operating on accept-all mail servers. Ordinary waterfall enrichment stops at the catch-all label because standard mail server handshakes cannot distinguish valid vs. disabled mailboxes behind perimeter rules.',
      'Giggal.ai checks behind 12 Secure Email Gateways including Proofpoint, Mimecast, Barracuda, and Cisco IronPort without sending an email message, returning plain Deliverable or Undeliverable answers at 98.5% accuracy and automatically refunding 1 credit for any temporary Unknown deferral.',
    ],
    csvSchemaRows: [
      {
        columnName: 'First Name / Last Name',
        requirement: 'Required',
        ruleSummary: 'Mandatory person identity fields required by La Growth Machine CSV import and personalization.',
      },
      {
        columnName: 'Company Name / Website',
        requirement: 'Required',
        ruleSummary: 'Required alongside names if LinkedIn URL is absent so domain enrichment resolves accurately.',
      },
      {
        columnName: 'LinkedIn URL',
        requirement: 'Recommended',
        ruleSummary: 'Enables multi-channel LinkedIn visits, invites, and DMs alongside verified email steps.',
      },
      {
        columnName: 'Work Email (Verified)',
        requirement: 'Recommended',
        ruleSummary: 'Supply Giggal-verified Deliverable work emails directly so LGM sends immediately without catch-all drops.',
      },
      {
        columnName: 'Risky Emails Setting',
        requirement: 'Optional',
        ruleSummary: 'Keep LGM risky catch-all sending disabled; rely on pre-verified Deliverable outputs instead.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Verified Work Email',
        whatItMeans: 'Waterfall enrichment matched and validated a business address cleanly.',
        bounceRisk: 'Low (Verify Older Lists)',
        giggalAction: 'Double-checks live status before upload to catch recent job changes.',
      },
      {
        nativeStatus: 'Risky / Catch-All (Blocked by Default)',
        whatItMeans: 'Accept-all mail server prevents LGM waterfall verification from confirming mailbox existence.',
        bounceRisk: 'High if Toggle Enabled',
        giggalAction: 'Resolves catch-all accounts at 98.5% accuracy so safe leads enter your sequence.',
      },
      {
        nativeStatus: 'Email Not Found (Routed to LinkedIn Only)',
        whatItMeans: 'Enrichment failed to verify a work email, causing LGM to skip all email campaign steps.',
        bounceRisk: 'Zero Email Reach',
        giggalAction: 'Test generated formats via Giggal Email Permutator + bulk verifier to recover reachable leads.',
      },
      {
        nativeStatus: 'Personal Email Appended',
        whatItMeans: 'LinkedIn profile data exposed a consumer inbox (Gmail/Yahoo) instead of a work email.',
        bounceRisk: 'Low (Compliance Risk)',
        giggalAction: 'Flags free consumer domains cleanly so B2B sequences stick strictly to corporate addresses.',
      },
      {
        nativeStatus: 'Unknown (Giggal Output)',
        whatItMeans: 'Temporary mail server greylisting prevented definitive completion.',
        bounceRisk: 'Uncertain',
        giggalAction: 'Labeled Unknown transparently with 1 credit refunded automatically.',
      },
    ],
    bestPractices: [
      {
        title: 'Split Deliverable vs. LinkedIn-only audiences',
        detail:
          'Never delete Undeliverable contacts when they carry valid LinkedIn URLs; enroll them in a LinkedIn-only LGM sequence instead.',
      },
      {
        title: 'Keep LGM risky sending switched off',
        detail:
          'Use Giggal.ai catch-all verification upstream rather than turning on LGM risky email toggles on cold sending domains.',
      },
      {
        title: 'Clean stale enrichment exports every 30 days',
        detail:
          'Before duplicating older LGM audiences into new outreach waves, export and re-verify contacts to keep hard bounces below 2%.',
      },
    ],
    externalResources: [
      {
        title: 'Lead Enrichment & Verification in La Growth Machine',
        sourceName: 'La Growth Machine',
        kind: 'Official Docs',
        url: 'https://lagrowthmachine.com/lead-enrichment-lagrowthmachine/',
        description:
          'Official La Growth Machine overview of multi-provider waterfall enrichment, verification rules, and risky catch-all email controls.',
      },
      {
        title: '4 Quick Steps to Finding and Contacting Targeted Leads',
        sourceName: 'La Growth Machine',
        kind: 'Official Docs',
        url: 'https://lagrowthmachine.com/4-quick-steps-to-finding-and-contacting-targeted-leads/',
        description:
          'Guide covering CSV preparation, required fields, audience setup, and multi-channel sequencing inside LGM.',
      },
      {
        title: 'La Growth Machine Tutorial: Multi-Channel Outreach Setup',
        sourceName: 'YouTube Tutorial (Salesforge)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=Wl2ecauDF20',
        description:
          'Practical video walkthrough covering LGM audience creation, email verification flow, and multi-channel campaign launching.',
      },
      ...SHARED_SENDER_STANDARDS,
    ],
    faqs: [
      {
        q: 'Why does La Growth Machine skip sending emails to catch-all prospects?',
        a: 'By default, La Growth Machine blocks risky or catch-all emails to protect your domain reputation and falls back to LinkedIn-only steps unless you manually enable risky sending.',
      },
      {
        q: 'Should I turn on the risky emails option inside La Growth Machine?',
        a: 'Enabling risky emails without external verification sends to unconfirmed accept-all servers, raising hard bounces above safe limits. Clean catch-all leads with Giggal.ai first so only verified Deliverable contacts enter your audience.',
      },
      {
        q: 'What CSV columns does La Growth Machine require on import?',
        a: 'LGM requires at least First Name, Last Name, and Company Name/Domain (or LinkedIn URL), alongside your clean Email column if importing pre-verified addresses.',
      },
      {
        q: 'What should I do with contacts Giggal.ai marks as Undeliverable?',
        a: 'Keep their LinkedIn URLs inside a separate LinkedIn-only La Growth Machine sequence so you remove email bounce risk without losing the prospect completely.',
      },
      {
        q: 'Can Giggal.ai verify leads protected by Proofpoint or Mimecast?',
        a: 'Yes. Giggal.ai detects and probes behind 12 Secure Email Gateways including Proofpoint, Mimecast, Barracuda, and Cisco IronPort at 98.5% accuracy.',
      },
      {
        q: 'Does Giggal.ai detect personal Gmail or Yahoo emails mixed into B2B exports?',
        a: 'Yes. Every checked row flags free consumer webmail, disposable addresses, and shared role accounts so B2B teams keep outreach strictly on corporate mailboxes.',
      },
      {
        q: 'Are Unknown checks billed when cleaning a La Growth Machine CSV?',
        a: 'No. If a mail host returns a temporary 4xx defer, Giggal.ai labels it Unknown and refunds 1 credit back to your balance automatically.',
      },
      {
        q: 'How do I start testing my La Growth Machine prospect list?',
        a: 'Sign up at Giggal.ai with no card required to receive 1,000 free non-expiring credits and upload your first CSV immediately.',
      },
    ],
  },
  {
    slug: 'outreach-io',
    name: 'Outreach.io',
    shortName: 'Outreach.io',
    defaultCatchAllRate: 40,
    heroTitlePrefix: 'Outreach.io email verification',
    heroTitleAccent: 'for strict Bulk Create CSV imports',
    heroSummary:
      'Outreach.io enforces strict UTF-8 CSV mapping, stops dead addresses only after bounces hit, and manages volume with Sequence Throttles. Verify Outreach.io prospect CSVs at 98.5% accuracy before Bulk Create import.',
    metaTitle: 'Outreach.io Email Verification for Bulk Create CSV | Giggal.ai',
    metaDescription:
      'Clean Outreach.io UTF-8 CSV lists prior to Bulk Create. Resolve catch-all corporate accounts, protect Sequence Throttles, and cut bounces under 2%.',
    primaryKeyword: 'Outreach.io email verification',
    secondaryKeywords: [
      'verify Outreach.io emails',
      'Outreach.io Bulk Create CSV',
      'Outreach.io bounce rate',
      'clean Outreach.io prospect list',
      'Outreach.io catch-all emails',
    ],
    csvSpecNote: 'Strict UTF-8 .csv only (no .xlsx or Apple Numbers); max 100k rows; zero duplicate emails in file.',
    throttleNote: 'Auto opts-out hard bounces after damage occurs; strict Sequence Throttles move excess backlogs to Failed.',
    whyVerifyHeading: 'Why run Outreach.io email verification before Bulk Create import?',
    whyVerifyIntro: [
      'Outreach.io powers enterprise revenue teams with strict governance, account-based sequences, and Sequence Throttles, not pre-send mailbox verification. When sales operations teams run Actions -> Bulk Create -> Prospects with an uncleaned CSV file, broken addresses slip straight into live sequences.',
      'Once Outreach.io hits a hard bounce, it records an Invalid Email bounce event and opts the prospect out permanently. Meanwhile, bad emails already damaged domain trust with Google and Microsoft and ate precious daily slots under strict Sequence Throttle limits.',
    ],
    whyVerifyBullets: [
      'Outreach.io accepts only UTF-8 .csv files (rejecting Excel .xlsx or Apple Numbers) up to 100,000 rows with zero duplicate email addresses permitted in the same upload.',
      'Account linking fails silently unless company columns map explicitly to Account or Account Name rather than a plain Company label.',
      'Sequence Throttles queue excess enrolled prospects into Pending and drop overloaded queues into Failed if throttle windows back up on junk contacts.',
      'Pre-import Outreach.io email verification catches departed executives behind catch-all domains, Proofpoint, and Mimecast before Bulk Create runs.',
    ],
    workflowHeading: 'How to clean Outreach.io prospect lists before Bulk Create step by step',
    workflowIntro:
      'Follow this five-step Outreach.io email verification pipeline so every UTF-8 Bulk Create upload passes clean mapping and zero hard bounces occur at sequence launch:',
    workflowSteps: [
      {
        stepTitle: 'Deduplicate emails and save as UTF-8 CSV',
        stepDetail:
          'Export your prospect sheet as standard UTF-8 comma-delimited .csv (never .xlsx). Remove blank rows, ensure every column has a clear header, and strip duplicate emails within the file.',
      },
      {
        stepTitle: 'Verify every row in Giggal.ai Bulk Email Verifier',
        stepDetail:
          'Upload your Outreach CSV (split cleanly up to 50,000 rows per job) into Giggal.ai. Deep verification resolves enterprise catch-all domains and 12 Secure Email Gateways at 98.5% accuracy.',
      },
      {
        stepTitle: 'Filter Deliverable rows and strip Role-Based accounts',
        stepDetail:
          'Download verified results from Giggal.ai. Exclude Undeliverable, Disposable, and generic Role-Based inboxes (such as sales@ or info@) that inflate spam complaints inside enterprise accounts.',
      },
      {
        stepTitle: 'Map Account fields strictly in Actions -> Bulk Create',
        stepDetail:
          'In Outreach.io, open Actions -> Bulk Create -> Prospects, upload your cleaned CSV, and map company names specifically to Account or Account Name (not generic Company) so enterprise hierarchy stays linked.',
      },
      {
        stepTitle: 'Enroll verified buyers within Sequence Throttle caps',
        stepDetail:
          'Verify Max active prospects per user and Max adds per user every 24 hours in Sequence Settings so cleaned contacts flow smoothly without tripping Failed throttle states.',
      },
    ],
    throttleHeading: 'Protecting Outreach.io Sequence Throttles and sender reputation',
    throttleParagraphs: [
      'Outreach Sequence Throttles stagger prospect activation over 24-hour windows using Prospect Throttling and Auto-Activate controls (governed by Max active prospects per user and Max adds per user every 24 hours). When huge raw imports back up in the Pending queue under tight caps, Outreach drops excess prospects into a Failed state so system queues do not stall.',
      'Filling those scarce daily activation slots with 10% to 20% Undeliverable addresses wastes days of outbound capacity per rep while generating Invalid Email bounces that push cold sender domains toward Microsoft 365 and Google Workspace spam folders.',
      'Cleaning lists upfront with Giggal.ai ensures every throttled activation window touches a real, reachable enterprise inbox.',
    ],
    catchAllHeading: 'Resolving enterprise catch-all domains and gateways for Outreach.io',
    catchAllParagraphs: [
      'Because Outreach.io teams focus heavily on mid-market and enterprise outbound, 35% to 45% of prospects in a typical CSV sit behind accept-all mail configurations or enterprise security gateways like Proofpoint, Mimecast, Barracuda, and Cisco IronPort.',
      'Ordinary verification scripts cannot inspect individual mailboxes past accept-all perimeter servers, leaving operations teams forced to either abandon Risky rows or absorb bounce spikes on flagship domains.',
      'Giggal.ai resolves catch-all mailboxes at 98.5% accuracy into plain Deliverable or Undeliverable answers without sending a single message, and automatically refunds 1 credit whenever an aggressive host returns Unknown.',
    ],
    csvSchemaRows: [
      {
        columnName: 'Email (Unique Key)',
        requirement: 'Required',
        ruleSummary: 'Primary matching key in Outreach.io; duplicate emails inside the same CSV trigger upload errors.',
      },
      {
        columnName: 'Account / Account Name',
        requirement: 'Required',
        ruleSummary: 'Map company column explicitly to Account or Account Name (avoid generic Company) to link enterprise accounts.',
      },
      {
        columnName: 'First Name / Last Name',
        requirement: 'Recommended',
        ruleSummary: 'Standard prospect identity and merge variables inside Outreach sequence templates.',
      },
      {
        columnName: 'Title / Persona',
        requirement: 'Optional',
        ruleSummary: 'Used for territory routing, governance tags, and buyer persona sequence selection.',
      },
      {
        columnName: 'UTF-8 .csv Encoding',
        requirement: 'Required',
        ruleSummary: 'Strict UTF-8 CSV only (no .xlsx or Numbers), clean headers, no blank rows, max 100,000 rows per upload.',
      },
    ],
    statusRows: [
      {
        nativeStatus: 'Bulk Created (Unverified CSV)',
        whatItMeans: 'Outreach imported the UTF-8 row into Prospects without verifying mailbox reachability.',
        bounceRisk: 'High (8% to 25%+)',
        giggalAction: 'Verifies live mailboxes ahead of Bulk Create so bad rows never enter Outreach.',
      },
      {
        nativeStatus: 'Invalid Email (Hard Bounce)',
        whatItMeans: 'Sequence already sent an email that bounced; Outreach automatically opts the prospect out.',
        bounceRisk: 'Domain Trust Damaged',
        giggalAction: 'Catches defunct mailboxes ahead of launch so your corporate domain avoids hard bounces.',
      },
      {
        nativeStatus: 'Pending / Failed (Sequence Throttle)',
        whatItMeans: 'Excess backlog moved out of active sequence queue by strict daily activation throttles.',
        bounceRisk: 'Wasted Throttle Capacity',
        giggalAction: 'Frees daily activation slots by stripping dead leads prior to sequence enrollment.',
      },
      {
        nativeStatus: 'Enterprise Catch-All / Gateway',
        whatItMeans: 'Target company domain runs accept-all routing or Proofpoint/Mimecast filtering.',
        bounceRisk: 'Unresolved in Basic Tools',
        giggalAction: 'Resolves into plain Deliverable or Undeliverable outcomes at 98.5% accuracy.',
      },
      {
        nativeStatus: 'Unknown (Giggal Output)',
        whatItMeans: 'Temporary 4xx rate-limit deferral returned by receiving enterprise server.',
        bounceRisk: 'Uncertain',
        giggalAction: 'Labeled Unknown transparently with 1 credit automatically refunded to your account.',
      },
    ],
    bestPractices: [
      {
        title: 'Export UTF-8 CSV without Excel formatting',
        detail:
          'Save verified Giggal outputs directly as UTF-8 CSV without opening and corrupting encoding in Excel prior to Bulk Create upload.',
      },
      {
        title: 'Deduplicate emails before every upload',
        detail:
          'Outreach.io rejects or flags duplicate email rows inside a single CSV upload; Giggal’s CSV pipeline automatically flags duplicate addresses cleanly.',
      },
      {
        title: 'Protect Sequence Throttle daily capacity',
        detail:
          'Align verified Deliverable volume directly with Max adds per user every 24 hours so clean enterprise buyers never hit Failed queues.',
      },
    ],
    externalResources: [
      {
        title: 'How to Bulk Create Prospects and Accounts in Outreach via CSV',
        sourceName: 'Outreach Support',
        kind: 'Official Docs',
        url: 'https://support.outreach.io/support/solutions/articles/159000426152-how-to-bulk-create-prospects-and-accounts-in-outreach-via-csv-file',
        description:
          'Official Outreach.io documentation covering UTF-8 CSV encoding, 100,000-row limits, duplicate handling, and Account field mapping.',
      },
      {
        title: 'How to Configure Outreach Sequence Throttles',
        sourceName: 'Outreach Support',
        kind: 'Official Docs',
        url: 'https://support.outreach.io/support/solutions/articles/159000426245-how-to-configure-outreach-sequence-throttles',
        description:
          'Official guide explaining Max active prospects per user, 24-hour add caps, Pending queues, and Failed state prevention.',
      },
      {
        title: 'How to Use Outreach.io: Prospecting & Sequences Walkthrough',
        sourceName: 'YouTube Tutorial (James And Jenna)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=SRDHFUN9ZGo',
        description:
          'Full tutorial demonstrating prospect imports, sequence step configuration, and deliverability tracking in Outreach.io.',
      },
      ...SHARED_SENDER_STANDARDS,
    ],
    faqs: [
      {
        q: 'Does Outreach.io verify email addresses when bulk importing a CSV?',
        a: 'No. Outreach.io validates CSV formatting, required headers, and duplicate emails within the file, then flags hard bounces only after sequences send to dead addresses.',
      },
      {
        q: 'What CSV rules cause Outreach.io Bulk Create imports to fail?',
        a: 'Uploading non-UTF-8 files, using .xlsx instead of .csv, leaving blank rows or missing column headers, duplicating emails inside one file, or mapping companies to Company instead of Account or Account Name.',
      },
      {
        q: 'Why does Failed appear on prospects queued by Outreach Sequence Throttles?',
        a: 'When Pending queues grow too large behind tight daily throttle limits, Outreach moves overflow records to a Failed state. It reflects queue governance, not an email bounce.',
      },
      {
        q: 'Can Giggal.ai verify enterprise accounts behind Proofpoint or Mimecast for Outreach.io?',
        a: 'Yes. Giggal.ai specializes in catch-all domains and detects 12 Secure Email Gateways including Proofpoint, Mimecast, Barracuda, and Cisco IronPort at 98.5% accuracy.',
      },
      {
        q: 'How many rows can I clean per upload for Outreach.io?',
        a: 'Outreach supports up to 100,000 rows per Bulk Create CSV, while Giggal.ai processes up to 50,000 rows per upload so you can clean an entire enterprise list in one or two fast batches.',
      },
      {
        q: 'Should sales ops upload Role-Based addresses into Outreach.io?',
        a: 'Usually no. Shared mailboxes like info@ or sales@ inflate spam complaint risk across enterprise buyers. Giggal.ai marks Role-Based contacts so you can segment them easily.',
      },
      {
        q: 'Does Giggal.ai charge for Unknown verification results?',
        a: 'No. Any check returning Unknown due to temporary greylisting is automatically refunded 1 credit.',
      },
      {
        q: 'How can my RevOps team benchmark Giggal.ai accuracy on an Outreach sample?',
        a: 'Create a free account with 1,000 complimentary credits (no credit card needed) and run a sample UTF-8 export directly through Bulk Email Verifier.',
      },
    ],
  },
]

export const VERIFY_FOR_WAVE2_MAP: Record<VerifyForWave2Slug, VerifyForWave2Config> = VERIFY_FOR_WAVE2_LIST.reduce(
  (acc, item) => {
    acc[item.slug] = item
    return acc
  },
  {} as Record<VerifyForWave2Slug, VerifyForWave2Config>,
)

export const EXISTING_VERIFY_FOR_TOOLS: { name: string; slug: string }[] = [
  { name: 'Woodpecker', slug: 'woodpecker' },
  { name: 'Smartlead', slug: 'smartlead' },
  { name: 'Mailmeteor', slug: 'mailmeteor' },
  { name: 'Lemlist', slug: 'lemlist' },
  { name: 'GMass', slug: 'gmass' },
  { name: 'Mailshake', slug: 'mailshake' },
  { name: 'Saleshandy', slug: 'saleshandy' },
  { name: 'QuickMail', slug: 'quickmail' },
  { name: 'Close CRM', slug: 'close' },
  { name: 'Overloop', slug: 'overloop' },
]
