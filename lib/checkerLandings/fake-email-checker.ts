import type { CheckerLandingContent } from '@/lib/checkerLandings/types'

// /fake-email-checker. Intent: "is this email address fake / made up?"
// Sources (read 2026-11-29): Spamhaus "Spamtraps: fix the problem, not the
// symptom" (pristine and typo traps), Gmail Help "Dots don't matter in Gmail
// addresses" (support.google.com/mail/answer/7436150), Google Workspace
// "Create task-specific email addresses" (support.google.com/a/users/answer/9308648),
// Gmail Help "Trace an email with its full headers" (support.google.com/mail/answer/29436),
// Microsoft "View internet message headers in Outlook".
const content: CheckerLandingContent = {
  path: '/fake-email-checker',
  metaTitle: 'Fake Email Checker: Check If an Email Is Fake | Giggal.ai',
  description:
    'Free fake email checker. Check if an email address is made up, mistyped or disposable, and learn what a sign-up form should do with each kind of fake.',
  ogTitle: 'Fake Email Checker: Check If an Email Address Is Fake',
  crumb: 'Fake email checker',
  h1: 'Fake email checker:',
  h1Accent: 'spot made-up and throwaway addresses',
  heroIntro:
    'Check if an email address is fake before you accept it. The checker tests the format, the domain and the mailbox. It does not send an email.',
  consoleHeader: 'Fake email checker',
  toolNote:
    'Checks the syntax, the domain’s DNS and MX records, catch-all status and whether the mailbox exists. It also flags known disposable email services. One address at a time, no sign-up.',
  sections: [
    {
      kind: 'cards',
      heading: 'Six kinds of fake email addresses',
      intro:
        'A fake email address is one that does not lead to the person who typed it. Some are made up. Others are real inboxes used to hide a real identity. Each kind needs a different check.',
      cards: [
        {
          title: 'Made-up addresses',
          text: 'Random letters typed to get past a form. Example: xkqz7@nomail-site.xyz. The domain may not take email, or the mailbox does not exist.',
        },
        {
          title: 'Typos in the domain',
          text: 'A real person types anna@gmial.com instead of anna@gmail.com. The address looks right but cannot reach them. Some typo domains are run as spam traps.',
        },
        {
          title: 'Disposable addresses',
          text: 'A free temporary inbox from a throwaway email service. It works for a short time, then the service deletes it. People use one to get a download or a trial without giving their real address.',
        },
        {
          title: 'Role addresses',
          text: 'A shared inbox such as info@, sales@ or admin@. It is real, but it belongs to a team, not a person. Some people type one so they do not have to give their own address.',
        },
        {
          title: 'Spam traps',
          text: 'An address kept only to catch senders who mail people without permission. Spamhaus says some were never given to a person or shown on a website. Others are hidden on web pages to catch senders who scrape addresses.',
        },
        {
          title: 'Someone else’s real address',
          text: 'A person types an address that works but belongs to someone else. Every check passes, because the mailbox is real. Only a confirmation email shows that the owner agreed.',
        },
      ],
    },
    {
      kind: 'table',
      heading: 'How each kind of fake email is detected',
      intro:
        'Fake email verification means running the right check for each kind. The free checker above covers the format, the domain, known disposable services and the mailbox. Other kinds need a list or a confirmation step.',
      cols: ['Kind of fake address', 'How it is detected', 'Caught by the checker above?'],
      rows: [
        [
          'Wrong format, such as anna.example.com',
          'A syntax check looks for one @ sign, allowed characters and a domain after the @.',
          'Yes',
        ],
        [
          'Made up, at a domain with no mail server',
          'A DNS lookup finds no MX record. An MX record is the DNS entry that names the server that takes mail for a domain.',
          'Yes',
        ],
        [
          'Made up, at a real provider such as gmail.com',
          'The mail server is asked about the mailbox and answers that it does not exist.',
          'Yes',
        ],
        [
          'Domain typo, such as gmial.com',
          'A typo domain with no mail server fails the DNS lookup. A typo domain that accepts mail needs a list of common misspellings.',
          'Partly',
        ],
        [
          'Disposable address',
          'The domain is compared with a list of known throwaway services. The checker above shows these as Disposable Email. The [disposable email checker](/disposable-email-checker) runs this check on its own.',
          'Yes',
        ],
        [
          'Role address',
          'The part before the @ is compared with common team names. Use the [role account checker](/role-account-checker) for this.',
          'Use the role check',
        ],
        [
          'Spam trap',
          'Traps are built to look like normal addresses. No checker can find all of them. Confirmed opt-in keeps them off your list.',
          'No',
        ],
        ['Someone else’s real address', 'Only a confirmation email with a link proves the owner agreed.', 'No'],
      ],
    },
    {
      kind: 'table',
      heading: 'What a sign-up form should do with each fake email',
      intro:
        'Blocking every odd address also blocks real people. Match the action to the risk. Tell the person what to fix in plain words.',
      cols: ['What the check finds', 'Block it?', 'What the form should do'],
      rows: [
        ['Wrong format', 'Yes', 'Show a short message: “Please check your email address. It needs an @ and a domain.”'],
        ['Likely typo in the domain', 'No, ask first', 'Suggest the fix: “Did you mean anna@gmail.com?” Let the person accept it or keep what they typed.'],
        ['Mailbox does not exist', 'Yes', 'Ask for another address. The current one will bounce.'],
        [
          'Disposable domain',
          'Depends on the form',
          'Block it on free trials, coupons and anything that can be claimed more than once. On a newsletter form, you may accept it, knowing it will stop working later.',
        ],
        [
          'Role address',
          'Usually no',
          'Accept it on business forms, where a team inbox is normal. Ask for a personal address only if you really need one.',
        ],
        ['Catch-all domain', 'No', 'Do not block it. Check the address in full, or rely on the confirmation email.'],
        ['Address passes every check', 'No', 'Send a confirmation link before you add the address to any marketing list. This is called double opt-in.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'The order of fake email checks on a sign-up form',
      paragraphs: [
        'Run the cheap checks first, while the person is still on the page. A format check can run in the browser as they type. A typo suggestion can appear before they press the button.',
        'Run the domain and mailbox checks on your server when the form is sent. Your website’s code can do this through the [email validation API](/email-validation-api). An API is a way for one program to ask another service a question and get an answer back.',
        'End with a confirmation email. It is the only step that proves the person owns the inbox. Start the trial or add the person to your list only after they click the link.',
      ],
      figure: {
        src: '/blog/fig-fake-email-checker-signup-order.webp',
        alt: 'Five fake email checks for a sign-up form, in order: format, domain typo suggestion, disposable domain, mailbox exists, and a confirmation link that only the inbox owner can click.',
      },
    },
    {
      kind: 'prose',
      heading: 'Example: fake sign-ups on a free trial',
      paragraphs: [
        '**This is a made-up example to show a common pattern.** It is not data from a real company.',
        'A small software company offers a free 14-day trial. Each trial needs only an email address. One week, the team sees many new trials that look like this:',
      ],
      bullets: [
        'j.smith+t1@gmail.com, j.smith+t2@gmail.com and jsmith+t3@gmail.com. Gmail sends all three to the same inbox. Dots do not matter in personal Gmail addresses, and mail to any plus-sign variation arrives in the main inbox.',
        'Addresses at throwaway email services that delete the inbox after a short time.',
        'Random strings such as qz81kd@ at domains with no mail server, entered by a script.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How the company stopped the fake trial sign-ups',
      intro: 'The same made-up example, continued. Each change targets one of the patterns above.',
      steps: [
        {
          title: 'Check the mailbox on the trial form',
          text: 'The form now checks the domain and the mailbox when it is sent. Random strings at domains with no mail server are refused.',
        },
        {
          title: 'Block disposable domains on trials only',
          text: 'The trial form refuses known throwaway services. The newsletter form still accepts them, because a lost newsletter reader costs little.',
        },
        {
          title: 'Compare Gmail addresses without dots and plus tags',
          text: 'Before it looks for a duplicate trial, the system removes dots and everything from the plus sign to the @ in Gmail addresses. j.smith+t2@gmail.com becomes jsmith@gmail.com.',
        },
        {
          title: 'Start the trial after the confirmation click',
          text: 'The trial opens only when the person clicks a link sent to the address. This stops trials on addresses the person does not control.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Fake email address or fake email message?',
      paragraphs: [
        'This page checks email addresses. If you received a suspicious email, the question is different. A scammer can send from a real, working address, so the address can pass every check.',
        'The sender name and the From address can also be forged. This is called email spoofing. To see where a message really came from, open its full headers. Headers are the hidden lines at the top of every email. They record the servers the message passed through and the results of SPF, DKIM and DMARC, the checks that prove mail comes from the domain it claims.',
        'Paste the headers into the [email header analyzer](/email-header-analyzer) to read them in plain words. This is how to open them:',
      ],
      bullets: [
        '**Gmail on a computer:** open the email, click More next to Reply, then click Show original.',
        '**Classic Outlook for Windows:** open the email in its own window, then go to File, then Properties. The headers are in the Internet headers box.',
        '**New Outlook and Outlook.com:** open the email, select More actions, then View, then View message details.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Fake email verification with Giggal.ai',
      paragraphs: [
        'The checker on this page is free, needs no sign-up and checks one address at a time.',
        'Giggal.ai checks syntax, the domain’s DNS and MX records, catch-all status and whether the mailbox exists. It returns deliverable or undeliverable on catch-all addresses, for 1 credit each. It also checks addresses behind 15 secure email gateways, such as Proofpoint and Mimecast.',
        'An account comes with 1,000 free credits and needs no card. After that, checks cost $9.90 per 10,000 emails, pay as you go, and credits never expire.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I check if an email address is fake?',
      a: 'Enter it in the fake email checker on this page. It checks the format, whether the domain takes email and whether the mailbox exists. It also flags known disposable email services. To find role addresses such as info@, use the role account checker.',
    },
    {
      q: 'What is fake email verification?',
      a: 'Fake email verification means checking an address before you accept or use it. It finds addresses that are made up, mistyped or from throwaway services. It does this without sending an email to the address.',
    },
    {
      q: 'Can a fake email checker tell me who owns an address?',
      a: 'No. A checker tests whether the mailbox exists and accepts mail. It cannot tell you the name of the person behind it, or whether that person agreed to sign up.',
    },
    {
      q: 'Is a disposable email address fake?',
      a: 'It is a real inbox, but only for a short time. The service deletes it later, so mail you send afterwards will not reach anyone. That is why many trial and coupon forms refuse disposable domains.',
    },
    {
      q: 'Is info@ or sales@ a fake email address?',
      a: 'No. These are role addresses, which are shared team inboxes. They are real and often useful on business forms. They do not tell you which person signed up.',
    },
    {
      q: 'Is a Gmail address with a plus sign fake?',
      a: 'No. Mail sent to name+anything@gmail.com arrives in the inbox of name@gmail.com. People use it to sort their mail. The address is real, but one person can use it to sign up many times.',
    },
    {
      q: 'Why did a fake-looking address pass the check?',
      a: 'The mailbox is real. Someone may have typed a working address that is not theirs, or a team inbox. Only a confirmation email shows that the owner of the inbox agreed.',
    },
    {
      q: 'Should I block all disposable email addresses on my sign-up form?',
      a: 'Block them where a fake account costs you money, such as free trials and coupons. On a newsletter form, blocking them may turn away real readers. Decide form by form.',
    },
    {
      q: 'How do I know if an email I received is fake?',
      a: 'Checking the sender’s address is not enough, because scammers can use real addresses or forge the From line. Open the full headers of the message and look at the SPF, DKIM and DMARC results. In Gmail, click More next to Reply, then Show original.',
    },
    {
      q: 'Does the fake email checker send an email to the address?',
      a: 'No. It asks the mail server if the mailbox exists and closes the connection before any message is sent. The owner of the address receives nothing.',
    },
  ],
  ctaBand: 'Stop fake email addresses before they reach your list',
  related: [
    { href: '/glossary/spam-trap', label: 'What a spam trap is' },
    { href: '/active-email-checker', label: 'Active email checker' },
    { href: '/bounce-email-checker', label: 'Email bounce checker' },
  ],
  updated: '2026-11-29',
}

export default content
