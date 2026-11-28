import type { CheckerLandingContent } from '@/lib/checkerLandings/types'

// /active-email-checker. Intent: "is this email address still active / still in use?"
// Sources (read 2026-11-29): Google Account Help "Google Account Inactivity
// Policy" (support.google.com/accounts/answer/12418290), Microsoft "Microsoft
// account activity policy" (support.microsoft.com/help/4511051), Yahoo Help
// "Inactive mailboxes in Yahoo Mail" (help.yahoo.com/kb/SLN29338.html),
// Google Workspace "Gmail SMTP errors and codes", Google "Email sender
// guidelines", Spamhaus "Spamtraps: fix the problem, not the symptom".
const content: CheckerLandingContent = {
  path: '/active-email-checker',
  metaTitle: 'Active Email Checker: Check If an Email Is Active | Giggal.ai',
  description:
    'Check if an email address is still active. See what an active email check can tell you, why addresses go inactive, and what to do with an old list.',
  ogTitle: 'Active Email Checker: Check If an Email Is Still Active',
  crumb: 'Active email checker',
  h1: 'Active email checker:',
  h1Accent: 'is this email address still in use?',
  heroIntro:
    'Enter an address to check if its mailbox still exists and still accepts mail. The check asks the mail server directly. It does not send an email.',
  consoleHeader: 'Active email checker',
  toolNote:
    'Checks the syntax, the domain’s DNS and MX records, catch-all status and whether the mailbox exists. One address at a time, no sign-up.',
  sections: [
    {
      kind: 'prose',
      heading: 'What an active email address means',
      paragraphs: [
        'People use the word active in two ways. The first meaning is technical. The mailbox exists, and the mail server for the domain still accepts mail for it. A mail server is the computer that receives email for a domain, such as gmail.com or a company’s own domain.',
        'The second meaning is human. A person still opens the mailbox and reads what arrives. This is often what you really want to know before you write to someone.',
        'An active email checker can answer the first question. No tool can answer the second one from the outside. A mailbox can exist and accept mail for years after its owner stopped reading it.',
      ],
      bullets: [
        '**A check can confirm:** the address is written correctly, the domain takes email, and the mailbox exists on the server.',
        '**Only the person can confirm:** that they read the mailbox. A reply, or a click on a link you sent, is the evidence.',
      ],
    },
    {
      kind: 'table',
      heading: 'What an active email check can and cannot tell you',
      intro: 'Each question below maps to one part of the check, or to something no check can see.',
      cols: ['Question', 'Can a check answer it?', 'How'],
      rows: [
        ['Is the address written correctly?', 'Yes', 'A syntax check looks for one @ sign, allowed characters and a domain after the @.'],
        [
          'Does the domain exist and take email?',
          'Yes',
          'A DNS lookup finds the domain’s MX records. An MX record names the server that takes mail for the domain. DNS is the public directory of domain names.',
        ],
        [
          'Does the mailbox still exist?',
          'Yes, on most servers',
          'The mail server is asked about the mailbox and answers yes or no. No message is sent.',
        ],
        [
          'Does the domain accept mail for every address?',
          'Yes',
          'This is called a catch-all domain. The check detects it, so a yes from the server is not taken at face value.',
        ],
        ['Does a person still read it?', 'No', 'Only the person’s own action shows this, such as a reply.'],
        ['Will the address still work next month?', 'No', 'People change jobs and close accounts at any time. A check shows the state of the mailbox when it ran.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why email addresses stop being active',
      paragraphs: [
        'Email addresses go out of use all the time. The reason decides what a check will show.',
        'Free email providers also close accounts that nobody uses. Yahoo Mail, for example, stops delivering to a mailbox that has not been opened for 12 months, as its help page shows.',
      ],
      bullets: [
        '**The person left the job.** The company closes or disables the work mailbox. Mail then bounces, often with 550 5.1.1 (the mailbox does not exist) or 550 5.2.1 (the account is disabled).',
        '**The company closed or changed its domain.** The old domain stops taking email, or the domain registration runs out. A check finds no mail server.',
        '**The account was closed for inactivity.** Google, Microsoft and Yahoo can each close accounts after a set time without use. Their rules are in the table below.',
        '**The person stopped reading but the account stays open.** The mailbox still exists and accepts mail. A check shows it as deliverable. This is the one case no check can see.',
      ],
      figure: {
        src: '/blog/shots/active-email-checker-yahoo-inactive-mailbox.webp',
        alt: 'Yahoo Help page titled Inactive mailboxes in Yahoo Mail. It says a mailbox not accessed for 12 months becomes inactive, stops receiving new emails, and its emails, folders, contacts and settings are permanently deleted.',
        caption: 'Screenshot of help.yahoo.com, taken 29 November 2026.',
      },
    },
    {
      kind: 'table',
      heading: 'Inactive account rules at Gmail, Outlook.com and Yahoo Mail',
      intro: 'These are the current rules from each provider’s own help pages, read on 29 November 2026.',
      cols: ['Provider', 'When the account counts as inactive', 'What can happen', 'Source'],
      rows: [
        [
          'Google (Gmail)',
          'The Google Account has not been used for 2 years. Reading or sending email counts as use. This applies to personal accounts only, not work or school accounts.',
          'Google may delete the account and its content, including Gmail. It emails the account and its recovery address first.',
          'Google Account Help, inactive account policy',
        ],
        [
          'Microsoft (Outlook.com, Hotmail)',
          'Nobody has signed in to the Microsoft account in a two-year period.',
          'Microsoft may close the account.',
          'Microsoft account activity policy',
        ],
        [
          'Yahoo Mail',
          'The mailbox has not been opened for 12 months. Signing in to the Yahoo account alone does not count.',
          'The mailbox stops receiving new email and its content is deleted. After 6 more months without a sign-in, the account is scheduled for deletion.',
          'Yahoo Help, inactive mailboxes in Yahoo Mail',
        ],
      ],
      note: 'Each provider lists exceptions, such as an active paid subscription. Check the provider’s page for the full rules before you rely on a date.',
    },
    {
      kind: 'prose',
      heading: 'Why mail to an inactive address hurts the sender',
      paragraphs: [
        'Mail to a closed address usually comes back as a hard bounce. Gmail, for example, answers 550 5.2.1 with the text “The email account that you tried to reach is inactive.”',
        'A bounce is not always the end of the story. Spamhaus, a blocklist operator, says some providers switch off an address, let it hard bounce for a long time, then turn it back on as a [spam trap](/glossary/spam-trap). A spam trap is an address that accepts mail but that no person reads. Spamhaus treats mail to one as a sign of a list hygiene problem.',
        'So remove an address for good after it hard bounces. Do not try it again later because it seems to work now.',
      ],
      figure: {
        src: '/blog/fig-active-email-checker-trap-path.webp',
        alt: 'Four stages of an old email address: active and accepting mail with 250, switched off when the person leaves, hard bouncing with 550 5.1.1 for 12 months or more, then turned back on as a spam trap that no person reads.',
      },
    },
    {
      kind: 'cards',
      heading: 'Active email checks on catch-all domains',
      intro:
        'Some company domains accept mail for any address, real or not. On these domains, a basic mailbox check gets a yes for every address.',
      cards: [
        {
          title: 'What a catch-all domain is',
          text: 'A catch-all domain is set up to accept mail for every name before the @ sign. Mail to a person who left the company is still accepted, so it does not bounce at first.',
        },
        {
          title: 'How other tools label them',
          text: 'Other tools label these addresses risky or accept-all, because a yes from the server proves nothing here. The decision is left to you.',
        },
        {
          title: 'How Giggal.ai handles them',
          text: 'Giggal.ai returns deliverable or undeliverable on catch-all addresses, for 1 credit each. Read more about [catch-all verification](/catch-all-verification).',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'How to check if an email is active by hand',
      paragraphs: [
        'A checker tells you if the mailbox exists. These manual steps add what a checker cannot see. Use them for one important contact, not for a whole list.',
      ],
      bullets: [
        '**Look for an automatic reply.** If you have written to the address before, look for a reply that says the person no longer works there. Some companies set one up when someone leaves.',
        '**Check the company website.** See if the person is still listed on the team or contact page.',
        '**Ask in a short email.** A reply is the only proof that a person reads the mailbox. Keep it short and say why you are writing.',
        '**Ask someone else at the company.** If the address bounces, a colleague can tell you who took over the work.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What to do with an old email list',
      intro:
        'A list that has not been mailed for a long time will hold closed accounts and possible spam traps. Clean it before you send to it. The full process is on the [email list cleaning](/email-list-cleaning) page.',
      steps: [
        {
          title: 'Find out how old each contact is',
          text: 'Note when each contact was added and when they last opened, clicked or replied, if your email tool records it.',
        },
        {
          title: 'Check every address',
          text: 'Run the whole list through a bulk check. It finds mailboxes that no longer exist without sending any email.',
        },
        {
          title: 'Remove undeliverable addresses for good',
          text: 'Delete them or add them to a suppression list, a list of addresses your tool must never mail. Do not bring them back later.',
        },
        {
          title: 'Ask the rest if they still want your email',
          text: 'Send a short email that asks people to confirm. Google’s sender guidelines tell senders to do this from time to time.',
        },
        {
          title: 'Stop mailing people who never respond',
          text: 'Google’s guidelines also suggest unsubscribing recipients who do not open or read your messages. A mailbox that exists is not enough reason to keep mailing it.',
        },
        {
          title: 'Check new addresses when you collect them',
          text: 'Check each address on your sign-up form. Then check the whole list again before each large send.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Active email checks in Giggal.ai',
      paragraphs: [
        'The checker on this page is free, needs no sign-up and checks one address at a time.',
        'For a list, an account comes with 1,000 free credits and needs no card. After that, checks cost $9.90 per 10,000 emails, pay as you go. Credits never expire, so you can keep some for the next list.',
        'Giggal.ai also checks addresses behind 15 secure email gateways, such as Proofpoint and Mimecast. A secure email gateway is a filter that many companies put in front of their mail server.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How can I check if an email address is active?',
      a: 'Enter it in the active email checker on this page. The check confirms that the domain takes email and that the mailbox exists, without sending anything. To know that a person reads it, you need a reply from them.',
    },
    {
      q: 'Can I check if an email is active without sending an email?',
      a: 'Yes, for the mailbox. The checker asks the mail server if the mailbox exists and closes the connection before any message is sent. Whether a person reads the mailbox cannot be checked without contacting them.',
    },
    {
      q: 'Does an active email address mean someone reads it?',
      a: 'Not always. An active address is one whose mailbox exists and accepts mail. A mailbox can stay open for years after its owner stopped reading it.',
    },
    {
      q: 'How long before Google deletes an inactive Gmail account?',
      a: 'Google’s policy says it may delete a Google Account that has not been used for 2 years, along with its Gmail content. Reading or sending email counts as use. Google emails the account and its recovery address before it deletes anything. The policy covers personal Google Accounts only. Work and school accounts follow their organization’s rules.',
    },
    {
      q: 'Does Microsoft close inactive Outlook.com accounts?',
      a: 'Yes. Microsoft’s account activity policy says you must sign in at least once in a two-year period to keep the account active. Outlook.com and Hotmail addresses use Microsoft accounts.',
    },
    {
      q: 'What happens to a Yahoo Mail mailbox that nobody uses?',
      a: 'Yahoo says a mailbox that is not opened for 12 months becomes inactive. It stops receiving new email, and its content is deleted. Signing in to the Yahoo account alone does not count as using the mailbox.',
    },
    {
      q: 'Why does the checker show deliverable for an address nobody uses?',
      a: 'The check tests the mailbox, not the person. If the account is still open, the server accepts mail for it, so the result is deliverable. Only a reply or other action by the person shows that someone reads it.',
    },
    {
      q: 'Can you check if an email is active on a catch-all domain?',
      a: 'A catch-all domain accepts mail for every address, so a basic check cannot tell real mailboxes from closed ones. Other tools label these addresses risky or accept-all. Giggal.ai returns deliverable or undeliverable on them, for 1 credit each.',
    },
    {
      q: 'Is it safe to email an address that bounced last year?',
      a: 'No. Spamhaus says some addresses that hard bounced for a long time are later turned back on as spam traps. Remove an address for good after it hard bounces.',
    },
    {
      q: 'How often should I check if the emails on my list are still active?',
      a: 'Check each address when you collect it. Check the whole list again before a large send, and always before mailing a list you have not used for a long time.',
    },
  ],
  ctaBand: 'Find the inactive addresses on your list before you send',
  related: [
    { href: '/blog/how-to-verify-an-email-address', label: 'How to verify an email address' },
    { href: '/bounce-email-checker', label: 'Email bounce checker' },
    { href: '/fake-email-checker', label: 'Fake email checker' },
  ],
  updated: '2026-11-29',
}

export default content
