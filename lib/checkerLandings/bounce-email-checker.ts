import type { CheckerLandingContent } from '@/lib/checkerLandings/types'

// /bounce-email-checker. Intent: "will this address bounce if I send to it?"
// Sources (read 2026-11-29): RFC 5321 (SMTP reply codes, retry timing),
// RFC 3463 (enhanced status codes), Google Workspace "Gmail SMTP errors and
// codes", Google "Email sender guidelines", Spamhaus "Spamtraps: fix the
// problem, not the symptom".
const content: CheckerLandingContent = {
  path: '/bounce-email-checker',
  metaTitle: 'Email Bounce Checker: Check If an Email Will Bounce | Giggal.ai',
  description:
    'Free email bounce checker. Check if an email will bounce before you send, learn hard vs soft bounces, and read bounce codes such as 550 5.1.1.',
  ogTitle: 'Email Bounce Checker: Check If an Email Will Bounce',
  crumb: 'Email bounce checker',
  h1: 'Email bounce checker:',
  h1Accent: 'check if an email will bounce',
  heroIntro:
    'Enter an address to see if mail sent to it would hard bounce. The bounce check asks the recipient’s mail server if the mailbox exists. It does not send an email.',
  consoleHeader: 'Email bounce checker',
  toolNote:
    'Checks the syntax, the domain’s DNS and MX records, catch-all status and whether the mailbox exists. One address at a time, no sign-up.',
  sections: [
    {
      kind: 'prose',
      heading: 'What an email bounce is',
      paragraphs: [
        'An email bounce is a message that comes back to you because it could not be delivered. The message that comes back is called a bounce message or a non-delivery report. It often arrives from a sender named Mail Delivery Subsystem or MAILER-DAEMON.',
        'The bounce is sent by a mail server. A mail server is the computer that receives email for a domain. The domain is the part of the address after the @ sign, such as example.com.',
        'Every bounce message carries a code that says why delivery failed. The first digit of the code tells you if the failure is permanent or temporary. That difference decides what you should do with the address.',
      ],
    },
    {
      kind: 'table',
      heading: 'Hard bounce vs soft bounce',
      intro:
        'Mail servers sort every failed delivery into one of two groups. A hard bounce is permanent. A soft bounce is temporary.',
      cols: ['Question', 'Hard bounce', 'Soft bounce'],
      rows: [
        ['What it means', 'The server refused the message for good.', 'The server could not take the message right now.'],
        ['Reply code starts with', '5, for example 550 or 5.1.1', '4, for example 452 or 4.2.2'],
        [
          'Common causes',
          'The mailbox does not exist. The domain does not exist. The account is disabled.',
          'The mailbox is full. The server is busy or offline. Mail is arriving too fast.',
        ],
        [
          'Does the sending server try again?',
          'No. The SMTP standard says the sender should not repeat the same request.',
          'Yes. The standard says to keep retrying for at least four to five days before giving up.',
        ],
        [
          'What you should do',
          'Remove the address from your list after the first hard bounce.',
          'Keep the address for now. Remove it if it soft bounces on several sends in a row.',
        ],
      ],
      note: 'Code classes from RFC 3463. Retry rules from RFC 5321, section 4.5.4.1, which says a sender should keep trying for at least four to five days before giving up.',
    },
    {
      kind: 'table',
      heading: 'Common email bounce codes and what they mean',
      intro:
        'A bounce message shows a three-digit SMTP reply code. It often adds a longer code with dots, called an enhanced status code. The wording differs between providers. The text below is Gmail’s own wording.',
      cols: ['Code', 'Type', 'What it means', 'Gmail’s wording'],
      rows: [
        ['550 5.1.1', 'Hard', 'The mailbox does not exist. Often a typo or a deleted account.', 'The email account that you tried to reach does not exist.'],
        ['553 5.1.2', 'Hard', 'The domain after the @ sign cannot be found.', 'We weren’t able to find the recipient domain.'],
        ['550 5.2.1', 'Hard', 'The account exists but has been disabled.', 'The email account that you tried to reach is inactive.'],
        ['552 5.2.2', 'Hard', 'The mailbox is full and nobody is using it.', 'The recipient’s inbox is out of storage space and inactive.'],
        ['452 4.2.2', 'Soft', 'The mailbox is full. It may accept mail once the owner deletes some.', 'The recipient’s inbox is out of storage space.'],
        ['450 4.2.1', 'Soft', 'This person is receiving mail too quickly. Slow down and retry.', 'The user you are trying to contact is receiving email too quickly.'],
        ['421 4.7.0', 'Soft', 'The server closed the connection for now and asks you to try later.', 'Try again later, closing connection.'],
        [
          '550 5.7.1',
          'Hard, policy',
          'The receiving side’s rules refused the message. The address may be fine.',
          'The user or domain that you are sending to (or from) has a policy that prohibits the email that you sent.',
        ],
        [
          '550 5.7.26',
          'Hard, policy',
          'Your message failed your own domain’s DMARC check. Fix your sending setup, not the list.',
          'Unauthenticated email from domain-name is not accepted due to domain’s DMARC policy.',
        ],
      ],
      note: 'Gmail wording from the Google Workspace page Gmail SMTP errors and codes, read on 29 November 2026. Class meanings from RFC 3463. A bounce check before sending finds the addresses behind 5.1.1 and 5.1.2 bounces. Policy bounces and full mailboxes depend on the day you send.',
    },
    {
      kind: 'prose',
      heading: 'How to read a bounce message you received',
      paragraphs: [
        'Bounce codes also explain a bounce that already came back to you. Gmail, for example, sends its bounce messages from Mail Delivery Subsystem at mailer-daemon@googlemail.com. The subject line is usually Delivery Status Notification (Failure).',
        'The bounce message includes the reply from the receiving mail server. Here is an example of one. The address it refers to, anna@example.com, is made up.',
        '**550 5.1.1 The email account that you tried to reach does not exist.**',
        'Read the code one part at a time. The meaning of each part comes from RFC 3463, the standard for these codes.',
      ],
      bullets: [
        '**550** is the basic three-digit SMTP code. A first digit of 5 means a permanent failure.',
        '**The first 5 in 5.1.1** is the class. It also means permanent. Sending the same message again will not help.',
        '**The middle 1** is the subject. It means the problem is with the address. A 2 here points to the mailbox, such as a full inbox. A 7 points to security or policy rules.',
        '**The last 1** is the detail. RFC 3463 names 5.1.1 “Bad destination mailbox address”. In plain words, that mailbox does not exist.',
        '**What to do:** remove anna@example.com from your list, or ask the person for the correct address.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Why email bounces hurt the sender',
      paragraphs: [
        'A bounce costs more than one lost message. Mailbox providers and blocklist operators look at how a sender handles bad addresses. Google and Spamhaus both publish rules about it, listed below.',
        'Your email sending service also sees your bounces. This is the tool you send campaigns from, such as Mailchimp or HubSpot. Check its terms for any limit on bounces.',
        'You can [work out your bounce rate](/bounce-rate-calculator) from the number of bounces and the number of emails sent.',
      ],
      bullets: [
        'Google’s email sender guidelines tell senders to unsubscribe recipients who have multiple bounced messages.',
        'The same guidelines say to reduce sending volume when messages start bouncing or being deferred, until the error rate drops.',
        'Spamhaus, a blocklist operator, says some addresses that hard bounce for a long time are later turned into spam traps. Mail to a spam trap is a sign of poor list hygiene.',
      ],
    },
    {
      kind: 'prose',
      heading: 'How a bounce check works without sending an email',
      paragraphs: [
        'Email moves between servers using SMTP, the Simple Mail Transfer Protocol. Before a server accepts a message, the sender names each recipient. The server answers yes or no for each one before any message text is sent.',
        'A bounce check uses only that first part. It finds the domain’s mail server through the MX record. An MX record is an entry in DNS that names the server that takes mail for a domain. DNS is the public directory that links domain names to servers.',
        'The check then names the recipient with the RCPT TO command. A 250 reply means the server accepts mail for that mailbox. A 550 reply with 5.1.1 means the mailbox does not exist, so a real email would hard bounce.',
        'The check closes the connection before the DATA step, where the message itself would be sent. The person who owns the address receives nothing.',
        'Some domains reply 250 for every address, real or not. These are catch-all domains. Other tools label such addresses risky or accept-all, so you cannot tell which ones will bounce. Read how [catch-all verification](/catch-all-verification) gives a clear result for them.',
      ],
      figure: {
        src: '/blog/fig-bounce-email-checker-smtp-steps.webp',
        alt: 'Five steps of a bounce check: find the mail server through the MX record, send EHLO, send MAIL FROM and RCPT TO, read the 250 or 550 5.1.1 reply, then QUIT before DATA so no message is sent.',
      },
    },
    {
      kind: 'table',
      heading: 'What each bounce check result means',
      intro:
        'The checker above shows one of four results. It also shows whether the domain is catch-all. Here is what each result says about the chance of a bounce.',
      cols: ['Result', 'What it means', 'Will it bounce?', 'What to do'],
      rows: [
        [
          '**Deliverable**',
          'The mail server confirmed that the mailbox exists.',
          'A hard bounce is unlikely. A soft bounce can still happen on the day you send.',
          'Send to it.',
        ],
        [
          '**Undeliverable**',
          'The mailbox or the domain does not exist, or the address is written wrongly. Addresses at known disposable email services also get this result, shown as Disposable Email.',
          'Yes. Mail to it will hard bounce.',
          'Remove it, or ask the person for the correct address.',
        ],
        [
          '**Risky**',
          'The server accepted the address, but the check has low confidence in it.',
          'It may bounce.',
          'Send only if you know the person. Leave it out of large sends.',
        ],
        [
          '**Unknown**',
          'The mail server did not give a clear answer during the check.',
          'The check cannot tell yet.',
          'Check it again later, before you send.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'How to check an email list for bounces before a campaign',
      intro:
        'The checker above takes one address at a time. To check a whole list, upload it to the [bulk email verifier](/bulk-email-verifier). The steps are the same in most tools.',
      steps: [
        {
          title: 'Export the list as a CSV file',
          text: 'Download your contacts from your email tool or CRM. A CRM is the database where a business keeps its customer contacts. A CSV file is a plain spreadsheet file that almost every tool can read.',
        },
        {
          title: 'Run the bounce check on every address',
          text: 'Each address is checked for syntax, DNS and MX records, catch-all status and mailbox existence. No email is sent to anyone on the list.',
        },
        {
          title: 'Remove the undeliverable addresses',
          text: 'These would hard bounce. Delete them, or add them to a suppression list. A suppression list holds addresses your tool must never mail again.',
        },
        {
          title: 'Decide on risky and unknown addresses',
          text: 'Check unknown addresses again later. Send to risky addresses only when you know the person, or leave them out of the campaign.',
        },
        {
          title: 'Check again close to the send date',
          text: 'Lists change all the time. People leave jobs and accounts get closed. A list checked months ago will have new bad addresses.',
        },
        {
          title: 'Read the bounces after you send',
          text: 'Remove every hard bounce at once. Track soft bounces across your next few sends, and remove addresses that keep failing.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Bounces a bounce checker cannot predict',
      intro:
        'A check before sending removes the addresses that do not exist. Some bounces depend on the day you send or on your own setup. No bounce checker can rule those out.',
      cards: [
        {
          title: 'A mailbox that fills up',
          text: 'A mailbox can be full on the day of your send even if it passed the check. The server then returns a soft bounce, such as 452 4.2.2.',
        },
        {
          title: 'A busy or offline server',
          text: 'A mail server can be down when your campaign goes out. Your sending server will usually retry, and the message may arrive later.',
        },
        {
          title: 'Sending too fast',
          text: 'Gmail answers 450 4.2.1 when one person receives mail too quickly. Spread large sends out over time.',
        },
        {
          title: 'Content and policy blocks',
          text: 'A 5.7.1 reply means the receiving side’s rules refused the message. That is about the message or your sending reputation, not the address.',
        },
        {
          title: 'Your own authentication',
          text: 'SPF, DKIM and DMARC are DNS records that prove your mail really comes from your domain. If they are wrong, Gmail can reject your mail with 5.7.26.',
        },
        {
          title: 'Addresses that close later',
          text: 'An address can pass today and be deleted next month. A check tells you the state of the mailbox at the moment it ran.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Email bounce test: send a test email or check first?',
      paragraphs: [
        'Some people test an address by sending a real email and waiting to see if it bounces. That works for one address you are unsure about. For a list, it adds real bounces to your sending record, which is what you wanted to avoid.',
        'A test send is also slow to give a clear answer. A hard bounce comes back as soon as the server refuses the address. A soft bounce may only come back when the sending server gives up, and the SMTP standard says that should take at least four to five days.',
        'A bounce check gives the answer in seconds and sends nothing. Use a test email only when you need to know that a person reads the inbox, because only a reply shows that.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Bounce checks in Giggal.ai',
      paragraphs: [
        'The checker on this page is free and needs no sign-up. It checks one address at a time.',
        'For lists, an account comes with 1,000 free credits and needs no card. After that, checks cost $9.90 per 10,000 emails, pay as you go, and credits never expire.',
        'Giggal.ai returns deliverable or undeliverable on catch-all addresses, for 1 credit each. It also checks addresses behind 15 secure email gateways, such as Proofpoint and Mimecast. A secure email gateway is a filter that some companies put in front of their mail server.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What is an email bounce checker?',
      a: 'An email bounce checker tells you if mail sent to an address would bounce. It checks the address format, the domain’s mail servers and whether the mailbox exists. It does this before you send anything.',
    },
    {
      q: 'Can I check if an email will bounce without sending an email?',
      a: 'Yes. The checker asks the recipient’s mail server about the mailbox, then closes the connection before any message is sent. The person who owns the address receives nothing.',
    },
    {
      q: 'What is the difference between a hard bounce and a soft bounce?',
      a: 'A hard bounce is a permanent failure, such as a mailbox that does not exist. Its code starts with 5. A soft bounce is a temporary failure, such as a full mailbox or a busy server. Its code starts with 4.',
    },
    {
      q: 'What does 550 5.1.1 mean in a bounce message?',
      a: '550 5.1.1 means the mailbox does not exist on that server. The usual causes are a typo in the part before the @ sign or an account that was deleted. Remove the address or ask the person for the correct one.',
    },
    {
      q: 'Why did an email bounce after it passed the bounce check?',
      a: 'The check shows the state of the mailbox when it ran. The mailbox may have filled up, the server may have been busy, or the account may have closed since. A policy block such as 5.7.1 is about the message or the sender, not the address.',
    },
    {
      q: 'Can I check an email list for bounces for free?',
      a: 'The checker on this page is free for single addresses and needs no sign-up. For a list, a Giggal.ai account comes with 1,000 free credits and needs no card. One credit checks one address.',
    },
    {
      q: 'Should I remove soft bounces from my list?',
      a: 'Not after one soft bounce. A full mailbox or a busy server can recover. Remove the address if it keeps soft bouncing across several sends in a row.',
    },
    {
      q: 'Does a bounce checker work on catch-all domains?',
      a: 'A catch-all domain accepts mail for every address, so a basic check cannot tell which mailboxes are real. Other tools label these addresses risky or accept-all. Giggal.ai returns deliverable or undeliverable on them, for 1 credit each.',
    },
    {
      q: 'What bounce rate is too high?',
      a: 'Google’s email sender guidelines do not set a bounce rate limit. Your email sending service may set its own limit, so read its terms. Remove every hard bounce after each send to keep the rate low.',
    },
    {
      q: 'How often should I check my email list for bounces?',
      a: 'Check new addresses when you collect them. Check the whole list again before a large campaign, and always after a long gap without sending. People leave jobs and close accounts all the time.',
    },
  ],
  ctaBand: 'Check your whole list for bounces before your next campaign',
  related: [
    { href: '/blog/hard-bounce-vs-soft-bounce', label: 'Hard bounce vs soft bounce, explained' },
    { href: '/blog/how-to-reduce-email-bounce-rate', label: 'How to reduce your email bounce rate' },
    { href: '/email-list-cleaning', label: 'Email list cleaning' },
  ],
  updated: '2026-11-29',
}

export default content
