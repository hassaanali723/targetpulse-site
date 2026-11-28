---
title: Inbound email
seoTitle: "Inbound Email: Meaning, Examples and How It Works"
description: What inbound email means. How servers receive incoming email, how apps parse inbound emails with webhooks, and how inbound email marketing differs.
slug: inbound-email
date: 2026-11-29
updated: 2026-11-29
keyword: inbound email
short: Inbound email is email that comes in to you, as opposed to email you send out. In IT, it means the incoming email a mail server or an app receives. In marketing and sales, it means emails from people who contacted you first or asked to hear from you.
related: mx-record, smtp, spam-filter, spf, dmarc, email-spoofing
cta: Check new sign-up addresses before you add them to your list
---

## What is inbound email?

Inbound email is any email that arrives at your address, your server or your app. Outbound email is the opposite: email that you send to someone else.

People use the term in two different ways:

- **The technical meaning.** Inbound email is the incoming email that a mail server receives. Developers also use it for email that an app receives and reads automatically. A support desk that turns emails into tickets is one example.
- **The marketing and sales meaning.** Inbound emails are messages from people who contacted you first, or who signed up to hear from you. Outbound emails are messages you send to people who did not ask, such as cold sales emails. Inbound email marketing means sending email only to people who opted in.

In both meanings, the email or the contact comes from someone else. The first half of this page covers the technical meaning. The second half covers the marketing meaning.

## A simple example

Here is the same company dealing with both kinds of inbound email.

1. **A customer writes in.** Lena emails help@shop.example to ask about a late parcel. For the shop's mail server, this is an inbound email.
2. **The server receives it.** The email arrives at the server named in the shop's DNS settings. Filters check that it is not spam.
3. **An app reads it.** The shop's help desk software receives the email as data. It opens a ticket with Lena's address, the subject and the text.
4. **A lead signs up.** The same day, Raj fills in the shop's newsletter form. He asked to hear from the shop, so the welcome email he gets is inbound email marketing.
5. **The shop sends cold email.** The shop also buys a list of store owners and emails them an offer. Nobody on that list asked for it. That is outbound email.

The names and addresses above are examples only.

## Inbound vs outbound email

| | Inbound email | Outbound email |
|---|---|---|
| Technical meaning | Email your server or app receives | Email your server or app sends |
| Who starts the contact (sales meaning) | The other person writes first, or signs up | You write first |
| Consent | The person asked for it or started the conversation | The person did not ask for it |
| Typical examples | Support requests, replies, sign-up confirmations, newsletters people joined | Cold sales emails, outreach to bought or scraped lists |
| Main risk | Spam, phishing (fake emails that try to steal data) and fake senders | Bounces, spam complaints and damage to your sender reputation |
| Main tools | MX records, spam filters, inbound parse webhooks | Sending servers, SPF, DKIM, list cleaning |

## How inbound email works on a server

Every inbound email follows the same path. A few terms first:

- A **domain** is the part of an address after the @, such as shop.example.
- **DNS** is the internet's address book. It stores public settings for each domain.
- An **MX record** is the DNS setting that names the server that receives email for a domain. MX stands for mail exchange.
- **SMTP** is the language mail servers use to pass email to each other. It is defined in [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321).

![Timeline of how an inbound email reaches a mailbox or an app: DNS lookup, SMTP delivery, checks, then inbox or app](/blog/fig-inbound-email-path.webp)

### Step 1: The sender's server looks up the MX record

When Lena clicks Send, her provider's server reads the [MX record](/glossary/mx-record) of shop.example. Here is an example of what it finds:

```
shop.example.   3600   IN   MX   10   mx1.mailhost.example.
shop.example.   3600   IN   MX   20   mx2.mailhost.example.
```

The number before the server name is the priority. A lower number is tried first. The second server is a backup. You can see the real MX records of any domain with an [MX lookup](/mx-lookup).

### Step 2: The receiving server accepts the email over SMTP

The sending server connects to mx1.mailhost.example. It says who the email is from and who it is for. The receiving server answers with a code. A code that starts with 2 means accepted. A code that starts with 5 means refused, for example because the mailbox does not exist.

