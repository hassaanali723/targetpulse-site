---
title: Mass email
seoTitle: "Mass Email: What It Is and How to Send It Properly"
description: What mass email is, why Bcc from Gmail or Outlook is the wrong tool, how to send mass email step by step, Gmail and Yahoo bulk sender rules, and costs.
slug: mass-email
date: 2026-12-01
updated: 2026-12-01
keyword: mass email
short: A mass email is one email sent to a large list of people at the same time, such as a newsletter or a sale announcement. It is also called bulk email or an email blast, and it is usually sent with an email service provider rather than a normal inbox.
related: esp, double-opt-in, undisclosed-recipients, email-warmup, deliverability, hard-bounce
cta: Clean your list before you send your next mass email
---

## What is mass email?

A mass email is one email sent to a large list of people at the same time. A shop's weekly newsletter, a school's closure notice and a software update announcement are all mass emails.

People use several names for the same thing: mass email, bulk email, email blast and email campaign. They all mean one message going to many people at once. Each person still gets their own copy, often with their own name in it.

Mass email is legal and common. It becomes spam when it goes to people who never agreed to receive it. The sending method is the same. What makes the difference is whether the people on the list asked for it.

## A simple example

Here is a mass email sent the right way.

1. **A yoga studio has a list.** It has 3,000 members who ticked "Email me the class schedule" when they joined.
2. **It cleans the list.** Before sending, the studio checks the addresses. It removes 90 that no longer exist.
3. **It writes one email.** The email announces new Saturday classes. It starts with "Hi" and each member's first name.
4. **It sends with an email service provider.** The provider sends 2,910 separate emails. Each one has a single address in the To line and its own unsubscribe link.
5. **It reads the results.** The provider shows how many emails were delivered, opened and clicked. It also removes anyone who unsubscribes.

These numbers are made up for illustration.

## Why sending mass email from Gmail or Outlook with Bcc is the wrong way

Many people first try to send a mass email from their own inbox. They paste every address into the Bcc field and click Send. It works for a note to a small group. It does not work well for a real mailing list.

Personal inboxes have daily sending limits. Bcc sends one email with no unsubscribe link and no automatic bounce handling. Every spam complaint counts against your own address. Our page on [undisclosed recipients](/glossary/undisclosed-recipients) covers the exact Gmail and Outlook limits and how Bcc works.

### Gmail mail merge for Google Workspace users

Some paid Google Workspace plans include a mail merge feature in Gmail. Google's [mail merge help page](https://support.google.com/mail/answer/12921167?hl=en) lists the plans, such as Business Standard and Workspace Individual. Personal @gmail.com accounts are not on that list. Mail merge sends each person a separate copy with their own name. It adds a unique unsubscribe link to the bottom of each email. Google sets the limit at 1,500 recipients a day, counted within your normal daily sending limit. That suits a small list. It does not give you list tools, segments or detailed reports.

For a list that you email again and again, use a tool built for it.

## How to send mass email the right way, step by step

The usual tool is an [email service provider](/glossary/esp) (ESP). An ESP is a service that stores your list, builds your emails and sends a separate copy to each person. Well-known examples include Mailchimp, Brevo, Klaviyo and Amazon SES.

![The eight steps to send a mass email with an email service provider: collect consent, verify the list, choose an ESP, authenticate the domain, import and segment, write with an unsubscribe link, test, then send and monitor](/blog/fig-mass-email-steps.webp)

### Step 1: Build a list of people who agreed

Only add people who signed up to hear from you. A sign-up form on your website or a checkbox at checkout are the usual ways. [Double opt-in](/glossary/double-opt-in) adds a confirmation email with a link. It proves each address is real and that its owner asked to join. Never buy a list. In Canada and the EU, sending marketing email without consent breaks the law in most cases.

### Step 2: Clean the list

Remove addresses that are mistyped, duplicated or no longer in use. Addresses stop working when people change jobs or close accounts. The section on list cleaning below explains why this matters.

### Step 3: Choose an email service provider

ESPs fall into two groups. Marketing ESPs, such as Mailchimp or Brevo, give you a visual editor, list tools and reports. Sending services, such as Amazon SES, are built for developers who send from their own software. Pick based on your list size, how often you send and whether you need an editor.

