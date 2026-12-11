import type { FaqItem } from '@/components/landing/FaqAccordion'

export type EmailTypeSlug = 'no-reply-emails' | 'ai-managed-mailboxes' | 'email-abuse'

export interface ExternalResourceLink {
  title: string
  sourceName: string
  kind: 'Official Docs' | 'RFC Standard' | 'YouTube Guide' | 'ESP Guide'
  url: string
  description: string
}

export interface ComparisonMatrixRow {
  attribute: string
  standardSetup: string
  riskyBehavior: string
  recommendedFix: string
}

export interface PrefixOrSignalRow {
  signal: string
  category: string
  deliverabilityImpact: string
  handlingRule: string
}

export interface EmailTypeSpokeConfig {
  slug: EmailTypeSlug
  shortName: string
  heroTitlePrefix: string
  heroTitleAccent: string
  heroSummary: string
  metaTitle: string
  metaDescription: string
  primaryKeyword: string
  secondaryKeywords: string[]
  stats: { v: string; l: string }[]
  section1Heading: string
  section1Intro: string[]
  section1Bullets: string[]
  section2Heading: string
  section2Intro: string
  steps: { stepTitle: string; stepDetail: string }[]
  section3Heading: string
  section3Paragraphs: string[]
  section4Heading: string
  section4Paragraphs: string[]
  matrixHeading: string
  matrixSubtitle: string
  matrixHeaders: [string, string, string, string]
  matrixRows: ComparisonMatrixRow[]
  signalsHeading: string
  signalsSubtitle: string
  signalsHeaders: [string, string, string, string]
  signalRows: PrefixOrSignalRow[]
  bestPracticesHeading: string
  bestPractices: { title: string; detail: string }[]
  crossToolNote: string
  crossToolHref: string
  crossToolLabel: string
  externalResources: ExternalResourceLink[]
  faqs: FaqItem[]
}