### Step 3: The receiving server checks the email

Before the email reaches an inbox, the receiving server runs checks:

- **SPF** checks if the sending server is allowed to send for the sender's domain.
- **DKIM** checks a digital signature that proves the email was not changed on the way.
- **DMARC** tells the receiver what to do when SPF or DKIM fail for the domain in the From line.
- **[Spam filters](/glossary/spam-filter)** score the content, links and sender history.

The server writes the results into the email's headers. Headers are lines of technical data at the top of every email. Here is an example of the result line, in the format set by [RFC 8601](https://www.rfc-editor.org/rfc/rfc8601):

```
Authentication-Results: mx1.mailhost.example;
  spf=pass smtp.mailfrom=mail.lena-provider.example;
  dkim=pass header.d=lena-provider.example;
  dmarc=pass header.from=lena-provider.example
```

To read these lines in a real email, paste its headers into an [email header analyzer](/email-header-analyzer).

### Step 4: The email goes to an inbox or to an app

If the email passes, the server stores it in the mailbox. The person sees it in Gmail, Outlook or another email app. If an app needs the email instead, an inbound parse service sends it on as data. That is the next section.

## Inbound email parsing: receiving email in an app

Many apps need to read the content of an email, not only store it. A help desk turns emails into tickets. A project tool lets people reply to a notification by email. A booking system reads forwarded confirmations.

**Inbound email parsing** means turning a raw email into fields an app can use: sender, subject, text, HTML and attachments. A **webhook** is a web address in your app that a service calls when something happens. Put together, an inbound parse webhook receives each email and posts its fields to your app.

Three common services do this. The details below come from each provider's developer documentation.

### SendGrid Inbound Parse

Twilio SendGrid's guide says to point the MX record of a dedicated subdomain, such as parse.example.com, to `mx.sendgrid.net` with priority `10`. Then go to **Settings** > **Inbound Parse** and click **Add Host & URL**. You enter the receiving domain and the URL of your app.

![Twilio SendGrid documentation page titled Configure the inbound parse webhook](/blog/shots/inbound-email-sendgrid-parse-docs.webp)
Screenshot of twilio.com, taken 29 November 2026.