### Step 4: Send from your own domain and authenticate it

Send from an address at your own domain, such as news@yourshop.example, not from a free Gmail or Yahoo address. Then set up the three authentication records your ESP asks for:

- **SPF** lists the servers allowed to send email for your domain.
- **DKIM** adds a digital signature to each email that proves it was not changed on the way.
- **DMARC** tells receiving servers what to do when an email fails SPF and DKIM. It also connects them to the From address people see.

All three are text records in your domain's DNS. DNS is the public directory that tells the internet where your domain's services are. Your ESP gives you the exact values to copy.

### Step 5: Import the list and segment it

Upload your cleaned list to the ESP. Segment it if different people need different messages. A segment is a part of your list, such as "customers in Texas" or "people who bought in the last 90 days".

### Step 6: Write the email, with an unsubscribe link and your address

Write one clear message with one main action. Add a visible unsubscribe link and your postal address in the footer. US law (CAN-SPAM) requires both in commercial email. Most ESPs add them for you.

### Step 7: Send a test

Send the email to yourself first. Open it in Gmail and Outlook, on a computer and on a phone. Check that the links work, the images load and the first name fills in correctly.

### Step 8: Send, then watch the results

Send or schedule the email. Then check the report. Look at three numbers first: bounces, unsubscribes and spam complaints. A high number in any of them means a problem with the list or the content.

If your domain is new or has not sent much email before, start with your most active subscribers and send to more people each week. This is called [email warmup](/glossary/email-warmup). It lets mailbox providers learn that your domain sends wanted mail.

## Gmail, Yahoo and Outlook bulk sender requirements

Gmail and Yahoo set rules in 2024 for anyone who sends a lot of email to their users. Outlook.com followed in 2025. If you send mass email, these rules apply to you.

![Gmail Help page titled Email sender guidelines, which lists the requirements for sending email to personal Gmail accounts](/blog/shots/mass-email-google-sender-guidelines.webp)
Screenshot of support.google.com, taken 1 December 2026.

### Gmail

