import type { FaqItem } from '@/components/landing/FaqAccordion'

export interface Wave2ToolExternalLink {
  title: string
  sourceName: string
  kind: 'Official Spec' | 'Sender Guideline' | 'YouTube Tutorial' | 'Vendor Help Doc'
  url: string
  description: string
}

export interface Wave2ToolConfig {
  slug: string
  path: string
  breadcrumbName: string
  schemaAppName: string
  metaTitle: string
  metaDescription: string
  ogTitle: string
  ogAlt: string
  h1: string
  heroSummary: string
  heroTrustBullets: string[]
  featureList: string[]
  snapshotHeading: string
  snapshotIntro: string
  snapshotCards: { label: string; title: string; detail: string }[]
  tableHeading: string
  tableIntro: string
  tableHeaders: [string, string, string]
  tableRows: { col1: string; col2: string; col3: string }[]
  explainerHeading: string
  explainerParagraphs: string[]
  explainerBullets: string[]
  issuesHeading: string
  issuesIntro: string
  issueCards: { title: string; detail: string }[]
  guardrailsHeading: string
  guardrailsIntro: string
  guardrailCards: { title: string; detail: string }[]
  stepsHeading: string
  stepsIntro: string
  steps: { title: string; detail: string }[]
  resourcesHeading: string
  externalResources: Wave2ToolExternalLink[]
  relatedLinks: { label: string; href: string }[]
  faqHeading: string
  faqs: FaqItem[]
  ctaHeadline: string
}