SendGrid posts each email to your URL as form data. The default fields include `from`, `to`, `subject`, `text`, `html`, `spam_score`, `SPF` and `dkim`. The [setup guide](https://www.twilio.com/docs/sendgrid/for-developers/parsing-email/setting-up-the-inbound-parse-webhook) lists these fields. SendGrid's [overview page](https://www.twilio.com/docs/sendgrid/for-developers/parsing-email/inbound-email) sets a size limit of 30 MB per email, attachments included. Your app must answer with a code that starts with 2. If it answers with a code that starts with 5, SendGrid tries again later. Emails that still fail after 3 days are dropped without a notice.

### Mailgun Routes

Mailgun uses **Routes**. A route is a rule with a filter and an action. The [routes documentation](https://documentation.mailgun.com/docs/mailgun/user-manual/receive-forward-store/routes) lists three filters: `match_recipient()`, `match_header()` and `catchall()`. It lists three actions: `forward()`, `store()` and `stop()`.

When `forward()` points to a URL, Mailgun posts the parsed email. Its [page on receiving email over HTTP](https://documentation.mailgun.com/docs/mailgun/user-manual/receive-forward-store/receive-http) lists the fields. They include `body-plain` for the text and `stripped-text` for the reply without the quoted earlier messages. If your app fails, Mailgun retries after 10 minutes, 15 minutes, 30 minutes, 1 hour, 2 hours and 4 hours. It stops after 8 hours in total. A `200` or `406` answer stops the retries.

### Postmark Inbound

Postmark gives each server its own inbound address that ends in `@inbound.postmarkapp.com`. It posts each email to your webhook as JSON. JSON is a common text format for data. The [inbound webhook page](https://postmarkapp.com/developer/webhooks/inbound-webhook) shows fields such as `From`, `Subject`, `TextBody`, `HtmlBody`, `StrippedTextReply` and `Attachments`. If your app does not answer with `200`, Postmark retries up to 10 times. The gaps grow from 1 minute to 6 hours. A `403` answer stops the retries. If all retries fail, the email shows as an Inbound Error in your Postmark account.

![Table comparing SendGrid Inbound Parse, Mailgun Routes and Postmark Inbound: text field, reply field and retry rules](/blog/fig-inbound-email-webhooks.webp)

### An example of a parsed inbound email

Here is an example of the data an app might receive from Postmark for Lena's email. The values are made up. The field names come from Postmark's documentation.

```
{
  "From": "lena@lena-provider.example",
  "To": "help@shop.example",
  "Subject": "Where is order 10442?",
  "TextBody": "Hi, my parcel has not arrived. Order 10442.",
  "StrippedTextReply": "Hi, my parcel has not arrived. Order 10442.",
  "Attachments": []
}
```

The help desk reads `From` to find the customer. It reads `Subject` and `TextBody` to fill the ticket.

## Keeping inbound email safe

Anyone can send email to an inbound address. So treat every inbound email as untrusted input until it passes checks.

1. **Check authentication results.** Look at SPF, DKIM and DMARC before you trust the From address. A missing or failed result can mean [email spoofing](/glossary/email-spoofing), which is faking the sender's address.
2. **Check that the webhook call is real.** Mailgun includes `signature`, `timestamp` and `token` fields so your app can confirm the post came from Mailgun.
3. **Use a separate subdomain for app mail.** SendGrid's guide recommends a hostname used only for parsing. If you point your main domain's MX record to a parse service, your staff's email goes to the parser instead of their inboxes.
4. **Limit what an email can do.** An email should not be able to change account settings or approve payments on its own.
5. **Scan attachments.** An attachment can carry malware, which is software built to cause harm. This is true even when the sender looks familiar.

## Inbound email marketing

In marketing, inbound email means email that people asked for. Someone fills in a sign-up form, buys something, or downloads a guide and agrees to get emails. From then on, the emails you send them are inbound email marketing.

In sales, an inbound email is a message from a lead who contacted you first. A lead is a person who might buy. For example, a visitor fills in your contact form or replies to a newsletter with a question.

Outbound email works the other way. You write to people who did not contact you. Cold email to a list of companies is the usual example.

Some rules apply to both. In the US, the CAN-SPAM Act covers commercial email. The FTC's [compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) says "The law makes no exception for business-to-business email." It requires a working opt-out and your valid physical postal address in each commercial email. Rules in other countries differ, so check the law where your readers live.

## Questions people ask

### Is inbound email the same as incoming email?

Yes, in the technical sense. Both mean email that arrives at your server or address. "Inbound" is the word most email services and developer tools use.

### What does inbound email mean in marketing?

It means email sent to people who asked for it, such as newsletter subscribers or customers who opted in. It can also mean emails from leads who contacted you first.

### Do I need my own mail server to receive inbound email in an app?

No. Services such as SendGrid Inbound Parse, Mailgun Routes and Postmark Inbound receive the email for you. They post it to your app as data. You only change an MX record, or use the address the service gives you.

### How do I forward inbound email to another address?

In Gmail on a computer, Google's [forwarding help page](https://support.google.com/mail/answer/10957?hl=en) gives these steps:

1. Click Settings, then **See all settings**.
2. Open the **Forwarding and POP/IMAP** tab.
3. Click **Add a forwarding address** and type the address.
4. Click **Next**, **Proceed** and **OK**.
5. Open the other mailbox and click the link in Google's verification email.
6. Back in Gmail settings, choose **Forward a copy of incoming mail to** and pick the address.
7. Click **Save Changes**.

Google's page gives these steps for a computer only.

### Why do some inbound emails never arrive?

The receiving server may refuse them, or the spam filter may hold them. Check the MX record first, then the spam folder. If the sender got a bounce message, the code in it tells you why.

## Inbound email and email verification

Inbound email marketing starts with an address someone typed into a form. People make typos, and some type fake or throwaway addresses. If you add those addresses to your list, your first emails bounce.

An [email checker](/email-checker) tests one address before you send to it. Giggal.ai checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. Run new sign-ups through it before they reach your newsletter list.