export const EMAIL_TYPE_SPOKES: EmailTypeSpokeConfig[] = [
  {
    slug: 'no-reply-emails',
    shortName: 'No-Reply Emails',
    heroTitlePrefix: 'No-reply email addresses:',
    heroTitleAccent: 'deliverability, Reply-To, and compliance',
    heroSummary:
      'Sending transactional or marketing campaigns from noreply@ or do-not-reply@ blocks recipient replies, lowers Gmail and Outlook engagement signals, and increases spam complaints. Learn how Reply-To headers, CAN-SPAM, GDPR, and email verification keep noreply mail compliant without hurting sender reputation.',
    metaTitle: 'No-Reply Emails: Deliverability & Reply-To | Giggal.ai',
    metaDescription:
      'Why noreply@ and do-not-reply@ addresses hurt engagement and spam placement, plus CAN-SPAM, GDPR, and Reply-To header fixes for automated email.',
    primaryKeyword: 'noreply email',
    secondaryKeywords: [
      'no-reply email address',
      'do-not-reply email',
      'noreply email deliverability',
      'Reply-To header setup',
      'stop using noreply email',
    ],
    stats: [
      { v: '0% reply rate', l: 'Blocked replies strip positive inbox engagement signals from Gmail and Outlook filters' },
      { v: 'Higher spam clicks', l: 'Recipients who cannot reply click Report Spam instead, threatening your 0.3% Google ceiling' },
      { v: 'Reply-To fix', l: 'Separating From identity from a routed Reply-To desk keeps human answers open safely' },
    ],
    section1Heading: 'What is a noreply email and why does it hurt deliverability?',
    section1Intro: [
      'A noreply email address (typically formatted as noreply@yourdomain.com or do-not-reply@yourdomain.com) is an outbound sender identity backed by an unmonitored mailbox, an automatic rejection script, or a rule that drops all incoming mail. Organizations adopt a noreply email address to shield support teams from thousands of out-of-office auto-replies, automated challenge responses, and customer questions arriving on password resets or order alerts.',
      'Even though a no-reply email address passes SPF, DKIM, and DMARC checks cleanly when properly configured, modern mailbox providers judge sender reputation on recipient interaction as well as authentication. Google, Microsoft, and Yahoo algorithms observe whether real subscribers open, star, move to Primary, and reply directly to messages. When an inbound customer hits Reply and receives an instant automated refusal or silence, those trust signals evaporate.',
      'Infrastructure leaders such as Postmark and Mailchimp document this drop clearly: Mailchimp notes that blocking replies eliminates two-way conversation that helps webmail clients add your brand to safe contact lists, while Postmark advises replacing dead-end noreply addresses with monitored support or team mailboxes.',
    ],
    section1Bullets: [
      'Blocked engagement signals: Gmail and Outlook treat direct customer replies as one of the strongest positive trust indicators when sorting inbox tabs.',
      'Higher Report Spam rates: Subscribers trying to fix an invoice error or cancel a subscription click Report Spam immediately when their reply bounces.',
      'Inbound lead-list danger: Sending cold outbound campaigns to noreply@ addresses scraped from alerts or vendor domains wastes send credits and triggers zero human replies.',
      'Phishing impersonation target: Threat actors routinely mimic branded no-reply addresses such as billing notices to trick victims, increasing scrutiny from automated security scanners.',
    ],
    section2Heading: 'How to replace a noreply email with a proper Reply-To setup',
    section2Intro:
      'Follow this five-step architecture change to migrate legacy noreply@ notifications onto a monitored communication flow without drowning human staff in out-of-office auto-replies:',
    steps: [
      {
        stepTitle: 'Replace noreply@ in the From header with a descriptive address',
        stepDetail:
          'Switch your sender From header from noreply@company.com to a recognizable brand inbox such as hello@company.com, support@company.com, or notifications@company.com while keeping SPF and DKIM aligned to your verified subdomain.',
      },
      {
        stepTitle: 'Route replies cleanly via a dedicated Reply-To header',
        stepDetail:
          'Set the Reply-To email header to a separate helpdesk or CRM intake queue such as help@support.company.com. Email clients automatically send human replies to the Reply-To destination without disrupting your transactional sending logs.',
      },
      {
        stepTitle: 'Filter out-of-office messages automatically using Precedence and Auto-Submitted headers',
        stepDetail:
          'Instead of turning off all replies, configure your helpdesk filter rules to discard automated vacation responders tagged Auto-Submitted: auto-replied while opening support tickets strictly for genuine human replies.',
      },
      {
        stepTitle: 'Keep transactional notifications separate from marketing streams',
        stepDetail:
          'Route password resets, two-factor codes, and receipts through a dedicated transactional subdomain (for example mail.company.com) distinct from newsletter streams so promotional complaint fluctuations never delay urgent user codes.',
      },
      {
        stepTitle: 'Scrub noreply@ rows out of outbound sales and CRM contact lists',
        stepDetail:
          'On the receiving side, always filter noreply@, no-reply@, and do-not-reply@ strings out of B2B prospect uploads and signup forms so cold reps never waste send limits messaging unmonitored automation.',
      },
    ],
    section3Heading: 'Legal rules: CAN-SPAM vs. GDPR requirements for no-reply addresses',
    section3Paragraphs: [
      'Sending teams often ask whether a noreply email violates commercial messaging laws in the United States or the European Union. Under the U.S. Federal Trade Commission CAN-SPAM Act compliance rules, using a no-reply email is not explicitly banned on its own, provided your header fields ("From," "To," and "Reply-To") accurately identify the business, your subject line avoids deception, your physical postal address appears clearly, and every commercial email contains a working opt-out mechanism honored within 10 business days.',
      'Under European Union and UK GDPR rules, however, accountability and data subject rights apply directly. Recipients must be able to exercise rights of access, rectification, and withdrawal of consent cleanly. Relying on a broken do-not-reply loop that bounces unsubscribe requests or data inquiries creates compliance friction when recipients have no fast, obvious contact channel inside the message thread.',
      'Combining a clean one-click unsubscribe header (RFC 8058) alongside a monitored Reply-To helpdesk address satisfies both CAN-SPAM header accuracy and GDPR transparency standards simultaneously.',
    ],
    section4Heading: 'Handling noreply@ addresses sitting inside your prospect lists',
    section4Paragraphs: [
      'When your company sends outbound campaigns or manages user databases, noreply@ entries frequently creep in through web form scrapers, vendor directories, and transactional CC imports. Even when the target domain maintains a working MX server that technically accepts the email, sending cold B2B messages to a no-reply address creates zero sales value and risks hitting automated bounce traps or security filters.',
      'Using Giggal.ai alongside our browser Role Account Checker removes system-only no-reply and do-not-reply entries from B2B CSVs before launch, preserving your sender reputation and helping Google Workspace and Microsoft 365 complaint rates stay safely under 0.3%.',
    ],
    matrixHeading: 'No-reply sender configurations compared side by side',
    matrixSubtitle:
      'Compare how unmonitored noreply@ addresses perform against monitored Reply-To routing and dedicated support addresses across engagement, compliance, and deliverability.',
    matrixHeaders: ['Sender Configuration', 'Typical Implementation', 'Deliverability & UX Impact', 'Recommended Action'],
    matrixRows: [
      {
        attribute: 'Pure Blackhole Noreply',
        standardSetup: 'From: noreply@company.com with no inbox or silent drop.',
        riskyBehavior: 'Kills reply trust signals, frustrates customers, and pushes Report Spam clicks upward.',
        recommendedFix: 'Migrate immediately to a monitored brand address paired with ticketing filters.',
      },
      {
        attribute: 'Bounce-Back Do-Not-Reply',
        standardSetup: 'From: do-not-reply@ with automated 550 bounce rejection on replies.',
        riskyBehavior: 'Generates negative user experiences and looks opaque under GDPR contact reviews.',
        recommendedFix: 'Replace rejection script with a helpful Reply-To inbox routing to support.',
      },
      {
        attribute: 'Descriptive From + Reply-To Desk',
        standardSetup: 'From: hello@company.com, Reply-To: support-desk@company.com.',
        riskyBehavior: 'Works well when auto-responders are filtered; preserves two-way customer trust.',
        recommendedFix: 'Keep active as standard pattern for transactional receipts and newsletters.',
      },
      {
        attribute: 'Inbound Prospect List Containing noreply@',
        standardSetup: 'CRM or directory import containing vendor noreply@ entries.',
        riskyBehavior: 'Zero chance of human conversion and high risk of bounce-loop triggers.',
        recommendedFix: 'Strip before outbound campaigns using Giggal.ai verification and role filtering.',
      },
    ],
    signalsHeading: 'Common no-reply address variants and routing behaviors',
    signalsSubtitle:
      'Identify automated system local-parts encountered across signup validation and B2B list cleaning.',
    signalsHeaders: ['Address Prefix', 'System Role', 'Deliverability Risk', 'Clean Handling Policy'],
    signalRows: [
      {
        signal: 'noreply@ / no-reply@',
        category: 'Outbound Automation',
        deliverabilityImpact: 'Zero engagement on outbound; bounces replies back on many hosts',
        handlingRule: 'Suppress from B2B sales lists; migrate own outbound to monitored Reply-To.',
      },
      {
        signal: 'do-not-reply@ / donotreply@',
        category: 'Alert / Receipt Sender',
        deliverabilityImpact: 'Unmonitored queue; hurts subscriber trust and complaint ratios',
        handlingRule: 'Block in outbound prospect CSVs and signup forms expecting human owners.',
      },
      {
        signal: 'mailer-daemon@ / bounce@',
        category: 'System Return Address',
        deliverabilityImpact: 'Triggers mail loops or rejection errors if mailed directly',
        handlingRule: 'Remove permanently from any CRM, newsletter, or sequence list.',
      },
      {
        signal: 'notifications@ / alerts@',
        category: 'Event Pipeline',
        deliverabilityImpact: 'Occasionally accepts incoming replies into CRM; mixed complaint risk',
        handlingRule: 'Exclude from cold outreach unless paired with a clear Reply-To human desk.',
      },
    ],
    bestPracticesHeading: 'Operational standards for replacing no-reply senders',
    bestPractices: [
      {
        title: 'Filter out-of-office noise cleanly',
        detail:
          'Configure ticketing rules for Auto-Submitted and X-Auto-Response-Suppress headers so support staff never drown in automated vacation alerts.',
      },
      {
        title: 'Honor RFC 8058 one-click unsubscribe',
        detail:
          'Add List-Unsubscribe and List-Unsubscribe-Post headers on all bulk campaigns so Gmail and Yahoo readers see an instant opt-out link instead of clicking Spam.',
      },
      {
        title: 'Strip inbound no-reply leads early',
        detail:
          'Filter system prefixes out of incoming B2B CSVs using our Role Account Checker paired with live Giggal.ai mailbox verification before sending.',
      },
    ],
    crossToolNote: 'Need to strip noreply@, no-reply@, and system prefixes out of a live CSV right now?',
    crossToolHref: '/role-account-checker',
    crossToolLabel: 'Open Free Role Account Checker',
    externalResources: [
      {
        title: 'Why You Should Stop Using No-Reply Email Addresses',
        sourceName: 'Postmark',
        kind: 'ESP Guide',
        url: 'https://postmarkapp.com/blog/no-no-reply',
        description:
          'Engineering and deliverability analysis explaining why blocking customer replies damages two-way trust signals and inbox placement.',
      },
      {
        title: 'What to Know About Using a No-Reply Email',
        sourceName: 'Mailchimp Resources',
        kind: 'ESP Guide',
        url: 'https://mailchimp.com/resources/what-to-know-about-using-no-reply-email/',
        description:
          'Practical breakdown covering positive engagement benefits of replies, user frustration, and cleaner customer sender alternatives.',
      },
      {
        title: 'CAN-SPAM Act: A Compliance Guide for Business',
        sourceName: 'U.S. Federal Trade Commission',
        kind: 'Official Docs',
        url: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business',
        description:
          'Official FTC rules covering accurate From/Reply-To headers, commercial identification, physical addresses, and opt-out deadlines.',
      },
      {
        title: 'Email Compliance Standards: CAN-SPAM, GDPR & Permissions',
        sourceName: 'Mailchimp Compliance Guide',
        kind: 'ESP Guide',
        url: 'https://mailchimp.com/resources/email-compliance/',
        description:
          'Reference comparing US commercial email regulations against EU GDPR consent and data-subject transparency rules.',
      },
      {
        title: 'Noreply Email Explained: Risks & Alternatives',
        sourceName: 'Mailtrap (YouTube)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=vxALjjTtSCw',
        description:
          'Concise video walkthrough covering why noreply senders raise spam complaints and how Reply-To headers solve support overload.',
      },
    ],
    faqs: [
      {
        q: 'Why is sending from a noreply email bad for deliverability?',
        a: 'Mailbox providers like Gmail and Outlook track recipient engagement, including direct replies and adding senders to safe contact lists. A noreply email blocks two-way interaction, lowering engagement scores and prompting frustrated users to mark messages as spam.',
      },
      {
        q: 'Is using a noreply@ email address illegal under CAN-SPAM or GDPR?',
        a: 'Under the FTC CAN-SPAM Act, a noreply address is legal if headers are accurate, your physical address appears, and a working unsubscribe mechanism is included. Under GDPR, however, blocking contact paths makes responding to user consent and data access requests harder.',
      },
      {
        q: 'How can transactional teams stop flooding support without using noreply@?',
        a: 'Use a descriptive From identity such as updates@ or orders@ paired with a Reply-To header pointing to a helpdesk inbox that filters automated vacation responders using Auto-Submitted headers.',
      },
      {
        q: 'Does a noreply email pass SPF, DKIM, and DMARC authentication?',
        a: 'Yes, technically authentication depends on DNS records and domain alignment, not the mailbox name. However, poor user engagement and higher spam complaints from noreply behavior still erode your domain reputation over time.',
      },
      {
        q: 'Should cold sales teams send emails to noreply@ addresses in B2B lists?',
        a: 'No. No-reply mailboxes scraped from vendor directories or signup forms do not belong to decision makers. Strip them before sequence enrollment so you preserve daily send caps and avoid complaint triggers.',
      },
      {
        q: 'Can an email verifier check whether a noreply@ address exists?',
        a: 'Standard mailbox verification checks whether the server accepts mail for that address, while role-account detection flags automated prefixes like noreply@, no-reply@, and do-not-reply@ so lists stay segmented cleanly.',
      },
      {
        q: 'What is the best alternative sender address to noreply@?',
        a: 'For automated notifications or receipts, use support@, hello@, billing@, or team@ paired with helpdesk routing rules and a clear customer portal link.',
      },
      {
        q: 'How can I clean existing B2B lists that mix noreply@ and regular emails?',
        a: 'Pass your CSV through Giggal.ai Role Account Checker for local browser filtering and run full Giggal.ai Bulk Email Verification to check catch-all and gateway-protected corporate contacts at 98.5% accuracy.',
      },
    ],
  },
  {
    slug: 'ai-managed-mailboxes',
    shortName: 'AI-Managed Mailboxes',
    heroTitlePrefix: 'AI-managed mailboxes:',
    heroTitleAccent: 'Apple Intelligence, Gemini, and inbox screening',
    heroSummary:
      'Apple Mail Intelligence Summaries, Gmail Gemini overviews, and AI executive assistants now read, summarize, and prioritize emails before humans ever click open. Learn how AI-managed mailboxes evaluate sender authentication, plain-text hierarchy, and list verification.',
    metaTitle: 'AI-Managed Mailboxes & Inbox Screening Guide | Giggal.ai',
    metaDescription:
      'How Apple Intelligence Mail, Gmail Gemini summaries, and AI inbox assistants screen emails, plus authentication and verification steps for inbox placement.',
    primaryKeyword: 'AI-managed mailboxes',
    secondaryKeywords: [
      'AI email inbox screening',
      'Apple Intelligence Mail summaries',
      'Gmail Gemini email triage',
      'AI inbox assistant deliverability',
      'Priority Messages Apple Mail',
    ],
    stats: [
      { v: 'Pre-open triage', l: 'Apple Mail and Gemini generate multi-line summaries directly in list previews before open' },
      { v: 'Priority sorting', l: 'AI categorizers promote verified human conversations above unauthenticated automated blasts' },
      { v: 'Text over images', l: 'On-device AI models extract live HTML text cleanly while ignoring graphic-only banner images' },
    ],
    section1Heading: 'What are AI-managed mailboxes and how do they read your mail?',
    section1Intro: [
      'An AI-managed mailbox is any consumer or business inbox protected and organized by embedded machine intelligence layers that summarize threads, classify priority, draft automated replies, or quarantine unwanted sales outreach before a human user reads the message. Rather than relying only on static keyword spam rules, modern inboxes deploy large language models both inside the cloud and directly on user hardware.',
      'Two massive platform changes accelerated this shift across B2B and B2C delivery: Apple Intelligence in Apple Mail (introduced across iOS 18.1, iPadOS 18.1, and macOS Sequoia 15.1+) and Gemini inside Google Workspace Gmail. On Apple devices, Apple Mail generates automatic summary snippets underneath unread subjects, displays a Summarize button on open threads, and surfaces urgent invitations or shipping deadlines into a Priority Messages stack.',
      'Inside Google Workspace, Gemini in Gmail analyzes long conversation chains via the side panel, extracts action items directly for users, and pairs with Google sender reputation filters to keep cluttered bulk mail out of focused work views.',
    ],
    section1Bullets: [
      'List-view summary replacement: Apple Mail often replaces custom marketing pre-header lines with an AI-generated factual summary derived from the opening body paragraphs.',
      'Automatic Inbox Categories: Native categorization groups incoming messages into Primary, Transactions, Updates, and Promotions based on sender pattern and content structure.',
      'B2B AI executive gatekeepers: Founders and VPs increasingly deploy AI triage agents and calendar screeners that auto-reply, ask verification questions, or archive suspicious cold pitches.',
      'Zero tolerance for unverified lists: High bounce spikes or failed SPF/DKIM/DMARC authentication prevent messages from ever reaching the AI Priority evaluation tier.',
    ],
    section2Heading: 'How to prepare campaigns for AI-managed mailboxes step by step',
    section2Intro:
      'Adapt your email authentication, copy layout, and pre-send list verification to reach human readers past Apple Intelligence, Gmail Gemini, and B2B AI inbox screeners:',
    steps: [
      {
        stepTitle: 'Pass strict SPF, DKIM, and aligned DMARC authentication',
        stepDetail:
          'Google bulk sender rules and Microsoft Defender checks require aligned SPF and DKIM records plus an enforced DMARC policy. Unauthenticated messages are filtered into spam folders before Gemini or Apple Priority filters consider them.',
      },
      {
        stepTitle: 'Verify every prospect mailbox cleanly before queuing outreach',
        stepDetail:
          'Run every B2B CSV through Giggal.ai to remove dead accounts and verify catch-all corporate addresses at 98.5% accuracy. Clean delivery keeps bounce counts below 2% and avoids tripping AI behavioral anomaly detectors.',
      },
      {
        stepTitle: 'Write clear, live-text opening lines for AI summarizers',
        stepDetail:
          'Place the core offer, context, or meeting time directly inside live HTML body text within the first two sentences. AI preview models read raw DOM text cleanly and skip clever slogans hidden inside PNG hero banners.',
      },
      {
        stepTitle: 'Pair concise alt attributes with structured semantic HTML',
        stepDetail:
          'When sending visual newsletters or receipts, ensure product graphics carry descriptive alt text and clear headings so summarization engines extract pricing, dates, and action links accurately.',
      },
      {
        stepTitle: 'Handle AI screener challenge replies gracefully',
        stepDetail:
          'Watch your inbound sequencer replies for AI gatekeeper challenges or assistant summaries. Clean CRM hygiene prevents repeated automated follow-ups from hitting bots endlessly and inflating complaint scores.',
      },
    ],
    section3Heading: 'Apple Mail Intelligence vs. Gmail Gemini vs. B2B AI screeners',
    section3Paragraphs: [
      'Each AI ecosystem inspects email differently. Apple Intelligence runs primary classification and summarization locally on Apple Silicon (iPhone 15 Pro/16 series, M-series iPads and Macs) or Private Cloud Compute, generating short factual previews across inbox categories without relying on remote tracking pixels. Senders relying purely on marketing open pixels lose visibility cleanly because Mail Privacy Protection pre-fetches pixels while AI summarizes the text directly.',
      'Google Workspace with Gemini operates inside the cloud Gmail interface, helping knowledge workers summarize multi-reply threads, pull invoice or schedule specifics from attachments, and draft context-aware replies. Messages already authenticated and placed in Primary gain fast AI visibility, whereas repetitive mass templates land buried in Promotions or Spam.',
      'In addition, B2B executives increasingly connect third-party AI executive assistants (such as automated inbox triage bots connected via OAuth) that respond on behalf of busy buyers, filter vague cold pitches, and surface verified referrals or crisp problem-focused messages.',
    ],
    section4Heading: 'Why list verification matters even more under AI screening',
    section4Paragraphs: [
      'AI-managed filters judge domain-wide sender trustworthiness holistically. When an outbound team fires campaigns at uncleaned lists containing 15% dead addresses, role mailboxes, or expired catch-all domains, the resulting bounce velocity lowers domain reputation scores across Google Postmaster and Microsoft SNDS.',
      'Once your domain reputation slips under AI scrutiny, even well-written, personalized emails to genuine executives bypass Primary placement completely. Using Giggal.ai to clean lists beforehand protects your sender domain, resolves catch-alls behind Proofpoint and Mimecast, and keeps bounce rates below 3%.',
    ],
    matrixHeading: 'AI inbox layer behaviors and sender impacts compared',
    matrixSubtitle:
      'Review how major AI email ecosystems evaluate incoming messages and what technical hygiene keeps placement healthy.',
    matrixHeaders: ['AI Inbox System', 'How Messages Are Processed', 'Impact on Outbound Metrics', 'Required Sender Fix'],
    matrixRows: [
      {
        attribute: 'Apple Intelligence (Mail App)',
        standardSetup: 'On-device summaries replace pre-header previews; Priority highlights time-sensitive messages.',
        riskyBehavior: 'Hype fluff and image-only headers look confusing or vague when summarized into two lines.',
        recommendedFix: 'Lead with crisp live text (dates, concrete problem, specific action) in paragraph one.',
      },
      {
        attribute: 'Gmail Gemini (Workspace)',
        standardSetup: 'Side-panel thread summarization, action extraction, and smart categorization.',
        riskyBehavior: 'High bounce or spam rates relegate sender domains below Primary consideration.',
        recommendedFix: 'Verify lists via Giggal.ai, keep spam under 0.3%, and maintain aligned DMARC/DKIM.',
      },
      {
        attribute: 'B2B AI Triage Assistants',
        standardSetup: 'OAuth inbox agents archive generic pitches and escalate clear, verified business requests.',
        riskyBehavior: 'Deceptive subject lines or unverified mass drips get auto-archived instantly.',
        recommendedFix: 'Segment named buyers cleanly, remove Role-Based aliases, and avoid deceptive Re: tricks.',
      },
      {
        attribute: 'Enterprise Gateway + AI Scanners',
        standardSetup: 'Proofpoint, Mimecast, or Microsoft Defender inspect links, headers, and sender domain trust.',
        riskyBehavior: 'Sending to dead mailboxes behind catch-all gateways burns perimeter sender scores.',
        recommendedFix: 'Pre-verify corporate accounts through Giggal.ai SEG and catch-all checks.',
      },
    ],
    signalsHeading: 'Signals AI screeners look for when ranking incoming email',
    signalsSubtitle:
      'Understand technical and content cues used by modern inbox models to separate wanted business mail from noise.',
    signalsHeaders: ['Evaluation Cue', 'Where AI Inspects It', 'Positive Inbox Signal', 'Negative / Spam Signal'],
    signalRows: [
      {
        signal: 'Domain Auth Alignment',
        category: 'SPF, DKIM, DMARC Headers',
        deliverabilityImpact: 'Supports Primary and Priority evaluation eligibility',
        handlingRule: 'Publish aligned SPF/DKIM plus strict DMARC monitoring across every sending domain.',
      },
      {
        signal: 'Opening Body Plain Text',
        category: 'First 150 to 300 Characters',
        deliverabilityImpact: 'Directly populates Apple Mail and Gemini summary lines',
        handlingRule: 'State clear intent immediately in real text rather than burying inside hero graphics.',
      },
      {
        signal: 'Domain Bounce & Complaint History',
        category: 'Provider Telemetry',
        deliverabilityImpact: 'Determines whether emails enter inbox vs. spam quarantine',
        handlingRule: 'Clean lists with Giggal.ai beforehand so bounces remain safely under 2%.',
      },
      {
        signal: 'Two-Way Reply History',
        category: 'Thread Depth & Reply-To',
        deliverabilityImpact: 'Signals active business relationship to Gemini and Apple Priority',
        handlingRule: 'Send from monitored replies and avoid dead blackhole noreply@ sender identities.',
      },
    ],
    bestPracticesHeading: 'Deliverability checklist for AI-screened B2B outreach',
    bestPractices: [
      {
        title: 'Audit authentication before every wave',
        detail:
          'Verify SPF lookup limits, 2048-bit DKIM keys, and DMARC alignment cleanly using our free DNS diagnostics before sending into enterprise inboxes.',
      },
      {
        title: 'Keep message copy scannable as text',
        detail:
          'Avoid image-heavy templates with thin text ratios so Apple Intelligence and Gemini summarize your message accurately in list previews.',
      },
      {
        title: 'Eliminate bounce spikes upfront',
        detail:
          'Verify catch-all corporate domains and Mimecast/Proofpoint recipients through Giggal.ai so negative delivery telemetry never downgrades AI placement.',
      },
    ],
    crossToolNote: 'Verify SPF, DKIM, and DMARC authentication before AI inboxes score your domain.',
    crossToolHref: '/dmarc-checker',
    crossToolLabel: 'Check Your DMARC Record Free',
    externalResources: [
      {
        title: 'Get Started with Apple Intelligence in Mail (Priority & Summarize)',
        sourceName: 'Apple Support',
        kind: 'Official Docs',
        url: 'https://support.apple.com/guide/iphone/use-apple-intelligence-in-mail-iph057d5e515/ios',
        description:
          'Official Apple documentation covering supported devices, Priority Messages, inbox summaries, and user toggle settings.',
      },
      {
        title: 'Collaborate with Gemini in Gmail (Summarize & Draft)',
        sourceName: 'Google Workspace Help',
        kind: 'Official Docs',
        url: 'https://support.google.com/mail/answer/13952129',
        description:
          'Official Google Help article explaining how Gemini summarizes long Gmail threads, extracts key takeaways, and assists inbox triage.',
      },
      {
        title: 'Google Email Sender Guidelines (Spam & Auth Ceiling)',
        sourceName: 'Google Workspace Support',
        kind: 'Official Docs',
        url: 'https://support.google.com/mail/answer/81126',
        description:
          'Mandatory authentication, one-click unsubscribe, and spam complaint thresholds required to pass Google filtering.',
      },
      {
        title: 'Microsoft Defender Email Authentication Overview',
        sourceName: 'Microsoft Learn',
        kind: 'Official Docs',
        url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about',
        description:
          'Official Microsoft documentation detailing SPF, DKIM, and DMARC verification across Microsoft 365 mailboxes.',
      },
      {
        title: 'How to Summarize Messages Using Apple Intelligence',
        sourceName: 'YouTube Guide (Tech Life Unity)',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=1wi4Pq14AYM',
        description:
          'Visual walkthrough showing how Apple Intelligence renders thread summaries and inbox previews directly inside Mail.',
      },
    ],
    faqs: [
      {
        q: 'Do Apple Intelligence Mail summaries replace my email preview text?',
        a: 'Yes, on supported Apple devices with Apple Intelligence active, Apple Mail often replaces static pre-header text with an AI-generated summary of the message opening inside the inbox list.',
      },
      {
        q: 'Can AI-managed mailboxes hurt email open tracking accuracy?',
        a: 'Yes. Combined with Apple Mail Privacy Protection pixel caching and automated AI pre-processing, raw open rates are unreliable. Focus instead on verified delivery, reply rates, and conversion metrics.',
      },
      {
        q: 'How does Gemini in Gmail decide which details to show in summaries?',
        a: 'Gemini reads live structured text inside email threads, highlighting core requests, action items, dates, and decisions while ignoring text locked inside image graphics.',
      },
      {
        q: 'Should cold sales teams send emails to AI executive assistants or skip them?',
        a: 'Keep outreach focused, factual, and strictly compliant. When an AI assistant screens an inbox, deceptive subject prefixes or generic blasts get auto-archived, whereas verified domain identity and clear value lines pass triage.',
      },
      {
        q: 'Why does pre-send email verification still matter for AI inboxes?',
        a: 'If your outreach hits 10% dead addresses and hard bounces, mailbox providers lower your global domain reputation, sending your messages straight to Spam before AI Priority filters ever inspect them.',
      },
      {
        q: 'What authentication protocols are mandatory before sending into Gmail and M365?',
        a: 'You need aligned SPF, 1024-bit or 2048-bit DKIM signing, and at least a published DMARC policy (p=none, p=quarantine, or p=reject) across every active sending domain.',
      },
      {
        q: 'Can Giggal.ai verify corporate mailboxes sitting behind Microsoft Defender or Proofpoint?',
        a: 'Yes. Giggal.ai checks catch-all corporate setups and 15 Secure Email Gateways including Proofpoint, Mimecast, Barracuda, and Microsoft gateways at 98.5% accuracy.',
      },
      {
        q: 'How many free credits can I use to verify a list before sending?',
        a: 'New Giggal.ai accounts receive 1,000 free credits with no card required, and credits never expire.',
      },
    ],
  },
  {
    slug: 'email-abuse',
    shortName: 'Email Abuse & FBL',
    heroTitlePrefix: 'Email abuse addresses:',
    heroTitleAccent: 'RFC 2142 compliance, ARF, and feedback loops',
    heroSummary:
      'Every domain operating mail infrastructure relies on RFC 2142 abuse@ and postmaster@ mailboxes plus ISP Feedback Loops (Yahoo CFL, Microsoft JMRP/SNDS, Google Feedback-ID) to process spam complaints cleanly. Learn how to monitor abuse@ while purging abuse addresses from outbound prospect lists.',
    metaTitle: 'Email Abuse Addresses (abuse@), ARF & FBL Guide | Giggal.ai',
    metaDescription:
      'Guide to RFC 2142 abuse@ and postmaster@ mailboxes, RFC 5965 Abuse Reporting Format (ARF), Yahoo CFL, Microsoft JMRP/SNDS, and Google Feedback-ID.',
    primaryKeyword: 'abuse email address',
    secondaryKeywords: [
      'RFC 2142 abuse postmaster',
      'email feedback loop FBL',
      'RFC 5965 Abuse Reporting Format',
      'Yahoo Complaint Feedback Loop',
      'Microsoft JMRP SNDS',
    ],
    stats: [
      { v: 'RFC 2142', l: 'Mandates active abuse@ and postmaster@ mailboxes for domain network and security complaints' },
      { v: 'RFC 5965 ARF', l: 'Standard machine-readable format ISPs use to deliver real-time spam complaint notifications' },
      { v: 'Under 0.3%', l: 'Google Workspace bulk spam complaint ceiling monitored across Gmail Feedback Loop telemetry' },
    ],
    section1Heading: 'What are abuse@ addresses, postmaster@, and RFC 2142 rules?',
    section1Intro: [
      'Published by the IETF in May 1997, RFC 2142 (Mailbox Names for Common Services, Roles and Functions) defines standard administrative email addresses that domain owners operate so external mail networks, abuse desks, and recipients always know where to report technical problems or unwanted messages. Under Section 4 (Network Operations) and RFC 5321 mail rules, postmaster@yourdomain.com handles mail transport failures, while abuse@yourdomain.com handles inappropriate network activity and spam complaints.',
      'Maintaining an active, monitored abuse@ email address has two completely opposite rules depending on whether you are receiving mail or sending outreach campaigns. On your own sending domains, failing to host and read abuse@ and postmaster@ blinds your IT team to blacklist warnings, compromised accounts, and automated ISP notifications.',
      'On outbound prospect or marketing lists, however, sending unsolicited promotional emails to another company’s abuse@, postmaster@, security@, or noc@ address routes your message straight into security operations desks and spam trap auditors, resulting in fast complaint reports or DNSBL blocklist entries.',
    ],
    section1Bullets: [
      'RFC 2142 mandatory routing: abuse@ handles spam and policy abuse incidents; postmaster@ handles transport diagnostics; hostmaster@ handles DNS notices.',
      'Abuse Reporting Format (ARF / RFC 5965): Standardized three-part MIME structure allowing mail servers and ESPs to parse and auto-suppress complainers programmatically.',
      'Zero tolerance on outbound lists: Never upload abuse@, postmaster@, compliance@, or security@ rows into cold outbound sequences or newsletters.',
      'Subdomain visibility: Publish aligned DMARC reporting addresses (rua= / ruf=) alongside active abuse@ monitoring so spoofing attempts get caught within hours.',
    ],
    section2Heading: 'How to configure ISP Feedback Loops (Yahoo, Microsoft, Google) step by step',
    section2Intro:
      'Follow this five-step compliance workflow to connect official ISP Feedback Loops (FBLs) cleanly across your mail infrastructure and purge abuse@ targets from outbound data:',
    steps: [
      {
        stepTitle: 'Provision and actively monitor abuse@ and postmaster@ on your sending domains',
        stepDetail:
          'Verify that abuse@yourdomain.com and postmaster@yourdomain.com accept external messages reliably (without blocking legitimate alerts behind aggressive spam rules) and route into a monitored operations desk.',
      },
      {
        stepTitle: 'Enroll your DKIM domains in Yahoo Sender Hub Complaint Feedback Loop (CFL)',
        stepDetail:
          'Visit senders.yahooinc.com, create a domain profile, confirm DNS ownership, and map your DKIM signing domain (d= selector) to a dedicated FBL endpoint address so Yahoo and AOL spam complaints return in ARF format.',
      },
      {
        stepTitle: 'Register sending IP ranges with Microsoft SNDS and JMRP',
        stepDetail:
          'Inside Microsoft Smart Network Data Services (SNDS), verify ownership of your dedicated outbound IP blocks and enroll in the Junk Mail Reporting Program (JMRP) to track Outlook and Hotmail complaint rates and trap hits.',
      },
      {
        stepTitle: 'Include the Feedback-ID header for Google Postmaster FBL telemetry',
        stepDetail:
          'Note that Gmail does not emit traditional user-level ARF emails to senders for privacy reasons. Instead, high-volume DKIM senders embed a structured Feedback-ID header (syntax a:b:c:SenderId, up to three optional IDs plus unique SenderId) to inspect aggregated complaint rates inside Google Postmaster Tools.',
      },
      {
        stepTitle: 'Automate FBL suppression and scrub abuse@ rows from lead lists',
        stepDetail:
          'Connect your FBL intake parser to automatically mark complaining recipients as suppressed immediately on complaint receipt, while cleaning outgoing B2B lists via Giggal.ai Role Account Checker so abuse@ targets never enter campaigns.',
      },
    ],
    section3Heading: 'Understanding RFC 5965 Abuse Reporting Format (ARF)',
    section3Paragraphs: [
      'When a Yahoo, AOL, or Outlook user clicks Report Spam inside their inbox, the ISP packages the incident using RFC 5965 (An Extensible Format for Email Feedback Reports), known universally as ARF. Instead of forwarding unstructured text, an ARF message contains three clean MIME sections inside multipart/report (with report-type=feedback-report).',
      'Part one provides a brief human-readable explanation of the abuse notice; part two carries machine-readable key-value headers (Feedback-Type: abuse, User-Agent, Version, Arrival-Date, Original-Rcpt-To, and Source-IP); and part three encloses the offending original email headers or full message so your ESP identifies the exact campaign, customer ID, and timestamp automatically.',
      'Modern privacy rules sometimes redact Original-Rcpt-To on specific ISP feeds, making custom tracking headers such as Feedback-ID or X-Campaign-ID needed for attributing which campaign or sub-client triggered the spam button.',
    ],
    section4Heading: 'Separating compliance mailboxes from outbound prospecting data',
    section4Paragraphs: [
      'One common mistake among growth teams scraping corporate websites or WHOIS/support directories is treating every @company.com email on a footer as a cold sales lead. Websites frequently publish abuse@domain.example, security@domain.example, or webmaster@domain.example directly inside footer HTML, robots/security manifests, or public DNS SOA records.',
      'Running bulk B2B CSVs through Giggal.ai alongside our local Role Account Checker flags and isolates RFC 2142 compliance accounts automatically so outbound campaigns reach real business contacts while keeping domain complaints safely below 0.1% to 0.3%.',
    ],
    matrixHeading: 'Major ISP Feedback Loop architectures compared',
    matrixSubtitle:
      'Compare how Yahoo, Microsoft, and Google implement abuse complaint reporting, prerequisites, and telemetry visibility.',
    matrixHeaders: ['Provider Program', 'Enrollment Mechanism', 'Output Format', 'Privacy & Setup Notes'],
    matrixRows: [
      {
        attribute: 'Yahoo Sender Hub CFL',
        standardSetup: 'Domain verification via DNS + DKIM d= domain mapping.',
        riskyBehavior: 'Unauthenticated or unsigned mail receives zero Yahoo/AOL FBL complaints.',
        recommendedFix: 'Sign all mail with aligned DKIM and map Feedback Loop endpoint cleanly.',
      },
      {
        attribute: 'Microsoft SNDS & JMRP',
        standardSetup: 'Dedicated IP block ownership verification inside SNDS portal.',
        riskyBehavior: 'Shared pool users rely on their ESP to manage IP-level JMRP suppression.',
        recommendedFix: 'Dedicated IP senders register all blocks in SNDS + JMRP directly.',
      },
      {
        attribute: 'Google Postmaster FBL',
        standardSetup: 'DKIM-signed mail embedding structured Feedback-ID header.',
        riskyBehavior: 'No per-user ARF emails emitted; blind campaigns miss aggregate spam spikes.',
        recommendedFix: 'Add Feedback-ID headers and monitor spam rates under 0.3% daily.',
      },
      {
        attribute: 'Inbound abuse@ / postmaster@',
        standardSetup: 'Active mailbox on custom domain receiving RFC 2142 notices.',
        riskyBehavior: 'Bouncing or dropping inbound abuse@ blocks blacklist and ESP compliance notices.',
        recommendedFix: 'Route abuse@ and postmaster@ to monitored ops tickets continuously.',
      },
    ],
    signalsHeading: 'RFC 2142 network & security mailboxes you must understand',
    signalsSubtitle:
      'Reference standard IETF network role addresses covering inbound obligation vs. strict outbound suppression.',
    signalsHeaders: ['Role Mailbox', 'RFC 2142 Purpose', 'Own Domain Rule', 'Outbound List Rule'],
    signalRows: [
      {
        signal: 'abuse@',
        category: 'RFC 2142 Security / Spam',
        deliverabilityImpact: 'Primary endpoint for ISP complaints, phishing alerts, and abuse notices',
        handlingRule: 'Monitor strictly on own domains; permanently exclude from all outbound lists.',
      },
      {
        signal: 'postmaster@',
        category: 'RFC 2142 / 5321 Mail Ops',
        deliverabilityImpact: 'Mandatory transport admin mailbox; tested by anti-spam auditors',
        handlingRule: 'Ensure inbox exists and resolves on every mail domain; suppress on sales CSVs.',
      },
      {
        signal: 'hostmaster@ / webmaster@',
        category: 'RFC 2142 DNS & HTTP',
        deliverabilityImpact: 'Listed publicly in DNS SOA and technical site records; scraped often',
        handlingRule: 'Keep active if referenced in DNS records; never enroll in outbound campaigns.',
      },
      {
        signal: 'security@ / noc@',
        category: 'RFC 2142 Security Ops',
        deliverabilityImpact: 'Monitored by SOC/network engineers who report unsolicited bulk mail fast',
        handlingRule: 'Suppress across CRM and cold outreach CSV exports before every campaign.',
      },
    ],
    bestPracticesHeading: 'Abuse desk & Feedback Loop best practices for senders',
    bestPractices: [
      {
        title: 'Never bounce messages sent to postmaster@ or abuse@',
        detail:
          'Some blocklists test domain RFC 2142 compliance before evaluating delisting appeals. Always keep postmaster@ and abuse@ reachable and monitored.',
      },
      {
        title: 'Suppress FBL complaints in real time',
        detail:
          'Any recipient reported through Yahoo CFL or Microsoft JMRP ARF payloads should be added to your global suppression list immediately.',
      },
      {
        title: 'Check server IP DNSBL health routinely',
        detail:
          'Pair active abuse desk monitoring with regular blacklist scans using our IP Reputation Checker to spot listing events early.',
      },
    ],
    crossToolNote: 'Need to inspect mail server IPs across DNSBL blacklists and FCrDNS checks right now?',
    crossToolHref: '/ip-reputation-checker',
    crossToolLabel: 'Run Free IP Reputation Checker',
    externalResources: [
      {
        title: 'RFC 2142: Mailbox Names for Common Services, Roles and Functions',
        sourceName: 'IETF Datatracker',
        kind: 'RFC Standard',
        url: 'https://datatracker.ietf.org/doc/html/rfc2142',
        description:
          'Foundational IETF specification defining standard administrative addresses including abuse@, postmaster@, hostmaster@, and webmaster@.',
      },
      {
        title: 'RFC 5965: An Extensible Format for Email Feedback Reports (ARF)',
        sourceName: 'IETF Datatracker',
        kind: 'RFC Standard',
        url: 'https://datatracker.ietf.org/doc/html/rfc5965',
        description:
          'Technical specification governing standardized multipart/report ARF messages used by ISP feedback loops.',
      },
      {
        title: 'Yahoo Sender Hub: Complaint Feedback Loop (CFL) Setup',
        sourceName: 'Yahoo Sender Hub',
        kind: 'Official Docs',
        url: 'https://senders.yahooinc.com/complaint-feedback-loop/',
        description:
          'Official Yahoo/AOL guide explaining domain verification, DKIM mapping, and receiving ARF spam complaints.',
      },
      {
        title: 'Set Up Gmail Postmaster Feedback Loop (Feedback-ID Header)',
        sourceName: 'Google Workspace Support',
        kind: 'Official Docs',
        url: 'https://support.google.com/mail/answer/6254652',
        description:
          'Official Google documentation specifying Feedback-ID syntax and aggregate spam complaint telemetry in Postmaster Tools.',
      },
      {
        title: 'Microsoft Feedback Loops & Complaint Suppression Guide',
        sourceName: 'Microsoft Learn',
        kind: 'Official Docs',
        url: 'https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/feedback-loop',
        description:
          'Microsoft documentation explaining feedback loop behavior, suppression handling, and complaint protection.',
      },
      {
        title: 'Email Feedback Loop Explained (ARF, Yahoo, Outlook, Gmail)',
        sourceName: 'Mailtrap Blog & YouTube',
        kind: 'YouTube Guide',
        url: 'https://www.youtube.com/watch?v=ef9n0iAiRUg',
        description:
          'Practical video explanation covering how ISP Feedback Loops work, ARF structure, and keeping complaint rates safe.',
      },
    ],
    faqs: [
      {
        q: 'What is the difference between abuse@ and postmaster@ email addresses?',
        a: 'Under RFC 2142, postmaster@ handles mail delivery errors, bounce diagnostics, and transport troubleshooting, whereas abuse@ handles security incidents, spam reports, and policy abuse complaints.',
      },
      {
        q: 'Is every domain required to maintain abuse@ and postmaster@?',
        a: 'Mail transport standards (RFC 5321 and RFC 2142) mandate an active postmaster@ mailbox for domains handling email, and mailbox providers plus DNSBL operators expect an active abuse@ address for abuse notices.',
      },
      {
        q: 'What is an ISP Email Feedback Loop (FBL)?',
        a: 'An FBL notifies authorized senders whenever recipients click Report Spam inside supporting providers such as Yahoo, AOL, and Microsoft Outlook, letting senders suppress complainers automatically.',
      },
      {
        q: 'Why does Gmail handle its Feedback Loop differently from Yahoo and Microsoft?',
        a: 'For recipient privacy, Gmail does not return individual ARF reports identifying specific complaining users. Instead, bulk senders include a DKIM-signed Feedback-ID header to view aggregate spam rates in Google Postmaster Tools.',
      },
      {
        q: 'What is RFC 5965 Abuse Reporting Format (ARF)?',
        a: 'ARF is the three-part MIME message standard used by feedback loops: a short readable summary, machine-readable key-value metadata (Feedback-Type, Source-IP), and the original message headers.',
      },
      {
        q: 'What happens if an outbound list includes external abuse@ or postmaster@ addresses?',
        a: 'Sending unsolicited sales or marketing email to external abuse@ or security@ mailboxes sends your pitch directly to abuse administrators, risking rapid complaint escalation and DNSBL listing.',
      },
      {
        q: 'How do I remove abuse@ and compliance addresses from scraped lead lists?',
        a: 'Pass CSV exports through Giggal.ai Role Account Checker to isolate Tier 2 compliance addresses locally, alongside Giggal.ai Bulk Email Verification to strip invalid and trap accounts.',
      },
      {
        q: 'If my domain already got flagged, where should I check delisting steps?',
        a: 'Run our IP Reputation Checker to identify which DNSBL lists your server IP, then follow our Email Blacklist & Spam Suspension Recovery guide for clean delisting steps.',
      },
    ],
  },
]

