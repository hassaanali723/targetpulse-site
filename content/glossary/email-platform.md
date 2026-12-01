---
title: Email platform
seoTitle: "What Is an Email Platform? Types and Features"
description: What an email platform is, the four kinds people mean (marketing, transactional, sales, mailbox), features to compare, pricing models and sending rules.
slug: email-platform
date: 2026-12-01
updated: 2026-12-01
keyword: what is an email platform
short: An email platform is software for writing, sending and tracking email. The term covers four kinds of tool, from newsletter software and transactional email services to sales email tools and mailbox providers such as Gmail.
related: esp, deliverability, double-opt-in, email-preference-center, spf, hard-bounce
cta: Clean your list before you import it into a new email platform
---

## What is an email platform?

An email platform is software that you use to write, send and track email. Most often, people mean a tool that sends email to many people at once, such as a newsletter service. But the same words are used for several different kinds of tool.

When someone asks "which email platform do you use?", they may mean any of these:

- the tool that sends their newsletters
- the service their app uses to send receipts and password resets
- the tool their sales team uses to send follow-up emails
- the service that hosts their inbox, such as Gmail or Outlook

Each one does a different job. Knowing which kind you need makes the choice much easier.

## The four kinds of email platform

![Table comparing an email marketing platform, a transactional email service, a sales engagement tool and a mailbox provider: what each sends, who gets it, what starts a send, and example tools](/blog/fig-email-platform-types.webp)

### Email marketing platform

An email marketing platform sends the same email to many subscribers. You build a list, write a campaign in an editor and choose when it goes out. Mailchimp, Klaviyo and Brevo are examples.

These platforms also run automated series. An automated series is a set of emails that a rule sends, such as a welcome email the day someone subscribes. They handle unsubscribes, bounces and reports on opens and clicks.

Most of them charge by the number of contacts on your list. Mailchimp's pricing page shows plans by contact count. Its free plan allows 250 contacts and up to 500 emails a month, with a maximum of 250 a day ([Mailchimp pricing](https://mailchimp.com/pricing/marketing/)).

### Transactional email service

A transactional email service sends one email to one person after they do something. Receipts, password resets, shipping updates and sign-in codes are transactional emails. An [order confirmation email](/glossary/order-confirmation-email) is a common example.

Your website or app sends these through an API. An API is a way for one program to give instructions to another. The app says "send this receipt to this address", and the service sends it within seconds. Amazon SES, Postmark and SendGrid are examples.