Google's [email sender guidelines](https://support.google.com/a/answer/81126?hl=en) apply to email sent to personal Gmail accounts. A personal account is one that ends in @gmail.com or @googlemail.com. The stricter rules apply to senders of more than 5,000 messages a day to Gmail accounts. Google's [sender guidelines FAQ](https://support.google.com/a/answer/14229414?hl=en) adds two points. Messages from the same primary domain are counted together. And a sender who reaches the threshold even once is treated as a bulk sender permanently.

Bulk senders to Gmail must:

- Set up SPF and DKIM for the sending domain.
- Set up DMARC. A policy of "none" is enough.
- Align the From domain with the SPF domain or the DKIM domain.
- Support one-click unsubscribe in marketing and subscribed messages, using the List-Unsubscribe and List-Unsubscribe-Post headers.
- Show a clearly visible unsubscribe link in the message body.
- Keep the spam rate in Postmaster Tools below 0.3%. Google recommends staying below 0.10%.
- Use a TLS connection, have valid forward and reverse DNS records, and format messages to the RFC 5322 standard.

### Yahoo

Yahoo publishes its rules on its [sender best practices page](https://senders.yahooinc.com/best-practices/). Bulk senders to Yahoo must:

- Use both SPF and DKIM.
- Publish a DMARC policy of at least "none" that passes, with the From domain aligned to SPF or DKIM.
- Support one-click unsubscribe with a List-Unsubscribe header, and show a visible unsubscribe link in the body.
- Honor unsubscribes within 2 days.
- Keep the spam rate below 0.3%.
- Have valid forward and reverse DNS for sending IPs, and follow RFC 5321 and RFC 5322.

### Outlook.com

Microsoft announced similar rules in a [Microsoft Tech Community post](https://techcommunity.microsoft.com/blog/microsoft-defender-for-office-365-blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730). They cover domains that send more than 5,000 emails a day to Outlook.com, Hotmail and Live addresses. SPF and DKIM must pass. DMARC must be published at "none" or stricter and align with SPF or DKIM. In an update dated 29 April 2025, Microsoft said it would reject messages that fail these checks, starting 5 May 2025. The rejected sender gets the error `550 5.7.515 Access denied`, which says the sending domain does not meet the required authentication level.

![Table of bulk sender requirements at Gmail, Yahoo and Outlook.com: threshold, SPF and DKIM, DMARC, one-click unsubscribe, unsubscribe deadline and spam rate](/blog/fig-mass-email-bulk-sender-rules.webp)

## Clean your list before you send

A mass email goes to the whole list in one send. So every bad address on the list causes a problem in that one send.

- **Addresses that no longer exist bounce.** A bounce is an email returned as undeliverable. A [hard bounce](/glossary/hard-bounce) means the address does not exist. Mailbox providers count bounces when they judge a sender.
- **Typos fail.** An address like anna@gmial.com was never valid.
- **Old lists can hold spam traps.** These are addresses that mailbox providers or blocklists use to catch senders with poor lists.

Email verification checks each address before you send, without emailing it. It checks the format, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. A [bulk email verifier](/bulk-email-verifier) runs these checks on a whole file and marks each address deliverable or undeliverable. You then send only to the deliverable ones.

Verify a list when you import it into a new ESP, before any send to addresses you have not emailed in a few months, and at regular points for lists you send to often.

## How much mass email costs

Costs depend on the tool, your list size and how often you send. Most ESPs use one of these pricing models.

| Pricing model | How you pay | Who it suits |
|---|---|---|
| **By contacts** | A monthly fee based on how many people are on your list | Businesses that email the same list often |
| **By emails sent** | A fee for a monthly volume of emails, whatever the list size | Large lists that are emailed rarely |
| **Pay per email** | A small fee for each 1,000 emails, with no monthly plan | Developers sending from their own software |
| **Free plan** | No fee, with low limits on contacts and sends | Very small lists and testing |

Two examples from vendors' own pricing pages, as of 1 December 2026:

- **Mailchimp** lists a free plan with a limit of 250 contacts and a maximum of 500 sends a month, or 250 a day, on its [pricing page](https://mailchimp.com/pricing/marketing/). Paid plans are priced by contact tier.
- **Amazon SES** lists outbound email at $0.10 per 1,000 emails under its à la carte pricing, on its [pricing page](https://aws.amazon.com/ses/pricing/). New accounts start on its Essentials plan at $0.16 per 1,000 emails and can switch to à la carte. SES is a sending service. It does not include a visual editor or list management like a marketing ESP.

Other costs to plan for:

- **Your domain.** You need one to send from your own address.
- **A dedicated IP address.** Some ESPs charge extra for an IP address that only you send from.
- **List verification.** Giggal.ai charges $9.90 per 10,000 emails, pay as you go, and credits never expire. Verifying a 20,000-address list once costs $19.80 at that price.
- **Your time.** Writing, design and checking the results take hours each month.

Prices change often. Check each vendor's pricing page on the day you decide.

## Questions people ask

### Is mass email the same as spam?

No. Mass email describes how a message is sent: to many people at once. Spam describes who gets it: people who never agreed to. A newsletter to subscribers is mass email but not spam. The same newsletter sent to a bought list is spam.

### Can I send mass email from Gmail?

Only to small groups. Personal Gmail accounts have daily sending limits, and Bcc emails have no unsubscribe link or bounce handling. Some paid Google Workspace plans add mail merge, with up to 1,500 recipients a day. For a real list, use an email service provider.

### Do I need a business domain to send mass email?

It is strongly advised. Gmail and Yahoo require SPF, DKIM and DMARC from bulk senders, and you can only set these up on a domain you control. You cannot add them to a free @gmail.com or @yahoo.com address.

### How many emails can I send at once?

An ESP can send to your whole list in one campaign. The limit is set by your plan and by your sending reputation. If your domain is new, send to small groups first and grow over a few weeks.

### Is mass email legal?

Yes, if you follow the rules where your readers live. In the US, CAN-SPAM requires an opt-out link, a postal address and honest subject lines. In Canada, the EU and the UK, you generally need consent first.