export const WAVE2_TOOLS_DATA: Record<string, Wave2ToolConfig> = {
  'email-deliverability-test': {
    slug: 'email-deliverability-test',
    path: '/email-deliverability-test',
    breadcrumbName: 'Email Deliverability Test',
    schemaAppName: 'Free Email Deliverability Test and Domain Health Checker',
    metaTitle: 'Email Deliverability Test: Free DNS & Auth Audit | Giggal.ai',
    metaDescription:
      'Run a free email deliverability test on any domain. Check MX hosts, SPF lookups, DMARC policy, DKIM selectors, BIMI, and blacklists live.',
    ogTitle: 'Email Deliverability Test: Check Email Deliverability & Domain Health',
    ogAlt: 'Free Email Deliverability Test and DNS Authentication Audit',
    h1: 'Email Deliverability Test and Domain Health Audit',
    heroSummary:
      'Run a free email deliverability test in seconds to check email deliverability across live MX hosts, SPF 10-lookup limits, DMARC enforcement, DKIM keys, BIMI records, and mail server blacklists.',
    heroTrustBullets: [
      'Live Google and Cloudflare DNS lookups',
      '100-point deterministic deliverability score',
      'Checks domain and MX server blacklists live',
    ],
    featureList: [
      'Live 5-layer email deliverability test across MX, SPF, DMARC, DKIM, and BIMI records',
      'Automatic DKIM selector probing across google, selector1, selector2, k1, s1, and custom tags',
      'Deterministic 0 to 100 email deliverability checker score based solely on public DNS and DNSBL data',
      'Direct action checklist linking misconfigured records to individual SPF, DMARC, and blacklist tools',
      'Instant mail server IP resolution and domain blocklist scan with zero signup required',
    ],
    snapshotHeading: 'What this email deliverability test audits in one live scan',
    snapshotIntro:
      'Inbox placement depends on infrastructure signals verified before a receiving mailbox server reads a single line of body text. Our email deliverability checker queries every signal live.',
    snapshotCards: [
      {
        label: 'Layer 1 (20 pts)',
        title: 'MX Routing and Host Health',
        detail:
          'Queries domain MX records, detects your email provider (Google Workspace, Microsoft 365, Proofpoint, or Zoho), and confirms backup routing.',
      },
      {
        label: 'Layer 2 (25 pts)',
        title: 'SPF Lookup Budget and Ending',
        detail:
          'Evaluates recursive RFC 7208 DNS lookups against the 10-lookup ceiling, checks void lookups, and flags unsafe +all or missing TXT records.',
      },
      {
        label: 'Layer 3 (25 pts)',
        title: 'DMARC Enforcement and Alignment',
        detail:
          'Tests _dmarc TXT policy strength (p=none, p=quarantine, p=reject), aggregate reporting addresses, and DMARCbis RFC 9989 alignment.',
      },
      {
        label: 'Layers 4 and 5 (30 pts)',
        title: 'DKIM Keys, BIMI, and Blacklists',
        detail:
          'Probes common DKIM public keys, checks default._bimi brand records, and scans domain and resolved MX server IPs against live blocklists.',
      },
    ],
    tableHeading: 'How email deliverability test points map to inbox placement rules',
    tableIntro:
      'Mailbox providers evaluate bulk senders using overlapping authentication and reputation checks. Review how each layer contributes to your 100-point score during a domain deliverability check.',
    tableHeaders: ['Deliverability Layer', 'What Triggers Full Score', 'Common Inbox Failure Signal'],
    tableRows: [
      {
        col1: 'MX Host Routing (20 pts)',
        col2: 'Two or more resolving non-alias MX servers with zero CNAME or IP-literal errors.',
        col3: 'Null MX (0 .), NXDOMAIN host targets, or unresolvable primary mail exchanger entries.',
      },
      {
        col1: 'SPF Record (25 pts)',
        col2: 'Single v=spf1 record using 10 or fewer DNS lookups, up to 2 void lookups, and ~all or -all.',
        col3: 'Permerror triggered by 11+ nested includes, duplicate SPF TXT strings, or open +all tags.',
      },
      {
        col1: 'DMARC Policy (25 pts)',
        col2: 'Valid v=DMARC1 record enforced at p=quarantine or p=reject with working rua reporting.',
        col3: 'Missing _dmarc record (failing Google/Yahoo bulk mandates) or stalled monitoring p=none.',
      },
      {
        col1: 'DKIM Signatures (15 pts)',
        col2: 'At least one active 1024-bit or 2048-bit RSA or Ed25519 key found on your domain selector.',
        col3: 'Revoked empty p= public keys, stale DNS CNAME delegations, or missing 2048-bit keys.',
      },
      {
        col1: 'Blacklist Standing (15 pts)',
        col2: 'Zero hits across Spamhaus DBL, SURBL, URIBL, and resolved MX server IPv4 DNSBL zones.',
        col3: 'Domain flagged on DBL or resolved MX gateway listed on ZEN, Barracuda, or SpamCop.',
      },
      {
        col1: 'BIMI Brand Display (Advisory)',
        col2: 'Published default._bimi TXT with Tiny PS SVG logo plus enforced DMARC (quarantine/reject).',
        col3: 'DMARC left at p=none blocks BIMI brand icons in Gmail and Apple Mail inboxes.',
      },
    ],
    explainerHeading: 'Why you should check email deliverability before launching campaigns',
    explainerParagraphs: [
      'A single broken include inside an SPF record or an expired DKIM delegation silently routes legitimate sales emails and customer receipts straight into spam folders. Running an email deliverability test before scaling volume catches DNS defects before domain reputation decays.',
      'Since February 2024, Google and Yahoo require bulk senders delivering over 5,000 messages daily to authenticate mail with SPF, DKIM, and a published DMARC record while holding spam complaints below 0.3%. Microsoft Outlook enforces matching authentication standards for high-volume senders.',
      'DNS health alone cannot carry an uncleaned contact list, however. Even a 100/100 domain score drops rapidly into Gmail promotions or spam if campaigns hit closed mailboxes, typo traps, or unverified catch-all accounts above a 2% hard bounce threshold.',
      'Running this email deliverability test alongside regular inbox placement checks helps RevOps, marketing, and engineering teams isolate whether delivery failures stem from DNS routing, broken DKIM keys, blacklist entries, or stale contact data.',
    ],
    explainerBullets: [
      'Verifies real DNS records directly against Google Public DNS and Cloudflare resolvers',
      'Probes 8 high-frequency DKIM selectors automatically when no custom tag is supplied',
      'Cross-checks resolved MX server IPs against live DNSBL blocklists and PTR records',
      'Pairs DNS testing with 1,000 free email verification credits to stop list-driven bounces',
    ],
    issuesHeading: 'Top four findings revealed by our email deliverability checker',
    issuesIntro:
      'Most domains fail inbox placement tests due to repeatable configuration mistakes introduced when teams connect multiple marketing and CRM tools.',
    issueCards: [
      {
        title: 'Exceeding the 10 SPF DNS lookup ceiling',
        detail:
          'Adding Google Workspace, Salesforce, Zendesk, and Freshdesk includes together routinely pushes SPF past 10 recursive lookups, forcing receivers into immediate permerror.',
      },
      {
        title: 'Stalling indefinitely on DMARC p=none',
        detail:
          'Publishing p=none satisfies basic bulk sender visibility, yet leaves lookalike spoofing unblocked. Phishing abusers targeting your domain hurt your brand trust in recipient inboxes.',
      },
      {
        title: 'Orphaned or missing DKIM public keys',
        detail:
          'Changing newsletter platforms or custom CRM providers without copying DKIM TXT or CNAME records leaves outgoing mail unsigned, breaking DMARC alignment immediately.',
      },
      {
        title: 'Clean DNS undermined by dirty recipient lists',
        detail:
          'Teams pass every domain authentication test yet still suffer spam placement because unverified B2B spreadsheets generate high bounce rates and spam-trap hits.',
      },
    ],
    guardrailsHeading: 'Domain authentication, inbox placement testing, and list hygiene benchmarks',
    guardrailsIntro:
      'Combine automated DNS diagnostics with disciplined sending hygiene so every outreach sequence and transactional alert protects sender reputation.',
    guardrailCards: [
      {
        title: 'Monitor bounce ceilings under 2%',
        detail:
          'Mailbox filters penalize domains aggressively when cold campaigns bounce above 2% to 3%. Scrub B2B spreadsheets and catch-all addresses prior to launching sequences.',
      },
      {
        title: 'Align custom From domains across CRMs',
        detail:
          'External senders such as HubSpot, Zoho CRM, and SendGrid often transmit using a third-party Return-Path domain. Active DKIM alignment ensures DMARC still passes cleanly.',
      },
      {
        title: 'Re-test infrastructure quarterly',
        detail:
          'Vendor IP ranges and marketing stack tools change DNS includes without notice. Re-run an email delivery test whenever a new CRM or sequencer starts sending mail.',
      },
    ],
    stepsHeading: 'How to run and act on a domain email delivery test',
    stepsIntro:
      'Follow four quick steps to test email deliverability for any sending domain and resolve warnings without guesswork.',
    steps: [
      {
        title: 'Enter domain or sending email',
        detail:
          'Type any root domain or sending address into the email deliverability test console. Add a custom DKIM selector if your provider uses a non-standard tag.',
      },
      {
        title: 'Review your 100-point score',
        detail:
          'Inspect scores across MX routing, SPF DNS lookups, DMARC enforcement, DKIM public keys, and domain or MX IP blacklist checks.',
      },
      {
        title: 'Open linked deep diagnostics',
        detail:
          'Jump straight from any flagged warning into our specialized SPF Checker, DMARC Checker, DKIM Checker, or Blacklist Checker for syntax fixes.',
      },
      {
        title: 'Verify recipient emails before launch',
        detail:
          'Once domain records pass 85+, test your recipient CSV with 1,000 free Giggal.ai credits so hard bounces never spoil clean infrastructure.',
      },
    ],
    resourcesHeading: 'Official specifications, sender standards, and email deliverability guides',
    externalResources: [
      {
        title: 'Email Sender Guidelines (SPF, DKIM, DMARC, Spam Thresholds)',
        sourceName: 'Google Workspace Support',
        kind: 'Sender Guideline',
        url: 'https://support.google.com/mail/answer/81126',
        description:
          'Official Google requirements governing bulk authentication, TLS encryption, one-click unsubscribe headers, and sub-0.3% spam complaint ceilings.',
      },
      {
        title: 'Microsoft Defender Email Authentication Overview',
        sourceName: 'Microsoft Learn',
        kind: 'Sender Guideline',
        url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about',
        description:
          'Microsoft technical guidance on how Exchange Online Protection and Outlook evaluate SPF, DKIM signatures, and DMARC alignment.',
      },
      {
        title: 'Google Postmaster Tools Reputation Dashboard',
        sourceName: 'Google Postmaster Tools',
        kind: 'Sender Guideline',
        url: 'https://postmaster.google.com/',
        description:
          'Track live Gmail domain reputation, user-reported spam rates, IP reputation tiers, and DMARC authentication pass rates.',
      },
      {
        title: 'RFC 7208: Sender Policy Framework (SPF) Specification',
        sourceName: 'IETF Datatracker',
        kind: 'Official Spec',
        url: 'https://datatracker.ietf.org/doc/html/rfc7208',
        description:
          'Authoritative specification defining SPF TXT evaluation, the 10 DNS lookup limit, void lookup limits, and qualifier meanings.',
      },
      {
        title: 'RFC 9989: DMARCbis Email Authentication Standard',
        sourceName: 'RFC Editor',
        kind: 'Official Spec',
        url: 'https://www.rfc-editor.org/rfc/rfc9989',
        description:
          'Current DMARC specification updating organizational domain tree-walk rules, enforcement practices, and reporting behavior.',
      },
      {
        title: 'How To Set Up Google Workspace SPF, DKIM and DMARC',
        sourceName: 'YouTube (Stewart Gauld)',
        kind: 'YouTube Tutorial',
        url: 'https://www.youtube.com/watch?v=fsZaEce18FE',
        description:
          'Step-by-step visual walkthrough publishing SPF, DKIM, and DMARC records inside domain DNS to raise email deliverability scores.',
      },
      {
        title: 'Email Deliverability: SPF, DKIM, and DMARC Explained',
        sourceName: 'YouTube (Benchmark)',
        kind: 'YouTube Tutorial',
        url: 'https://www.youtube.com/watch?v=Dh-aJdW9u20',
        description:
          'Clear breakdown explaining how DNS authentication layers prevent spoofing and protect inbox placement test performance.',
      },
    ],
    relatedLinks: [
      { label: 'Domain Blacklist Checker', href: '/blacklist-checker' },
      { label: 'IP Reputation Checker', href: '/ip-reputation-checker' },
      { label: 'SPF Checker & Generator', href: '/spf-checker' },
      { label: 'DMARC Checker', href: '/dmarc-checker' },
      { label: 'DKIM Checker', href: '/dkim-checker' },
      { label: 'BIMI Checker', href: '/bimi-checker' },
      { label: 'MX Record Lookup', href: '/mx-lookup' },
      { label: 'Reverse Email Lookup', href: '/reverse-email-lookup' },
      { label: 'Free Email Checker', href: '/email-checker' },
      { label: 'Bulk Email Verifier', href: '/bulk-email-verifier' },
    ],
    faqHeading: 'Email Deliverability Test FAQs',
    faqs: [
      {
        q: 'What does this free email deliverability test check?',
        a: 'This email deliverability test audits five live layers directly from DNS and mail blocklists: MX routing, SPF lookup limits and qualifiers, DMARC enforcement, common or custom DKIM selectors plus BIMI brand records, and live domain and MX server IP blacklist status.',
      },
      {
        q: 'Is an email deliverability test the same as an inbox placement seed test?',
        a: 'No. An inbox placement test sends actual test emails to seed inboxes across Gmail, Outlook, and Yahoo to observe spam-tab filtering. This free DNS audit verifies every technical prerequisite required before running seed tests or outreach campaigns.',
      },
      {
        q: 'Why did my DKIM check show no matched selector when DKIM is active?',
        a: 'This email deliverability checker probes common default selectors such as google, selector1, selector2, k1, s1, and default automatically. If your ESP uses a custom selector like hs1 or mailjet2026, enter it into the optional selector box and re-run.',
      },
      {
        q: 'What score is safe for cold outreach or marketing campaigns?',
        a: 'Aim for 85/100 or higher before scaling volume. Make sure MX hosts resolve cleanly, SPF stays at or below 10 DNS lookups, DMARC is published (at minimum p=none for monitoring, moving to p=quarantine or p=reject), and zero blacklist hits appear.',
      },
      {
        q: 'Can clean SPF, DKIM, and DMARC still land my emails in spam?',
        a: 'Yes. Authentication confirms identity, whereas mailbox providers filter heavily based on bounce rates, spam complaints, content triggers, and dirty contact lists. Always verify outreach spreadsheets with Giggal.ai before sending.',
      },
      {
        q: 'Why does DMARC p=none lower my deliverability score?',
        a: 'DMARC p=none only monitors authentication failures without instructing receiving mail servers to quarantine or block spoofed messages. Raising enforcement to p=quarantine or p=reject protects domain trust and enables BIMI brand logos.',
      },
      {
        q: 'Are Gmail, Yahoo, and Microsoft requirements stricter in 2026?',
        a: 'Yes. All three major providers mandate SPF and DKIM for authenticated bulk traffic, DMARC enforcement alignment on sending domains, valid forward-confirmed reverse DNS on sending relays, and complaint rates held safely under 0.3%.',
      },
      {
        q: 'How often should DevOps and RevOps teams run a domain deliverability check?',
        a: 'Run a fresh email delivery test before adding any new CRM, outreach tool, transactional relay, or subdomain, and re-audit primary domains quarterly after DNS changes.',
      },
    ],
    ctaHeadline: 'Pair clean DNS health with 98.5% catch-all email verification',
  },

  'blacklist-checker': {
    slug: 'blacklist-checker',
    path: '/blacklist-checker',
    breadcrumbName: 'Blacklist Checker',
    schemaAppName: 'Free Email Domain and MX Blacklist Checker Tool',
    metaTitle: 'Blacklist Checker: Free Domain & MX Blocklist Check | Giggal.ai',
    metaDescription:
      'Run a free email blacklist check and domain blacklist check across Spamhaus DBL, SURBL, URIBL, and resolved MX server IPs with delisting help.',
    ogTitle: 'Blacklist Checker: Free Email Domain & MX Blocklist Lookup',
    ogAlt: 'Free Email Domain Blacklist Checker Tool',
    h1: 'Email Domain and MX Blacklist Checker',
    heroSummary:
      'Run an instant email blacklist check on any sending domain or email address. Scan Spamhaus DBL, SURBL, and URIBL domain blocklists alongside your resolved MX mail server IP addresses in one live lookup.',
    heroTrustBullets: [
      'Scans 5 domain RHSBL zones and 8 MX IP DNSBLs',
      'Transparent resolver-policy detection',
      'Instant delist portal links for every zone',
    ],
    featureList: [
      'Live domain blacklist check across Spamhaus DBL, SURBL Multi, URIBL Multi, SEM-URI, and SEM-FRESH',
      'Automatic MX hostname resolution to scan resolved mail server IPv4 addresses across 8 DNSBL zones',
      'Forward Confirmed Reverse DNS (FCrDNS) verification on resolved domain mail servers',
      'Transparent Unverified status reporting whenever open-resolver query policies apply',
      'Dedicated delisting links and clean handoff to raw IP reputation scanning',
    ],
    snapshotHeading: 'How this domain blacklist checker protects inbox placement',
    snapshotIntro:
      'Unlike an IP-only tool that rejects hostnames, this blacklist checker resolves both your domain name reputation and the mail server IPs advertised by your DNS MX records.',
    snapshotCards: [
      {
        label: 'Domain RHSBLs',
        title: '5 Authoritative URI and Domain Lists',
        detail:
          'Queries Spamhaus DBL, SURBL Multi, URIBL Multi, SEM-URI, and SEM-FRESH directly from our Node server.',
      },
      {
        label: 'MX Resolution',
        title: 'Automatic Mail Server IP Discovery',
        detail:
          'Resolves your public MX hostnames by priority order and scans up to five unique mail server IPv4 addresses automatically.',
      },
      {
        label: 'Zero Fake Clean Status',
        title: 'Honest Resolver Policy Labeling',
        detail:
          'When Spamhaus or URIBL rate-limits an open resolver via 127.255.255.x or 127.0.0.1 codes, results display Unverified instead of false Clean badges.',
      },
      {
        label: 'Direct Remediation',
        title: 'One-Click Delisting Portals',
        detail:
          'Every listed blocklist entry displays the decoded classification reason (spam, phishing, malware, or fresh domain) and direct operator lookup URL.',
      },
    ],
    tableHeading: 'Domain blocklists and Spamhaus DBL return codes explained',
    tableIntro:
      'Understanding why a domain appears on an email domain blacklist check speeds up root-cause remediation and prevents repeat delisting rejections.',
    tableHeaders: ['Blocklist Zone', 'Primary Trigger Signal', 'Exact DNS Response Codes'],
    tableRows: [
      {
        col1: 'Spamhaus DBL (dbl.spamhaus.org)',
        col2: 'Domains found in spam bodies, phishing lures, malware hosting, or abused URL redirectors.',
        col3: '127.0.1.2 (Spam), 127.0.1.4 (Phish), 127.0.1.5 (Malware), 127.0.1.102 to .106 (Abused Legit).',
      },
      {
        col1: 'SURBL Multi (multi.surbl.org)',
        col2: 'Domains referenced inside unsolicited bulk messages reported to trap networks.',
        col3: 'Bitmask flags 127.0.0.2 to .128 across phishing, malware, and spam feeds; 127.0.0.1 blocks queries.',
      },
      {
        col1: 'URIBL Multi (multi.uribl.com)',
        col2: 'SpamAssassin and corporate mail gateway URI blocklist for unsolicited campaign domains.',
        col3: '127.0.0.2 (Black), 127.0.0.4 (Grey), 127.0.0.8 (Red); 127.0.0.1 indicates resolver query limit.',
      },
      {
        col1: 'SEM-URI (uribl.spameatingmonkey.net)',
        col2: 'Automated trap detection tracking links circulated across compromised accounts or cold bots.',
        col3: '127.0.0.2 indicates an active domain listing.',
      },
      {
        col1: 'SEM-FRESH (fresh.spameatingmonkey.net)',
        col2: 'Flags newly registered domains (first 5 days) before sending history exists.',
        col3: 'Automatic aging exit after day 5 once domain history stabilizes.',
      },
    ],
    explainerHeading: 'Domain blacklist check vs. IP blacklist check: why both matter',
    explainerParagraphs: [
      'A common misconception among marketing teams is that hosting outreach through Google Workspace, Microsoft 365, or SendGrid guarantees blacklist immunity. While shared providers manage underlying server IP pools, mailbox filters assign separate reputation strictly to your custom sending domain.',
      'Running an email blacklist check on your domain scans RHSBL zones (Right-Hand Side Blocklists) that track domain names appearing in From headers, Reply-To addresses, tracking links, and signature URLs. One compromised link or cold blast to spam traps puts the domain itself on Spamhaus DBL or SURBL.',
      'Checking resolved MX server IPs alongside your domain exposes shared relay degradation and missing Forward Confirmed Reverse DNS on self-hosted relays. If you also need to scan a specific outbound relay IPv4 or IPv6, use our dedicated IP Reputation Checker.',
      'Running a scheduled domain blacklist check every week catches abused web redirectors, recycled spam-trap spikes, and fresh-domain policy flags early before mailbox providers silently reject transactional receipts and outbound sales campaigns across global recipient servers.',
    ],
    explainerBullets: [
      'Targets domain RHSBLs and MX exchange IPv4 pools simultaneously in one pass',
      'Rejects bogon MX IPs (127.0.0.1, 10.0.0.0/8) cleanly before issuing DNS queries',
      'Decodes exact Spamhaus DBL abused-legit vs. direct spam classifications',
      'Hands off raw server IP addresses directly to our IP Reputation Checker',
    ],
    issuesHeading: 'Four frequent triggers behind an email domain blacklist hit',
    issuesIntro:
      'Knowing which behavior pushed a domain onto a public spam list helps you fix the breach permanently before submitting a delisting request.',
    issueCards: [
      {
        title: 'Hitting recycled or pristine spam traps',
        detail:
          'Sending unverified purchased B2B spreadsheets or aged CRM exports triggers trap inboxes monitored directly by Spamhaus, SpamCop, and SURBL operators.',
      },
      {
        title: 'Freshly registered cold outreach domains',
        detail:
          'Launching high-volume cold outreach inside the first 5 to 14 days of registering a lookalike domain triggers SEM-FRESH and Spamhaus DBL early-abuse blocks.',
      },
      {
        title: 'Compromised WordPress or tracking links',
        detail:
          'Linking inside email signatures or campaign footers to a website hosting spam redirects causes DBL to list your root domain under Abused Legit (127.0.1.102).',
      },
      {
        title: 'Missing DMARC allowing lookalike spoofing',
        detail:
          'Domains sitting at no DMARC or p=none get impersonated by phishing campaigns, dragging primary domain reputation down across URIBL and corporate filters.',
      },
    ],
    guardrailsHeading: 'Delisting recovery checklist after a domain blacklist warning',
    guardrailsIntro:
      'Never submit delist appeals before curing the root leak, because repeat offenses trigger longer operator bans.',
    guardrailCards: [
      {
        title: '1. Pause outreach and audit list sources',
        detail:
          'Stop outbound sequences on the listed domain immediately. Re-verify every unverified contact spreadsheet to strip invalid, trap-prone, and catch-all risk rows.',
      },
      {
        title: '2. Patch DNS and website redirects',
        detail:
          'Enforce DMARC at p=quarantine or p=reject, verify DKIM keys, and audit web properties for open redirects or malware plugins before requesting review.',
      },
      {
        title: '3. Submit factual delisting evidence',
        detail:
          'Use the direct operator lookup link in our table, state which corrupted mailing source or compromised inbox was isolated, and wait 24 to 48 hours for DNS TTL sync.',
      },
    ],
    stepsHeading: 'How to run an email domain blacklist check in seconds',
    stepsIntro:
      'Verify whether your sending domain or mail server IP pool sits on an active blocklist using four clean steps.',
    steps: [
      {
        title: 'Enter domain or email',
        detail:
          'Type a sending domain (such as company.com) or email address into the blacklist checker. Raw IP addresses link straight to our IP Reputation Checker.',
      },
      {
        title: 'Scan 5 domain RHSBL zones',
        detail:
          'Inspect live lookups against Spamhaus DBL, SURBL Multi, URIBL Multi, SEM-URI, and SEM-FRESH along with exact response explanations.',
      },
      {
        title: 'Review MX server IP pools',
        detail:
          'See which public IPv4 addresses your MX hosts resolve to, whether FCrDNS PTR records match, and how they score across 8 IP DNSBLs.',
      },
      {
        title: 'Remediate and verify contacts',
        detail:
          'Delist any flagged records using operator links and scrub outgoing spreadsheets with 1,000 free Giggal.ai credits to avoid future spam-trap hits.',
      },
    ],
    resourcesHeading: 'Official blocklist documentation and delisting resources',
    externalResources: [
      {
        title: 'Spamhaus Domain Blocklist (DBL) Technical Reference',
        sourceName: 'Spamhaus',
        kind: 'Official Spec',
        url: 'https://www.spamhaus.org/blocklists/domain-blocklist/',
        description:
          'Official explanation of Spamhaus DBL zones, return codes (127.0.1.x), abused-legit classifications, and delisting guidelines.',
      },
      {
        title: 'SURBL Lists and URI Reputation Guidelines',
        sourceName: 'SURBL',
        kind: 'Official Spec',
        url: 'https://www.surbl.org/lists',
        description:
          'Documentation covering SURBL multi-list bitmask outputs and resolver query usage policies.',
      },
      {
        title: 'URIBL Domain Blacklist Policy and Lookup Docs',
        sourceName: 'URIBL',
        kind: 'Official Spec',
        url: 'https://uribl.com/',
        description:
          'Official URIBL reference detailing grey, black, and red list criteria plus open-resolver query limit codes.',
      },
      {
        title: 'Google Postmaster Tools Domain Reputation Portal',
        sourceName: 'Google Postmaster Tools',
        kind: 'Sender Guideline',
        url: 'https://postmaster.google.com/',
        description:
          'Monitor private Gmail domain reputation tiers alongside public DNSBL and RHSBL blacklist monitoring.',
      },
      {
        title: 'Google Email Sender Guidelines',
        sourceName: 'Google Workspace Support',
        kind: 'Sender Guideline',
        url: 'https://support.google.com/mail/answer/81126',
        description:
          'Official bulk sender compliance rules covering authentication, low bounce hygiene, and complaint limits.',
      },
      {
        title: 'Spamhaus Blacklisted Your Domain: How to Delist Safely',
        sourceName: 'YouTube (InboxGreenEmail)',
        kind: 'YouTube Tutorial',
        url: 'https://www.youtube.com/watch?v=LG16ZtjoqFw',
        description:
          'Practical walkthrough covering root-cause cleanup and step-by-step Spamhaus domain delisting requests.',
      },
      {
        title: 'How to Delist from Spamhaus Blocklists',
        sourceName: 'YouTube (Warmy)',
        kind: 'YouTube Tutorial',
        url: 'https://www.youtube.com/watch?v=5FAyTicBRL0',
        description:
          'Video guide explaining how to verify server cleanup and remove legitimate senders from Spamhaus zones.',
      },
    ],
    relatedLinks: [
      { label: 'IP Reputation Checker', href: '/ip-reputation-checker' },
      { label: 'Email Deliverability Test', href: '/email-deliverability-test' },
      { label: 'DMARC Checker', href: '/dmarc-checker' },
      { label: 'SPF Checker & Generator', href: '/spf-checker' },
      { label: 'DKIM Checker', href: '/dkim-checker' },
      { label: 'MX Record Lookup', href: '/mx-lookup' },
      { label: 'How to Check Blacklists Guide', href: '/blog/how-to-check-if-email-domain-is-blacklisted' },
      { label: 'Email Blacklist Glossary', href: '/glossary/email-blacklist' },
      { label: 'Bulk Email Verifier', href: '/bulk-email-verifier' },
      { label: 'Email Checker', href: '/email-checker' },
    ],
    faqHeading: 'Domain and Email Blacklist Checker FAQs',
    faqs: [
      {
        q: 'What is the difference between this Blacklist Checker and the IP Reputation Checker?',
        a: 'This Blacklist Checker scans domain names and email domains across domain blocklists (Spamhaus DBL, SURBL, URIBL, SEM) and resolves your MX mail server IPs automatically. Our IP Reputation Checker strictly scans raw IPv4 and IPv6 addresses across IP DNSBLs and FCrDNS.',
      },
      {
        q: 'Why do some blocklists show Unverified with code 127.255.255.254 or 127.0.0.1?',
        a: 'Spamhaus, URIBL, and SURBL block automated queries coming from shared cloud or open DNS resolvers beyond free query caps by returning special policy codes. Instead of faking a Clean status, this blacklist checker surfaces Unverified transparently with a direct operator lookup link.',
      },
      {
        q: 'How can my domain be blacklisted if I send via Google Workspace or Microsoft 365?',
        a: 'Major cloud providers isolate your domain reputation from their shared IP pools. If outreach campaigns hit spam traps or include flagged landing URLs, Spamhaus DBL or SURBL can blacklist your domain name independently.',
      },
      {
        q: 'What does Spamhaus DBL Abused Legit (127.0.1.102) mean?',
        a: 'Code 127.0.1.102 means Spamhaus recognizes your domain as a normal business site rather than pure spam infrastructure, yet saw compromised forms, hacked pages, or open URL redirectors abusing your domain in spam.',
      },
      {
        q: 'How long does it take to get removed after fixing blacklist causes?',
        a: 'Automated sliding lists like SpamCop expire listings within 24 to 48 hours of zero trap hits, while SEM-FRESH clears automatically 5 days after domain registration. Spamhaus DBL and SURBL require fixing the root leak and submitting a manual delist review.',
      },
      {
        q: 'Can I test whether dbltest.com works as a blacklist detection sample?',
        a: 'Yes. Spamhaus publishes dbltest.com as an official test domain returning 127.0.1.2 on Spamhaus DBL so administrators can verify DNS lookup behavior safely.',
      },
      {
        q: 'Does removing invalid emails prevent future blacklist hits?',
        a: 'Yes. Old purchased or unverified spreadsheets often contain recycled spam traps monitored by blocklist operators. Verifying contact lists before outreach eliminates bad rows and cuts hard bounce risk below 2%.',
      },
      {
        q: 'How do private Google Postmaster reputation scores relate to public blacklists?',
        a: 'Google Postmaster Tools and Microsoft SNDS score sender domains privately inside Gmail and Outlook without publishing public DNSBL zones. You should keep both public RHSBL standing clean and private Postmaster spam rates under 0.3%.',
      },
    ],
    ctaHeadline: 'Keep spam traps off your outreach lists before sending',
  },

  'bimi-checker': {
    slug: 'bimi-checker',
    path: '/bimi-checker',
    breadcrumbName: 'BIMI Checker',
    schemaAppName: 'Free BIMI Record Checker and VMC Validator',
    metaTitle: 'BIMI Checker: Free BIMI Record & VMC Validator | Giggal.ai',
    metaDescription:
      'Run a free BIMI checker and BIMI lookup on any domain. Inspect live _bimi DNS TXT records, verify DMARC enforcement, SVG Tiny PS, and VMC PEM files.',
    ogTitle: 'BIMI Checker: Live BIMI Record Lookup, DMARC & VMC Check',
    ogAlt: 'Free BIMI Checker and VMC Certificate Validator Tool',
    h1: 'BIMI Record Checker and VMC Validator',
    heroSummary:
      'Use our free BIMI checker to run a live BIMI record lookup on any sending domain. Verify your _bimi DNS TXT syntax, DMARC p=quarantine or p=reject enforcement, hosted SVG Tiny PS logo file, and VMC or CMC certificate.',
    heroTrustBullets: [
      'Live _bimi DNS TXT and selector check',
      'Verifies DMARC quarantine or reject enforcement',
      'Audits live SVG Tiny PS logo and PEM certificate',
    ],
    featureList: [
      'Live DNS-over-HTTPS BIMI record lookup across default or custom BIMI selectors',
      'Automatic DMARC prerequisite enforcement verification via _dmarc lookup',
      'Server-side HTTPS inspection of hosted l= SVG Tiny PS logo compliance and 32 KB ceiling',
      'Live a= VMC or CMC PEM certificate reachability and PEM header verification',
      'Inbox brand avatar mockup and direct handoff to our BIMI Generator',
    ],
    snapshotHeading: 'What our live BIMI checker inspects in one pass',
    snapshotIntro:
      'BIMI only renders brand logos and verification checkmarks inside Gmail, Apple Mail, and Yahoo when DNS, DMARC policy, logo formatting, and certificates align cleanly.',
    snapshotCards: [
      {
        label: 'DNS Record Check',
        title: 'Live _bimi TXT Syntax',
        detail:
          'Queries selector._bimi.domain via Google and Cloudflare DNS, parsing v=BIMI1, l= logo URL, and a= certificate tags.',
      },
      {
        label: 'DMARC Gate',
        title: 'Strict Policy Verification',
        detail:
          'Confirms _dmarc enforces p=quarantine at pct=100 or p=reject, because BIMI never displays under p=none.',
      },
      {
        label: 'Logo Compliance',
        title: '12 SVG Tiny PS Checks',
        detail:
          'Fetches the public HTTPS SVG file safely and runs all 12 Tiny PS XML validations including square viewBox and 32 KB limit.',
      },
      {
        label: 'Authority File',
        title: 'VMC and CMC Certificate Check',
        detail:
          'Verifies that the declared a= HTTPS endpoint returns HTTP 200 with valid PEM certificate boundaries.',
      },
    ],
    tableHeading: 'BIMI tag reference and mailbox provider display rules',
    tableIntro:
      'Every mailbox provider enforces specific BIMI prerequisites before rendering a brand mark alongside incoming emails.',
    tableHeaders: ['BIMI Requirement', 'Specification Rule', 'Provider Support Impact'],
    tableRows: [
      {
        col1: 'v=BIMI1',
        col2: 'Required first version identifier in the _bimi TXT record (case-sensitive BIMI1).',
        col3: 'Records missing v=BIMI1; fail parser validation across all BIMI receivers.',
      },
      {
        col1: 'l=https://.../logo.svg',
        col2: 'Public HTTPS URL serving an SVG Tiny Portable/Secure (1.2 tiny-ps) graphic at or under 32 KB.',
        col3: 'Non-HTTPS links, transparent scripts, bitmaps, or >32 KB logos prevent rendering.',
      },
      {
        col1: 'a=https://.../cert.pem',
        col2: 'Optional-by-spec HTTPS URL to a Verified Mark Certificate (VMC) or Common Mark Certificate (CMC).',
        col3: 'Gmail and Apple Mail require a valid VMC or CMC PEM file to show your brand logo and badge.',
      },
      {
        col1: 'DMARC p=quarantine / reject',
        col2: 'Root organizational DMARC TXT must enforce p=quarantine (pct=100) or p=reject with alignment.',
        col3: 'Gmail, Yahoo, and Fastmail drop BIMI display whenever DMARC sits at p=none or pct under 100.',
      },
      {
        col1: 'Non-default BIMI selector',
        col2: 'Custom selectors like brand._bimi require signing a BIMI-Selector email header.',
        col3: 'Using default._bimi works automatically without modifying outgoing mail server headers.',
      },
    ],
    explainerHeading: 'Why a live BIMI record lookup prevents silent logo failures',
    explainerParagraphs: [
      'Teams often generate a clean BIMI TXT string and publish an SVG file, yet wonder weeks later why brand icons still fail to appear inside Gmail or Apple Mail. A live BIMI checker diagnoses the entire chain from DNS resolution to certificate reachability.',
      'The most frequent blocker uncovered by a BIMI lookup is an incomplete DMARC posture. Publishing p=none for monitoring or setting pct=50 during staged rollouts fails mailbox eligibility silently, because receivers require full 100% enforcement.',
      'Even minor XML attributes inside hosted SVG files cause inbox rejections. Leaving x or y coordinates on the root tag, omitting baseProfile="tiny-ps", embedding raster data, or serving SVG assets from blocked firewalls breaks BIMI compliance until verified live.',
      'Our live BIMI checker pulls your real _bimi TXT record from Google and Cloudflare DNS, confirms organizational DMARC rules, and runs twelve SSRF-protected server checks against your hosted logo SVG and PEM certificate file.',
    ],
    explainerBullets: [
      'Tests real published _bimi DNS TXT records instead of mock strings',
      'Verifies organizational DMARC fallback across subdomains automatically',
      'Inspects hosted SVG Tiny PS markup over SSRF-protected HTTPS',
      'Pairs with our free BIMI Generator when you need to build a fresh record',
    ],
    issuesHeading: 'Four common errors caught by our BIMI lookup tool',
    issuesIntro:
      'Fixing these four BIMI bottlenecks resolves most cases where a configured domain fails to display brand marks in customer inboxes.',
    issueCards: [
      {
        title: 'DMARC monitoring p=none or partial pct',
        detail:
          'Gmail and Yahoo refuse to render BIMI logos if _dmarc uses p=none or pct less than 100. Move DMARC cleanly to p=quarantine or p=reject first.',
      },
      {
        title: 'SVG saved as standard web SVG 1.1',
        detail:
          'Design exports from Figma or Illustrator default to SVG 1.1 without baseProfile="tiny-ps". BIMI requires version="1.2", baseProfile="tiny-ps", square viewBox, and a title tag.',
      },
      {
        title: 'Blocked HTTPS asset headers or oversized file',
        detail:
          'CDNs blocking bot user agents, serving wrong Content-Type headers, or exceeding 32 KB cause mail receivers to discard the logo fetch.',
      },
      {
        title: 'Missing VMC PEM file for Gmail display',
        detail:
          'Self-asserted BIMI records (empty a= tag) work on select providers like Yahoo, yet Gmail requires a registered VMC or eligible CMC PEM certificate.',
      },
    ],
    guardrailsHeading: 'Practical checklist before requesting a VMC or publishing BIMI',
    guardrailsIntro:
      'Complete these foundational checks before purchasing a Verified Mark Certificate so trademark validation moves smoothly.',
    guardrailCards: [
      {
        title: 'Stabilize DMARC p=reject reports first',
        detail:
          'Audit DMARC aggregate reports across CRMs, billing tools, and outreach relays before raising enforcement so legitimate mail never quarantines.',
      },
      {
        title: 'Host SVG and PEM on reliable CDN HTTPS',
        detail:
          'Serve both logo.svg and cert.pem on public port 443 HTTPS without login cookies, geo-blocks, or aggressive firewall rate limits.',
      },
      {
        title: 'Verify square high-contrast icon readability',
        detail:
          'Inboxes crop brand marks inside small 32px circles. Test your square SVG logo at thumbnail scale with a solid background fill.',
      },
    ],
    stepsHeading: 'How to run a live BIMI record check and troubleshoot errors',
    stepsIntro:
      'Inspect any production domain or verify your own rollout in four steps.',
    steps: [
      {
        title: 'Enter sending domain and selector',
        detail:
          'Type any root domain and keep the selector on default unless your mail headers declare a custom BIMI-Selector tag.',
      },
      {
        title: 'Inspect live _bimi DNS TXT',
        detail:
          'Confirm v=BIMI1 formatting and verify both the l= SVG logo URL and optional a= PEM certificate URI resolve cleanly.',
      },
      {
        title: 'Confirm DMARC enforcement status',
        detail:
          'Verify whether _dmarc enforces p=quarantine or p=reject at 100%, or jump directly into our DMARC Checker to review alignment.',
      },
      {
        title: 'Audit hosted SVG Tiny PS rules',
        detail:
          'Review all 12 automated SVG Tiny PS checks and PEM header validation. Use our BIMI Generator to fix non-compliant XML attributes.',
      },
    ],
    resourcesHeading: 'Official BIMI specifications, Google setup docs, and tutorials',
    externalResources: [
      {
        title: 'BIMI Group Official Standard and Brand Guide',
        sourceName: 'BIMI Group',
        kind: 'Official Spec',
        url: 'https://bimigroup.org/',
        description:
          'Central industry portal maintained by the AuthIndicators Working Group covering VMC, CMC, and mailbox adoption.',
      },
      {
        title: 'Official BIMI Implementation Guide',
        sourceName: 'BIMI Group',
        kind: 'Official Spec',
        url: 'https://bimigroup.org/implementation-guide/',
        description:
          'Step-by-step specification covering DMARC enforcement, SVG Tiny PS preparation, certificate issuance, and DNS publishing.',
      },
      {
        title: 'Add a Brand Logo to Emails with BIMI',
        sourceName: 'Google Workspace Admin Help',
        kind: 'Sender Guideline',
        url: 'https://support.google.com/a/answer/10911320',
        description:
          'Google Workspace requirements for Gmail BIMI logo rendering, VMC/CMC certificates, and domain authentication prerequisites.',
      },
      {
        title: 'RFC 9495: Verified Mark Certificates for BIMI',
        sourceName: 'RFC Editor',
        kind: 'Official Spec',
        url: 'https://www.rfc-editor.org/rfc/rfc9495',
        description:
          'IETF RFC specifying how Verified Mark Certificates cryptographically bind brand logos to verified domain trademarks.',
      },
      {
        title: 'What is BIMI? Logo Requirements and Setup Guide',
        sourceName: 'YouTube (PowerDMARC)',
        kind: 'YouTube Tutorial',
        url: 'https://www.youtube.com/watch?v=xdaMuIu-Onw',
        description:
          'Visual walkthrough explaining SVG Tiny PS logo requirements, VMC certificates, and _bimi TXT setup.',
      },
      {
        title: 'How to Get the Gmail Blue Checkmark via BIMI DNS',
        sourceName: 'YouTube (Lead Gen Jay)',
        kind: 'YouTube Tutorial',
        url: 'https://www.youtube.com/watch?v=GT8DEqlh8Sg',
        description:
          'Practical video tutorial demonstrating DMARC enforcement, VMC verification, and Gmail BIMI testing.',
      },
    ],
    relatedLinks: [
      { label: 'BIMI Record Generator', href: '/bimi-generator' },
      { label: 'DMARC Checker', href: '/dmarc-checker' },
      { label: 'DMARC Generator', href: '/dmarc-generator' },
      { label: 'DKIM Checker', href: '/dkim-checker' },
      { label: 'SPF Checker & Generator', href: '/spf-checker' },
      { label: 'Email Deliverability Test', href: '/email-deliverability-test' },
      { label: 'Blacklist Checker', href: '/blacklist-checker' },
      { label: 'BIMI Glossary Guide', href: '/glossary/bimi' },
      { label: 'MX Lookup', href: '/mx-lookup' },
      { label: 'Email Checker', href: '/email-checker' },
    ],
    faqHeading: 'BIMI Checker and VMC Validator FAQs',
    faqs: [
      {
        q: 'How is this BIMI Checker different from Giggal’s BIMI Generator?',
        a: 'Our BIMI Generator helps you construct a new _bimi DNS string and validate a local .svg file upload from your computer. This BIMI Checker queries live public DNS for any domain, checks DMARC enforcement automatically, fetches the hosted SVG and PEM files over HTTPS, and tests real production readiness.',
      },
      {
        q: 'Why does BIMI fail if DMARC is set to p=none?',
        a: 'Mail providers require proof that unauthenticated spoofing is blocked before putting your brand logo beside an inbox message. Without p=quarantine at pct=100 or p=reject, impersonators could trigger unauthorized brand display.',
      },
      {
        q: 'Does Gmail require a VMC certificate for BIMI?',
        a: 'Yes. Gmail requires either a registered-trademark Verified Mark Certificate (VMC) or an eligible Common Mark Certificate (CMC) issued by an approved Certificate Authority such as DigiCert or Entrust to display BIMI icons and the verified checkmark.',
      },
      {
        q: 'What are the exact SVG Tiny PS requirements for BIMI?',
        a: 'Your logo must use SVG 1.2 with baseProfile="tiny-ps", a square 1:1 viewBox, no x or y attributes on the root svg tag, a title element, file size at or below 32 KB, and zero embedded raster images, scripts, animations, or external links.',
      },
      {
        q: 'How long after publishing a _bimi DNS record will logos appear in Gmail?',
        a: 'After DNS propagation finishes and your VMC PEM plus SVG Tiny PS assets validate cleanly, Gmail typically takes several days to a couple of weeks to begin displaying your icon consistently on authenticated emails.',
      },
      {
        q: 'Can I publish BIMI on a subdomain separately from my root domain?',
        a: 'Yes. Receivers check default._bimi.subdomain.example first before falling back or checking alignment at the organizational domain level. Ensure DMARC also protects the sending domain.',
      },
      {
        q: 'What happens if my SVG CDN blocks automated verification requests?',
        a: 'If your CDN firewall returns HTTP 403 or challenges mailbox provider fetches with CAPTCHAs, BIMI validators and mail servers cannot download your SVG logo. Allow clean public HTTPS GET requests to your logo and PEM paths.',
      },
      {
        q: 'Does BIMI improve inbox placement rates directly?',
        a: 'Displaying a BIMI icon increases visual trust and open recognition, while the mandatory DMARC enforcement, clean SPF/DKIM alignment, and verified recipient lists directly strengthen sender domain reputation.',
      },
    ],
    ctaHeadline: 'Pair BIMI brand trust with 98.5% verified recipient lists',
  },

  'reverse-email-lookup': {
    slug: 'reverse-email-lookup',
    path: '/reverse-email-lookup',
    breadcrumbName: 'Reverse Email Lookup',
    schemaAppName: 'Free Reverse Email, Domain Owner and Public Profile Lookup',
    metaTitle: 'Reverse Email Lookup: Free Domain & Gravatar Check | Giggal.ai',
    metaDescription:
      'Run a free reverse email lookup backed by live DNS, mail host checks, WHOIS RDAP ownership, BIMI brand marks, and public Gravatar profile verification.',
    ogTitle: 'Reverse Email Lookup: Public Domain, Mail Host & Gravatar Check',
    ogAlt: 'Free Reverse Email Lookup and Domain Owner Checker',
    h1: 'Free Reverse Email and Domain Owner Lookup',
    heroSummary:
      'Run a transparent reverse email lookup backed by live public signals. Identify mailbox providers, role or disposable flags, domain registrar WHOIS via RDAP, BIMI brand marks, and verified public Gravatar profiles without fake people-search guesses.',
    heroTrustBullets: [
      'Real DNS, MX provider, and RDAP registration',
      'Live SHA-256 public Gravatar profile lookup',
      'Disposable, role account, and mailbox check',
    ],
    featureList: [
      'Free reverse email lookup combining mailbox classification, provider detection, and DNS checks',
      'Direct browser-to-RDAP WHOIS query revealing domain registrar, registration age, and public org fields',
      'Live SHA-256 Gravatar public profile lookup returning verified display names, bios, and profile URLs',
      'Real-time disposable domain, role prefix, DMARC, SPF, and BIMI brand identity checks',
      '100% authentic public lookups with zero fabricated phone numbers or private consumer data',
    ],
    snapshotHeading: 'What this free reverse email lookup checks from live sources',
    snapshotIntro:
      'Instead of guessing personal identities or fabricating cached people profiles, this reverse email lookup aggregates four verifiable public layers on every check.',
    snapshotCards: [
      {
        label: 'Signal 1',
        title: 'Mailbox & Host Classification',
        detail:
          'Separates free webmail, role accounts, and corporate domains while identifying mail servers such as Google Workspace or Microsoft 365.',
      },
      {
        label: 'Signal 2',
        title: 'Public Gravatar Profile',
        detail:
          'Queries Gravatar JSON over SHA-256 to show verified display names, avatars, bios, and public links published by the owner.',
      },
      {
        label: 'Signal 3',
        title: 'Domain WHOIS via RDAP',
        detail:
          'Looks up domain registrar, creation date, domain age, EPP locks, and unredacted organization records directly via RFC 9083 RDAP.',
      },
      {
        label: 'Signal 4',
        title: 'Domain Trust & Authentication',
        detail:
          'Checks live SPF, DMARC enforcement, BIMI brand logo DNS records, and live mailbox reachability status safely.',
      },
    ],
    tableHeading: 'Interpreting reverse email lookup signals across corporate and free addresses',
    tableIntro:
      'Each result field tells a concrete story about whether an incoming signup or sales lead represents a real business mailbox, a generic role queue, or a disposable risk.',
    tableHeaders: ['Lookup Signal', 'Legitimate Business Lead', 'Risky or Burner Indicator'],
    tableRows: [
      {
        col1: 'Domain Classification',
        col2: 'Custom corporate domain routing through Workspace, Microsoft 365, or Proofpoint.',
        col3: 'Temporary disposable service domain or misspelled lookalike domain name.',
      },
      {
        col1: 'RDAP Domain Age',
        col2: 'Established domain registered years ago with recognized enterprise registrar.',
        col3: 'Brand-new domain registered under 14 days ago with privacy proxy shields.',
      },
      {
        col1: 'Account Type',
        col2: 'Personal named business local-part matching a real company employee.',
        col3: 'Role prefixes (info@, sales@, support@) or automated noreply@ queues.',
      },
      {
        col1: 'Public Gravatar Match',
        col2: 'Verified display name, avatar, location, or company links returned via SHA-256.',
        col3: 'Unregistered hash (normal for many corporate accounts; verify via RDAP and DNS).',
      },
      {
        col1: 'DMARC & SPF Security',
        col2: 'Published SPF and enforced DMARC p=quarantine or p=reject protecting brand identity.',
        col3: 'Zero authentication records published, common on abandoned or spoof-prone domains.',
      },
    ],
    explainerHeading: 'How to trace email address legitimacy cleanly without fake PII guesses',
    explainerParagraphs: [
      'Many people-search websites advertise free reverse email lookup buttons that spin fake loading bars and lock generic guesses behind monthly paywalls. When qualifying inbound signups, vendor invoices, or sales prospects, fake estimates waste time and hurt compliance.',
      'This free reverse email lookup tool inspects strictly live technical and public data. When you trace an email address, the system identifies the exact corporate mail provider from live MX records, flags burner domains, and runs real-time RDAP lookups to surface registrar details and domain age.',
      'Whenever an address owner maintains a public Gravatar profile, the SHA-256 reverse email lookup reveals their verified display name, bio, location, and published links cleanly. Combined with live mailbox reachability and DMARC checks, this reverse email lookup gives you dependable sender intelligence in seconds.',
      'Unlike static data broker directories that go stale every quarter, a live reverse email lookup reads DNS, RDAP registration records, and Gravatar endpoints in real time so support agents and fraud analysts always see current domain ownership and mail routing.',
    ],
    explainerBullets: [
      'Never fabricates private phone numbers, home addresses, or social profiles',
      'Surfaces real MX infrastructure such as Google Workspace, Proofpoint, or Mimecast',
      'Checks domain age and registrar directly from browser to public RDAP registries',
      'Protects GDPR and user privacy by never storing or selling searched addresses',
    ],
    issuesHeading: 'Four real-world reasons teams use a reverse email lookup tool',
    issuesIntro:
      'Support, fraud, and RevOps teams inspect single addresses daily before trusting inbound requests or launching account outreach.',
    issueCards: [
      {
        title: 'Screening suspicious vendor or invoice emails',
        detail:
          'Check domain registration age, registrar details, and DMARC posture immediately before trusting urgent payment changes or unfamiliar sender domains.',
      },
      {
        title: 'Qualifying inbound B2B demo signups',
        detail:
          'Separate corporate company signups from disposable burner accounts, role-based team aliases, and free consumer webmail addresses in seconds.',
      },
      {
        title: 'Checking public developer or author profiles',
        detail:
          'Match public Gravatar handles, verified personal sites, and company domain mail servers when confirming speaker, contributor, or partner emails.',
      },
      {
        title: 'Verifying catch-all enterprise domain reachability',
        detail:
          'Confirm whether an enterprise address is actually reachable behind Proofpoint, Mimecast, or accept-all mail servers before sending important proposals.',
      },
    ],
    guardrailsHeading: 'Privacy standards, RDAP limits, and accuracy expectations',
    guardrailsIntro:
      'Understanding what public lookup protocols expose keeps fraud reviews accurate and privacy-compliant.',
    guardrailCards: [
      {
        title: 'GDPR redactions on RDAP WHOIS',
        detail:
          'European and privacy-protected domain registrations redact individual owner names under RFC 9537 while keeping registrar name, creation date, and domain locks visible.',
      },
      {
        title: 'Gravatar requires voluntary publication',
        detail:
          'Gravatar only stores data when the mailbox owner chooses to create a public WordPress or Automattic profile. No private email databases are scraped.',
      },
      {
        title: 'Bulk verification for large spreadsheets',
        detail:
          'Public guest lookups include an hourly rate limit to protect server stability. Upload multi-thousand-row CSVs inside Giggal.ai with 1,000 free credits.',
      },
    ],
    stepsHeading: 'How to perform a reverse email lookup in four quick steps',
    stepsIntro:
      'Inspect domain ownership, mail provider setup, and public profile records accurately.',
    steps: [
      {
        title: 'Enter the full email address',
        detail:
          'Paste any corporate or personal email address into the lookup console above and click Lookup Email.',
      },
      {
        title: 'Check mailbox and role classification',
        detail:
          'Review whether the inbox sits on free webmail, a disposable service, a shared role queue, or a corporate mail host, plus reachability status.',
      },
      {
        title: 'Inspect public Gravatar profile',
        detail:
          'If the owner published a public Gravatar account, review their verified display name, bio, location, avatar, and listed links.',
      },
      {
        title: 'Audit RDAP age and DNS security',
        detail:
          'Confirm domain age, registrar identity, and DMARC/SPF posture to judge sender legitimacy or test full lists in Bulk Email Verifier.',
      },
    ],
    resourcesHeading: 'Official RDAP, Gravatar, and domain authentication references',
    externalResources: [
      {
        title: 'Gravatar Official Public Profiles API Documentation',
        sourceName: 'Gravatar Docs',
        kind: 'Official Spec',
        url: 'https://docs.gravatar.com/api/profiles/',
        description:
          'Official developer documentation explaining SHA-256 email hashing and public JSON profile retrieval.',
      },
      {
        title: 'RFC 9083: JSON Responses for Registration Data Access Protocol (RDAP)',
        sourceName: 'IETF Datatracker',
        kind: 'Official Spec',
        url: 'https://datatracker.ietf.org/doc/html/rfc9083',
        description:
          'Standard protocol governing modern domain WHOIS lookups, registrar fields, and registration event timestamps.',
      },
      {
        title: 'Trace an Email with Its Full Headers and Domain Records',
        sourceName: 'Google Workspace Admin Help',
        kind: 'Vendor Help Doc',
        url: 'https://support.google.com/a/answer/2466580',
        description:
          'Google instructions on inspecting sending servers, header hops, and domain authentication trails safely.',
      },
      {
        title: 'RFC 9989: DMARCbis Domain Verification Standard',
        sourceName: 'RFC Editor',
        kind: 'Official Spec',
        url: 'https://www.rfc-editor.org/rfc/rfc9989',
        description:
          'Technical specification governing how domain owners protect outgoing emails against unauthorized spoofing.',
      },
      {
        title: 'BIMI Brand Indicators for Message Identification',
        sourceName: 'BIMI Group',
        kind: 'Official Spec',
        url: 'https://bimigroup.org/',
        description:
          'Official standard verifying trademark-backed domain brand logos published via _bimi DNS TXT records.',
      },
      {
        title: 'Google Postmaster Tools Domain Reputation Portal',
        sourceName: 'Google Postmaster Tools',
        kind: 'Sender Guideline',
        url: 'https://postmaster.google.com/',
        description:
          'Official domain reputation portal helping mail administrators track domain delivery trust alongside reverse email lookup checks.',
      },
    ],
    relatedLinks: [
      { label: 'RDAP WHOIS Lookup', href: '/whois-lookup' },
      { label: 'Free Email Checker', href: '/email-checker' },
      { label: 'Email Header Analyzer', href: '/email-header-analyzer' },
      { label: 'Role Account Checker', href: '/role-account-checker' },
      { label: 'Disposable Email Checker', href: '/disposable-email-checker' },
      { label: 'Email Deliverability Test', href: '/email-deliverability-test' },
      { label: 'Blacklist Checker', href: '/blacklist-checker' },
      { label: 'MX Record Lookup', href: '/mx-lookup' },
      { label: 'Bulk Email Verifier', href: '/bulk-email-verifier' },
      { label: 'Verification REST API', href: '/email-verification-api' },
    ],
    faqHeading: 'Reverse Email Lookup FAQs',
    faqs: [
      {
        q: 'Is this reverse email lookup truly free without hidden paywalls?',
        a: 'Yes. Live DNS checks, MX mail provider identification, browser-to-RDAP WHOIS domain ownership, and SHA-256 public Gravatar lookups run completely free with zero credit card prompts. Deep live mailbox probes share our free hourly guest cap.',
      },
      {
        q: 'Why does this tool not return private cell phone numbers or home addresses?',
        a: 'Scraped consumer people-search sites rely on stale data brokers and often display misleading guesses. This reverse email lookup reports 100% live verifiable public records including DNS, RDAP registration, BIMI brand marks, mailbox reachability, and published Gravatar profiles.',
      },
      {
        q: 'How does the public Gravatar email lookup work?',
        a: 'Gravatar hashes an owner’s lowercase email address using SHA-256. If the owner created a public profile on Gravatar or WordPress, our API retrieves their verified display name, avatar, bio, and public website links cleanly.',
      },
      {
        q: 'Can a reverse email lookup help detect phishing or spoofed vendor domains?',
        a: 'Yes. Checking RDAP domain creation date and DMARC/SPF status shows immediately whether a lookalike vendor domain was registered days ago or carries legitimate multi-year business history.',
      },
      {
        q: 'Why do some RDAP lookups show Registrant Name Redacted?',
        a: 'Following GDPR and ICANN privacy rules, most domain registrars mask personal registrant names on public WHOIS records while still exposing registrar name, domain creation date, last update, and nameservers.',
      },
      {
        q: 'Can I identify whether an email belongs to Google Workspace or Microsoft 365?',
        a: 'Yes. Our lookup resolves the domain’s MX hosts live and identifies corporate email platforms including Google Workspace, Microsoft 365, Proofpoint, Mimecast, Zoho Mail, and Proton Mail.',
      },
      {
        q: 'Does checking an email here notify the mailbox owner?',
        a: 'No. Checking MX records, RDAP ownership, DMARC TXT strings, and public Gravatar JSON never sends an email or notifies the address owner.',
      },
      {
        q: 'How can I verify thousands of reverse-checked B2B leads at once?',
        a: 'Export your spreadsheet as a CSV and upload it to Giggal.ai Bulk Email Verifier. Every new account starts with 1,000 free non-expiring credits, resolving catch-all corporate addresses cleanly at 98.5% accuracy.',
      },
    ],
    ctaHeadline: 'Verify full B2B lead lists with 1,000 free credits',
  },

  'duplicate-email-remover': {
    slug: 'duplicate-email-remover',
    path: '/duplicate-email-remover',
    breadcrumbName: 'Duplicate Email Remover',
    schemaAppName: 'Free Duplicate Email Remover and CSV Deduplicator',
    metaTitle: 'Duplicate Email Remover: Clean CSV & Gmail Aliases | Giggal.ai',
    metaDescription:
      'Remove duplicate emails online free in your browser. Deduplicate CSV lists, collapse Gmail dots and +tag aliases, and download clean CSV files.',
    ogTitle: 'Duplicate Email Remover: Free Online Email List Deduplicator',
    ogAlt: 'Free Duplicate Email Remover and Gmail Alias Deduplicator',
    h1: 'Duplicate Email Remover and CSV List Cleaner',
    heroSummary:
      'Remove duplicate emails from pasted lists or multi-column CSV files instantly inside your browser. Collapse exact copies, mixed-case duplicates, and Gmail dot or plus-address aliases without sending contact files to any server.',
    heroTrustBullets: [
      '100% browser-only privacy processing',
      'Preserves extra CSV columns cleanly',
      'Detects Gmail dot and +tag alias duplicates',
    ],
    featureList: [
      'Instant duplicate email remover supporting plain text lists and multi-column CSV uploads',
      'Toggleable case-insensitive exact matching and Gmail dot/plus-tag alias canonical collapse',
      'Zero server upload: all deduplication runs locally in browser memory for complete data privacy',
      'Side-by-side Unique Kept and Removed Duplicates audit log with match reasons',
      'One-click clean CSV export preserving every original spreadsheet column',
    ],
    snapshotHeading: 'Why smart deduplication saves credits and stops double sends',
    snapshotIntro:
      'Simple spreadsheet Remove Duplicates tools miss mixed-case records and Gmail alias variants, causing double follow-ups and wasted verification credits.',
    snapshotCards: [
      {
        label: 'Zero Server Upload',
        title: '100% Local Browser Privacy',
        detail:
          'Pasted lists and uploaded CSV files stay strictly in browser memory with zero network transfer or account login.',
      },
      {
        label: 'CSV Preservation',
        title: 'Keeps Names and Company Columns',
        detail:
          'Automatically detects your email column inside multi-column CSV files and preserves full lead rows on export.',
      },
      {
        label: 'Gmail Alias Engine',
        title: 'Collapses Dots and +Tags',
        detail:
          'Recognizes that john.doe+trial@gmail.com and johndoe@googlemail.com deliver to the exact same inbox.',
      },
      {
        label: 'Audit Transparency',
        title: 'Full Removed Duplicates Log',
        detail:
          'Inspect every dropped row alongside the exact original address it matched before downloading your clean file.',
      },
    ],
    tableHeading: 'Five duplicate email patterns standard spreadsheet tools miss',
    tableIntro:
      'Review how our duplicate email remover normalizes tricky formatting variants before counting unique recipients.',
    tableHeaders: ['Duplicate Pattern', 'Example Pair', 'How Deduplicator Handles It'],
    tableRows: [
      {
        col1: 'Exact & Whitespace Repeat',
        col2: 'alex@acme.com vs. " alex@acme.com "',
        col3: 'Trims leading/trailing spaces and drops repeat instances automatically.',
      },
      {
        col1: 'Mixed-Case Variants',
        col2: 'Sarah@Acme.com vs. sarah@acme.com',
        col3: 'Matches case-insensitively while keeping the first properly formatted original entry.',
      },
      {
        col1: 'Gmail Ignored Dots',
        col2: 'j.doe@gmail.com vs. jdoe@gmail.com',
        col3: 'Canonicalizes Gmail local-part dots when Gmail alias mode is enabled.',
      },
      {
        col1: 'Googlemail Aliasing',
        col2: 'name@googlemail.com vs. name@gmail.com',
        col3: 'Treats googlemail.com and gmail.com as identical inbox destinations.',
      },
      {
        col1: 'Subaddress +Tag Variants',
        col2: 'sam+webinar@gmail.com vs. sam@gmail.com',
        col3: 'Strips +tags on Gmail/Outlook/Fastmail/Proton (and optionally custom business domains).',
      },
    ],
    explainerHeading: 'Clean duplicate contacts before spending verification credits',
    explainerParagraphs: [
      'Merging exports from LinkedIn scrapers, HubSpot reports, webinar sheets, and agency databases nearly always creates overlapping contacts. Uploading uncleaned duplicates into a cold outreach sequencer risks messaging the same buyer twice from different inboxes.',
      'Even basic Excel Remove Duplicates commands fail when one export capitalizes Sarah@Company.com or when a prospect signs up twice using a Gmail dot variation or +newsletter tag. Those duplicate rows burn email verification credits and inflate reported bounce counts.',
      'Running every combined spreadsheet through this local duplicate email remover trims duplicates in milliseconds while preserving every First Name, Company, and LinkedIn column inside your final CSV download.',
      'Whether you manage multi-client agency CRM sheets, SaaS newsletter exports, or cold outbound prospect batches, keeping a clean unique contact file protects sender score and eliminates redundant bounce checks before campaigns start.',
    ],
    explainerBullets: [
      'Auto-detects email columns across standard CRM, HubSpot, and Apollo CSV exports',
      'Highlights exact, case, Gmail-alias, and plus-tag duplicates clearly in audit logs',
      'Prevents double verification charges before bulk list cleaning',
      'Zero row limits tied to monthly SaaS subscriptions',
    ],
    issuesHeading: 'Four campaign headaches solved by deduplicating lists upfront',
    issuesIntro:
      'Clean list preparation eliminates embarrassing repeat emails and skews in outreach reporting metrics.',
    issueCards: [
      {
        title: 'Double-emailing the same B2B buyer',
        detail:
          'Sending two sequences to sarah@company.com and Sarah+demo@company.com makes automated outreach look sloppy and drives spam complaints.',
      },
      {
        title: 'Free-trial signup abuse with Gmail +tags',
        detail:
          'Users often claim repeated free trials by appending +1, +2, or extra dots inside Gmail handles. Canonical deduplication spots repeat accounts instantly.',
      },
      {
        title: 'Wasted bulk email verification credits',
        detail:
          'Cleaning duplicates offline first avoids paying twice to verify identical contacts exported from overlapping prospecting tools.',
      },
      {
        title: 'Broken column alignment inside Excel macros',
        detail:
          'Auto-detecting quoted CSV rows ensures first names, titles, and custom CRM properties stay synchronized when duplicate lines are dropped.',
      },
    ],
    guardrailsHeading: 'Best practices before launching verified outbound sequences',
    guardrailsIntro:
      'Follow a three-step pre-flight hygiene order across merged CRM and prospecting files.',
    guardrailCards: [
      {
        title: '1. Deduplicate before verification',
        detail:
          'Always strip exact, case, and alias duplicates locally first so every verification credit you spend checks a genuinely distinct address.',
      },
      {
        title: '2. Keep custom domain +tags optional',
        detail:
          'Keep Gmail alias collapsing enabled for consumer lists, and toggle custom domain +tag stripping only when exporting user-submitted signup sheets.',
      },
      {
        title: '3. Filter role accounts and catch-alls',
        detail:
          'After downloading your deduplicated CSV, filter generic team prefixes with our Role Account Checker and verify catch-alls on Giggal.ai.',
      },
    ],
    stepsHeading: 'How to remove duplicate emails from any list or CSV',
    stepsIntro:
      'Clean raw text exports or multi-column spreadsheets in four instant browser steps.',
    steps: [
      {
        title: 'Paste text or upload CSV',
        detail:
          'Drop a .csv or .txt file or paste comma, semicolon, or newline-separated addresses directly into the input editor.',
      },
      {
        title: 'Choose matching sensitivity',
        detail:
          'Keep case-insensitive matching and Gmail dot/+tag collapse turned on, and toggle custom domain +tag stripping as needed.',
      },
      {
        title: 'Audit kept vs. dropped rows',
        detail:
          'Switch between Unique Kept and Duplicates Removed tabs to confirm exactly which alias or duplicate matched each first occurrence.',
      },
      {
        title: 'Export CSV and verify delivery',
        detail:
          'Download your deduplicated CSV with full original columns preserved and run it through Bulk Email Verifier with 1,000 free credits.',
      },
    ],
    resourcesHeading: 'Official deliverability standards and spreadsheet deduplication guides',
    externalResources: [
      {
        title: 'Google Email Sender Clean-List Standards',
        sourceName: 'Google Workspace Support',
        kind: 'Sender Guideline',
        url: 'https://support.google.com/mail/answer/81126',
        description:
          'Official Google guidance emphasizing clean recipient lists, low bounce rates, and spam complaint thresholds below 0.3%.',
      },
      {
        title: 'Microsoft Office 365 Email Authentication & Hygiene',
        sourceName: 'Microsoft Learn',
        kind: 'Sender Guideline',
        url: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about',
        description:
          'Microsoft sender rules governing domain trust, authentication alignment, and clean recipient targeting.',
      },
      {
        title: 'Remove Duplicate Emails in Seconds with Excel UNIQUE',
        sourceName: 'YouTube (WishInfinite)',
        kind: 'YouTube Tutorial',
        url: 'https://www.youtube.com/watch?v=S-Hn8YzJWz8',
        description:
          'Quick spreadsheet tutorial showing manual Excel duplicate removal compared to instant browser alias deduplication.',
      },
      {
        title: 'RFC 5233: Email Subaddressing (+Tag) Standard',
        sourceName: 'IETF Datatracker',
        kind: 'Official Spec',
        url: 'https://datatracker.ietf.org/doc/html/rfc5233',
        description:
          'Official Internet Engineering Task Force specification defining plus subaddressing syntax used across major mailbox hosts.',
      },
      {
        title: 'How Gmail Handles Periods and Dots in Email Addresses',
        sourceName: 'Google Mail Help',
        kind: 'Vendor Help Doc',
        url: 'https://support.google.com/mail/answer/7436150',
        description:
          'Official Gmail support guide explaining why dotted and undotted Gmail usernames resolve to the exact same recipient inbox.',
      },
      {
        title: 'How to Remove Duplicate Emails and Clean CSV Data',
        sourceName: 'YouTube (Rohan Web Studio)',
        kind: 'YouTube Tutorial',
        url: 'https://www.youtube.com/watch?v=8H5NsB3Sgmo',
        description:
          'Practical walkthrough covering duplicate email cleanup steps for clean mail merge and CRM contact spreadsheets.',
      },
    ],
    relatedLinks: [
      { label: 'Email Extractor', href: '/email-extractor' },
      { label: 'Gmail Plus Addressing Tool', href: '/gmail-plus-addressing' },
      { label: 'Role Account Checker', href: '/role-account-checker' },
      { label: 'Bulk Email Verifier', href: '/bulk-email-verifier' },
      { label: 'Email List Cleaning', href: '/email-list-cleaning' },
      { label: 'Free Email Checker', href: '/email-checker' },
      { label: 'Disposable Email Checker', href: '/disposable-email-checker' },
      { label: 'Email Deliverability Test', href: '/email-deliverability-test' },
      { label: 'Reverse Email Lookup', href: '/reverse-email-lookup' },
      { label: 'Pricing', href: '/pricing' },
    ],
    faqHeading: 'Duplicate Email Remover FAQs',
    faqs: [
      {
        q: 'Does this duplicate email remover upload my CSV contacts to Giggal servers?',
        a: 'No. Every parsing, deduplication, Gmail alias collapse, and CSV download step runs 100% locally inside your web browser memory. Your lists never leave your device.',
      },
      {
        q: 'Will extra CSV columns like First Name and Company be preserved?',
        a: 'Yes. When you upload or paste comma-separated CSV rows with headers, our parser auto-detects the email column and outputs a clean downloadable CSV retaining all original columns for kept unique rows.',
      },
      {
        q: 'Why does Gmail alias collapsing merge dots and +tags?',
        a: 'Gmail ignores periods in the username and strips anything after a plus sign before routing, while treating googlemail.com identically to gmail.com. Collapsing these stops accidental double outreach.',
      },
      {
        q: 'Should I also enable custom domain +tag stripping on B2B lists?',
        a: 'Keep custom domain +tag stripping disabled if you intentionally target distinct departmental +tags on corporate hosts, or enable it when cleaning self-service user signups to stop duplicate trials.',
      },
      {
        q: 'How many email rows can I deduplicate at once?',
        a: 'Since deduplication runs using fast hash maps directly in your browser, lists of tens of thousands of rows deduplicate almost instantaneously without SaaS row limits.',
      },
      {
        q: 'Which entry is kept when a duplicate pair is discovered?',
        a: 'The tool always keeps the first occurrence appearing in your list or spreadsheet and logs subsequent matches inside the Duplicates Removed audit tab.',
      },
      {
        q: 'Does removing duplicate emails improve email deliverability?',
        a: 'Deduplicating removes repeated complaint risk and avoids hitting rate limits with the same recipient inbox, while saving verification credits when you validate the cleaned list afterward.',
      },
      {
        q: 'What should I do after downloading my deduplicated CSV?',
        a: 'Run the unique file through Giggal.ai Bulk Email Verifier (1,000 free credits included) to remove closed mailboxes, spam traps, and risky catch-all domains before importing into your sender.',
      },
    ],
    ctaHeadline: 'Verify your deduplicated email list at 98.5% accuracy',
  },
}