These services usually charge by the number of emails sent. Amazon SES lists outbound email at $0.10 per 1,000 emails on its à la carte pricing. New accounts start on its Essentials plan at $0.16 per 1,000 emails and can switch ([Amazon SES pricing](https://aws.amazon.com/ses/pricing/), checked 1 December 2026).

### Sales engagement tool

A sales engagement tool sends one-to-one emails to prospects in planned steps. A step might be "send the first email, wait three days, send a follow-up if there is no reply". Salespeople call this a sequence. Outreach, Salesloft and lemlist are examples.

These tools usually connect to each salesperson's own Gmail or Outlook mailbox. The emails come from that person's address, and replies arrive in their inbox. The tool stops the sequence when someone replies.

### Mailbox provider

A mailbox provider hosts the inbox where you read and write your own email. Gmail, Outlook.com and Yahoo Mail are mailbox providers. Google Workspace and Microsoft 365 are the business versions.

A mailbox provider is built for a person, not for bulk sending. It has no tools for lists, campaigns or unsubscribe links. It is also the place where everyone else's emails arrive, so its spam filters decide what lands in the inbox.

## A simple example

Here is how one small online shop uses all four kinds of email platform.

1. **The team reads mail in Google Workspace.** Customer questions and supplier emails arrive in their Gmail inboxes. That is their mailbox provider.
2. **The shop sends receipts through a transactional service.** When a customer pays, the shop's website calls the service's API. The receipt arrives a few seconds later.
3. **The monthly newsletter goes out from a marketing platform.** It goes to 8,000 subscribers who signed up on the website.
4. **The owner contacts wholesale buyers with a sales tool.** It sends three short emails from her own Gmail address over two weeks, and stops when a buyer replies.

The shop is an example. Its four tools each do a job the others are not built for.

## Email platform vs ESP

ESP means email service provider. An [ESP](/glossary/esp) is a company whose servers send email for you. Email marketing platforms and transactional services are both ESPs.

"Email platform" is a looser term. It can mean an ESP, but people also use it for sales tools and mailbox providers. A sales engagement tool, for example, often sends through your own Gmail or Outlook account rather than its own servers.

## Features to compare in an email platform

Once you know the kind you need, these are the features to compare.

| Feature | What to check |
|---|---|
| **Sending type** | Bulk campaigns, one-to-one emails, or emails triggered by your app. |
| **Contacts and lists** | How lists are stored, how you add tags or segments, and how imports work. |
| **Automation** | Welcome series, follow-ups, and emails triggered by actions on your website. |
| **Editor and templates** | A drag-and-drop editor, HTML editing, and how emails look on phones. |
| **Authentication setup** | Help publishing SPF, DKIM and DMARC records for your own domain. |
| **Bounce and complaint handling** | Whether it stops sending to addresses that hard bounce or mark you as spam. |
| **Unsubscribe tools** | One-click unsubscribe and a page where people choose what they get. |
| **API and integrations** | Connections to your CRM, online store, forms and other tools. |
| **Reports** | Delivered, bounced, opened, clicked, unsubscribed and spam complaints. |
| **Pricing model** | Per contact, per email sent, or per user. |
| **Support and data location** | How to reach support, and where your data is stored. |

A preference page lets subscribers choose topics and frequency instead of leaving. Our page on the [email preference center](/glossary/email-preference-center) explains what it should include.

## How email platforms charge

The pricing model often tells you what kind of platform you are looking at.

| Pricing model | Common for | Example from the vendor's page |
|---|---|---|
| **Per contact** | Email marketing platforms | Mailchimp plans are priced by number of contacts. |
| **Per email sent** | Transactional email services | Amazon SES: $0.10 per 1,000 emails à la carte, or $0.16 on the Essentials plan new accounts start on. |
| **Per user per month** | Mailbox providers | Google Workspace Business Starter: $7 per user per month with a one-year commitment. |

Prices are as shown on each vendor's page on 1 December 2026. Check the current page before you buy.

## Sending rules every email platform has to follow

The platform sends the email, but the rules apply to you as the sender. A good platform makes them easy to meet.

**Gmail's sender rules.** Google's [email sender guidelines](https://support.google.com/a/answer/81126?hl=en) apply to everyone who sends to personal Gmail accounts. All senders must set up SPF or DKIM. Bulk senders, meaning more than 5,000 messages a day to Gmail accounts, must set up both SPF and DKIM, plus DMARC. Their marketing messages must support one-click unsubscribe. Google asks all senders to keep the spam rate in Postmaster Tools below 0.30%, and recommends below 0.10%.

![Gmail Help page titled Email sender guidelines, with the sender requirements updates table and the Requirements for all senders section](/blog/shots/email-platform-gmail-sender-guidelines.webp)
Screenshot of support.google.com, taken 1 December 2026.

**CAN-SPAM in the United States.** The FTC's [compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) says commercial emails must include your valid physical postal address. You must honor an opt-out request within 10 business days. Each email that breaks the law can bring a penalty of up to $53,088.

**Consent laws elsewhere.** The EU, the UK and Canada require permission before most marketing emails. Our page on [CASL](/glossary/casl) covers Canada's rules.

## How to choose an email platform

1. **Name the job.** Newsletters, app emails, sales follow-ups, or your own daily email. Pick the kind first.
2. **Count your volume.** Note how many contacts you have and how many emails you send each month. This decides which pricing model costs less for you.
3. **List the tools it must connect to.** Your online store, CRM, website forms and sign-up pages.
4. **Check the sending setup.** Make sure you can send from your own domain, with SPF, DKIM and DMARC.
5. **Try it on a small list.** Most platforms have a free plan or trial. Send a few real emails before you move everything.
6. **Plan the move.** Export your contacts from the old platform, including unsubscribes, so nobody who left gets your emails again.

## Email platforms and email verification

Every email platform has to deal with bad addresses. When an address does not exist, the email bounces. Many ESPs watch each account's bounce rate, because bounces hurt the reputation of their sending servers.

The risk is highest when you import a list. Old lists, event sign-ups and exported CRM data often contain addresses that no longer work. Verify the list before you upload it. A [bulk email verifier](/bulk-email-verifier) checks a whole file and marks the addresses that would bounce.

Giggal.ai checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. You get 1,000 free credits on sign-up, with no card.

## Questions people ask

### Is Gmail an email platform?

Gmail is a mailbox provider, which is one meaning of email platform. It is built for one person's email, not for sending newsletters to a list. For bulk email, businesses use an email marketing platform and send from their own domain.

### What is the difference between an email platform and an email client?

An email client is an app you read your own email in, such as Outlook for Windows or Apple Mail. An email platform usually means a service that sends email for you, often to many people. A mailbox provider sits in between: it stores your inbox, and you can read it in a client.

### Can a business use more than one email platform?

Yes, and many do. A common setup is a mailbox provider for staff, a marketing platform for newsletters and a transactional service for receipts. Keeping marketing and transactional email apart means a problem with a campaign does not delay password resets.

### Is a CRM an email platform?

A CRM is a database of customers and deals. Many CRMs can send email or connect to your mailbox, so they overlap with email platforms. Their main job is tracking contacts and sales, not sending email.

### What is the best email platform?

It depends on the job. Compare tools of the same kind, using the features and pricing models above. A tool that suits newsletters may be the wrong choice for app receipts or sales follow-ups.