export const EMAIL_TYPE_MAP: Record<EmailTypeSlug, EmailTypeSpokeConfig> = EMAIL_TYPE_SPOKES.reduce(
  (acc, item) => {
    acc[item.slug] = item
    return acc
  },
  {} as Record<EmailTypeSlug, EmailTypeSpokeConfig>,
)

export interface HubTaxonomyEntry {
  name: string
  categoryTag: string
  riskLevel: 'High Risk' | 'Moderate Risk' | 'Behavioral Shift'
  summary: string
  href: string
  ctaLabel: string
  isNewSpoke: boolean
}

// Unified 9-type directory connecting our 3 net-new unclaimed spokes with the 6 canonical
// pages already live on giggal.ai so zero topic cannibalizes another.
export const EMAIL_TYPE_HUB_DIRECTORY: HubTaxonomyEntry[] = [
  {
    name: 'No-Reply Emails (noreply@, do-not-reply@)',
    categoryTag: 'Sender Identity & Compliance',
    riskLevel: 'High Risk',
    summary:
      'Dead-end sender identities block engagement metrics and push spam complaints upward; learn Reply-To routing, CAN-SPAM, and GDPR rules.',
    href: '/email-types/no-reply-emails',
    ctaLabel: 'Read No-Reply Guide',
    isNewSpoke: true,
  },
  {
    name: 'AI-Managed Mailboxes (Apple Mail & Gemini)',
    categoryTag: 'AI Screening Layer',
    riskLevel: 'Behavioral Shift',
    summary:
      'Apple Intelligence Summaries, Gmail Gemini, and B2B AI inbox assistants screen and summarize incoming messages before humans open them.',
    href: '/email-types/ai-managed-mailboxes',
    ctaLabel: 'Read AI Mailbox Guide',
    isNewSpoke: true,
  },
  {
    name: 'Email Abuse & FBL (abuse@, postmaster@)',
    categoryTag: 'RFC 2142 & ARF Telemetry',
    riskLevel: 'High Risk',
    summary:
      'Mandatory domain abuse desks, RFC 5965 Abuse Reporting Format payloads, Yahoo CFL, Microsoft JMRP/SNDS, and Google Feedback-ID headers.',
    href: '/email-types/email-abuse',
    ctaLabel: 'Read Abuse & FBL Guide',
    isNewSpoke: true,
  },
  {
    name: 'Catch-All / Accept-All Domains',
    categoryTag: 'Server Response Behavior',
    riskLevel: 'Moderate Risk',
    summary:
      'Domains configured to respond positively to every mailbox name, hiding valid vs. disabled recipients unless resolved deeply at 98.5% accuracy.',
    href: '/catch-all-verification',
    ctaLabel: 'Open Catch-All Verifier',
    isNewSpoke: false,
  },
  {
    name: 'Burner & Disposable Emails',
    categoryTag: 'Throwaway Domains',
    riskLevel: 'High Risk',
    summary:
      'Temporary self-destructing addresses created for minutes or hours to bypass trial gates, leak magnets, and signup verification.',
    href: '/disposable-email-checker',
    ctaLabel: 'Check Disposable Emails',
    isNewSpoke: false,
  },
  {
    name: 'Spam Traps (Pristine, Recycled, Typo)',
    categoryTag: 'Anti-Abuse Honeypots',
    riskLevel: 'High Risk',
    summary:
      'Hidden, expired, or misspelled addresses monitored by ISPs and blocklist operators to detect purchased, scraped, or uncleaned lists.',
    href: '/glossary/spam-trap',
    ctaLabel: 'Read Spam Trap Guide',
    isNewSpoke: false,
  },
  {
    name: 'Role-Based Addresses (info@, sales@, support@)',
    categoryTag: 'RFC 2142 Department Queues',
    riskLevel: 'Moderate Risk',
    summary:
      'Shared team prefixes monitored by multiple staff members; segment or strip automatically before cold campaigns to cut complaint risk.',
    href: '/role-account-checker',
    ctaLabel: 'Run Role Account Filter',
    isNewSpoke: false,
  },
  {
    name: 'Email Aliases & Plus Addressing',
    categoryTag: 'Routing & Subaddressing',
    riskLevel: 'Moderate Risk',
    summary:
      'Extra routing rules and +tag variations pointing to existing primary inboxes across Google Workspace, Outlook, and iCloud.',
    href: '/glossary/email-alias',
    ctaLabel: 'Read Email Alias Guide',
    isNewSpoke: false,
  },
  {
    name: 'Hard Bounces vs. Soft Bounces (5xx / 4xx)',
    categoryTag: 'Delivery Failure Codes',
    riskLevel: 'High Risk',
    summary:
      'Permanent 550 non-existent mailbox rejections vs. temporary 451 greylisting or full-inbox deferrals and when to suppress each.',
    href: '/blog/hard-bounce-vs-soft-bounce',
    ctaLabel: 'Read Bounce Code Guide',
    isNewSpoke: false,
  },
]
