---
title: Email sender
seoTitle: "Email Sender: Meaning, Sender Name and Address"
description: What an email sender is, the difference between the From address, Return-Path, Sender and Reply-To, and how to change your sender name in Gmail and Outlook.
slug: email-sender
date: 2026-11-29
updated: 2026-11-29
keyword: email sender
short: The email sender is the person or company that sends an email. In the email itself, the sender is the name and address in the From field at the top of the message.
related: return-path, spf, dkim, dmarc, email-spoofing, domain-reputation
cta: Check your list before you send, so fewer emails bounce
---

## What is an email sender?

The email sender is the person, company or system that sends an email. In the email itself, the sender is the name and address shown in the From field.

A few words first. An email address has two parts. The part before the @ is the mailbox name. The part after the @ is the domain, such as gmail.com or yourcompany.com. A mail server is a computer that sends and receives email for a domain.

So when people say "sender email" or "sender email address", they usually mean the From address. That is the address your inbox shows next to the name.

The term has a second meaning too. "Email sender" is also a name for software that sends email in bulk, such as newsletters. That meaning is covered near the end of this page.

## A simple example of an email sender

Here is how a sender looks in an inbox and behind the scenes.

1. **Anna sends a booking reminder.** Anna works at a bike shop called Bright Bikes. She sends a reminder to a customer, Sam.
2. **Sam's inbox shows the sender name.** In the list of emails, Sam sees "Anna from Bright Bikes". This is the display name.
3. **Sam opens the email.** Next to the name, the inbox shows the address anna@brightbikes.example. This is the sender email address.
4. **The mail servers see more.** Hidden in the email are other addresses. One says where bounce notices go. Another says where replies should go.
5. **Sam's mail server checks the sender.** It asks the bike shop's domain whether Anna's server may send email for brightbikes.example. The answer is yes, so the email reaches the inbox.

Sam only sees step 2 and step 3. Steps 4 and 5 happen in the email's header, which most people never open.

## Sender name and sender email address

Every From field can have two parts: a display name and an address. The email standard, [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322#section-3.6.2), allows both. Here is the format:

```
From: Anna from Bright Bikes <anna@brightbikes.example>
```

The text before the angle brackets is the display name. The text inside them is the address.

| Part | Example | Who sets it | Can it be anything? |
|---|---|---|---|
| Display name | Anna from Bright Bikes | The sender, in their email settings | Yes. Any text is allowed. |
| Sender address | anna@brightbikes.example | The account the email is sent from | No. Receiving servers check the domain. |

The display name is free text. Anyone can type "Your Bank" as their name. This is why fake emails often use a trusted name with an unrelated address. Many inbox lists show only the name, so open the email and check the address before you click a link.

## The four sender addresses in one email

One email can carry up to four different "sender" addresses. Each one has a different job. They sit in the email header. The header is the block of technical lines above the message text. Your inbox reads it but shows only a few parts.

Here is an example header, with the sender lines only. The values are examples.

```
Return-Path: <bounces+7731@mail.brightbikes.example>
From: Anna from Bright Bikes <anna@brightbikes.example>
Sender: Front Desk <frontdesk@brightbikes.example>
Reply-To: bookings@brightbikes.example
To: sam@example.com
Subject: Your bike service is booked for Tuesday
```

![Table of the four sender fields in an email: From, Return-Path, Sender and Reply-To, what each holds, whether the reader sees it and what checks it](/blog/fig-email-sender-fields.webp)

### From: the author of the email

The From field names the author. RFC 5322 calls it the mailbox of the person or system "responsible for the writing of the message". It is the address your inbox shows. When you press Reply, your reply goes here, unless the email has a Reply-To line.

DMARC protects this address. DMARC is a rule a domain owner publishes to say what receivers should do with fake email using its domain.

### Return-Path: the envelope sender

The [Return-Path](/glossary/return-path) is where bounce notices go. A bounce notice is the automatic message a server sends when it cannot deliver an email.

This address has several names: envelope sender, MAIL FROM, bounce address. The sending server gives it during the delivery conversation between two servers. That conversation uses SMTP, the standard protocol for moving email between servers. [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321#section-3.3) says this address "can be used to report errors". The receiving server then writes it into the email as the Return-Path line.

Email marketing services often use their own Return-Path address. That way bounces go to them, and they can remove dead addresses from your list. This is why the Return-Path in the example above differs from the From address.

### Sender: who sent it for the author

The Sender field is optional. It names the person or system that sent the email for the author. RFC 5322 gives the example of a secretary who sends a message for someone else. The secretary goes in Sender. The author goes in From.

The standard also says when to use it. If the From field lists more than one author, a Sender field must appear. If the author sent the email themselves, the Sender field should not be used.

Outlook uses this field when one person sends for another. [Microsoft says](https://support.microsoft.com/en-us/outlook/send-email-on-behalf-of-someone-else) recipients "will see that it is sent by you on behalf of the other person". So a message could show frontdesk@brightbikes.example on behalf of anna@brightbikes.example.

### Reply-To: where replies should go

The Reply-To field tells your email program where to send your reply. RFC 5322 says it holds the address the author "suggests that replies be sent" to.

Shops and newsletters use it so replies reach a support team. The From address can stay a fixed address, such as news@. No standard check protects Reply-To. A fake email can set a Reply-To that sends your answer to a scammer. So look at the To line before you send a reply to an unexpected message.

## How to see the sender's real email address

The display name is not proof of who sent an email. To see the full sender details, open the header. These steps come from each provider's help pages.

**Gmail on a computer** ([Google's steps](https://support.google.com/mail/answer/29436?hl=en)):

1. Open the email.
2. Next to **Reply**, click **More**.
3. Click **Show original**. The full header opens in a new window.

**Outlook.com, Outlook on the web and new Outlook** ([Microsoft's steps](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook)):

1. Open the email.
2. At the top of the message, select **More actions**.
3. Select **View**, then **View message details**.

**Classic Outlook for Windows:** double-click the email to open it in its own window. Then select **File**, then **Properties**. The header is in the **Internet headers** box.

**Yahoo Mail** ([Yahoo's steps](https://help.yahoo.com/kb/SLN36735.html)): open the email, click the **More options** icon, then select **View Raw Message**.

**Apple Mail on a Mac** ([Apple's steps](https://support.apple.com/guide/mail/mlhlp1089/mac)): open the email, then choose **View**, then **Message**, then **All Headers**.

The header is long and hard to read. You can paste it into an [email header analyzer](/email-header-analyzer). It lists the From, Return-Path and Reply-To addresses, and shows whether the authentication checks passed.

### What the "via" label in Gmail means

Sometimes Gmail shows "via" and another domain next to the sender's name. [Google says](https://support.google.com/mail/answer/1311182?hl=en) this happens when "the domain it was sent from doesn't match the domain in the From: address". It is common when a company sends through an email marketing service. Google adds that an email sent via a program you do not recognize "might be spam".

## How to change your sender name in Gmail and Outlook

Your sender name is the display name people see. You can change it in your email settings. The steps below come from each provider's current help page.

![Gmail Help page titled Change the name on your Gmail account, with a note that this name is not your Google Account name and the start of the How to change your name section](/blog/shots/email-sender-gmail-name-help.webp)
Screenshot of support.google.com, taken 29 November 2026.

### Change your sender name in Gmail

[Google's help page](https://support.google.com/mail/answer/8158?hl=en) gives these steps for a computer:

1. Open Gmail.
2. In the top right, click **Settings**, then **See all settings**.
3. Click the **Accounts and Import** or **Accounts** tab.
4. Under **Send mail as**, click **Edit info**.
5. Enter the name you want recipients to see.
6. At the bottom, click **Save changes**.

Google says "You can't change your name from the Gmail app." Use a web browser on a computer. This name is separate from your Google Account name. Changing one does not change the other.

### Change your sender name in Outlook.com

On Outlook.com, your sender name is the name on your Microsoft account. [Microsoft says](https://support.microsoft.com/en-us/accounts-billing/manage/how-to-change-your-microsoft-account-name-or-address) this is "the name people see when you send emails".

1. Sign in to your Microsoft account.
2. Select **Edit name**.
3. Make your changes.
4. Select **Save**.

Microsoft says the new name can take up to 24 hours to show everywhere.

### Change your sender name in classic Outlook for Windows

[Microsoft's steps](https://support.microsoft.com/en-us/outlook/change-the-display-name-that-email-recipients-see-in-classic-outlook) for the desktop app:

1. Select **File**, then **Account Settings**, then **Account Settings**.
2. Select the email account, then **Change**.
3. Update the **Your name** field.
4. Select **Next**, then **Close**.

Two limits apply. If your account type is Microsoft Exchange, only your administrator can change the name. Microsoft also says this option is "not yet available for new Outlook for Windows".

## How to send from a different sender address

You can send from an address other than your main one. The other address must belong to you. Each provider asks you to prove that first.

### Gmail: Send mail as

[Google's help page](https://support.google.com/mail/answer/22370?hl=en) lists these steps:

1. Open Gmail on a computer.
2. Click **Settings**, then **See all settings**.
3. Open the **Accounts and Import** or **Accounts** tab.
4. In the **Send mail as** section, click **Add another email address**.
5. Enter your name and the address you want to send from.
6. Click **Next Step**, then **Send verification**.
7. Open the confirmation email in that other account and click the link.

When you write an email, click the **From** line and pick the address. Google says you can send "from up to 99 different email addresses".

There is a change coming. Google says that "Starting January 2027, Gmail will no longer support the 'Send as' feature for third-party email addresses". A third-party address is one from another provider, such as Yahoo or Outlook.com. Gmail addresses and Google Workspace aliases are not affected.

### Outlook.com: Show From

[Microsoft's steps](https://support.microsoft.com/en-us/outlook/send-email-from-a-different-address-in-outlook-com):

1. In the compose window, select **Options**, then **Show From**.
2. Select the arrow next to **From** and choose the address.
3. If the address is not listed, select **Other email address** and type it.

Microsoft says you can send from any account connected to Outlook.com, or from any alias on your Microsoft account. An alias is a second address that delivers to the same inbox. Our page on the [email alias](/glossary/email-alias) explains how to create one.

## Why receiving servers check the email sender

Anyone can type any address in the From field. The email standard does not stop it. Faking a sender this way is called spoofing. So receiving servers run three checks before they trust the sender.

1. **SPF** checks the Return-Path domain. The domain owner publishes a list of servers allowed to send its email. The receiving server checks that the sending server is on the list. See [SPF](/glossary/spf) for how the record looks.
2. **DKIM** checks a digital signature. The sending server signs the email with a key that belongs to a domain. The receiver checks the signature against a public key in that domain's DNS. DNS is the internet's public directory for domain settings.
3. **DMARC** ties the checks to the From address. SPF and DKIM can pass for any domain. DMARC asks that at least one of them pass for a domain that matches the From domain. This match is called alignment. Read more on [DMARC](/glossary/dmarc).

You can see the results in the header. Look for a line like this example:

```
Authentication-Results: mx.google.com;
       spf=pass smtp.mailfrom=mail.brightbikes.example;
       dkim=pass header.d=brightbikes.example;
       dmarc=pass header.from=brightbikes.example
```

Here SPF passed for mail.brightbikes.example, the Return-Path domain. DKIM passed for brightbikes.example. That is the same domain as the From address, so the domains align and DMARC passed.

Large mailbox providers now require these checks. Each one publishes its own rules.

| Provider | Rule for all senders | Rule for high-volume senders |
|---|---|---|
| Gmail | SPF or DKIM. Spam rate below 0.3%. | More than 5,000 messages a day to Gmail: SPF, DKIM and DMARC. |
| Yahoo Mail | SPF or DKIM. Spam rate below 0.3%. | Bulk senders: SPF, DKIM and a DMARC policy of at least p=none that passes. |
| Outlook.com | Not covered on Microsoft's page | 5,000 or more messages a day from one From domain: SPF, DKIM and DMARC must pass. |

Sources: [Google's sender guidelines](https://support.google.com/a/answer/81126?hl=en), [Yahoo's sender best practices](https://senders.yahooinc.com/best-practices/), [Microsoft Support](https://support.microsoft.com/en-us/outlook/fix-ndr-error-550-5-7-515-in-outlook-com).

Google and Yahoo both say the domain in the From address must align with the SPF domain or the DKIM domain. Google applies this to direct email from bulk senders.

## Sender reputation

Sender reputation is the score a mailbox provider gives to a sender. Gmail, Outlook.com and Yahoo each judge senders in their own way.

The score is tied to two main things. The first is your sending domain. The second is the IP address of the server that sends your email. An IP address is the number that identifies a computer on the internet.

A few things lower a sender's reputation:

- **Spam complaints.** Readers press "Report spam". Google asks senders to stay below 0.10% in Postmaster Tools, and never reach 0.30%.
- **Bounces.** Emails sent to addresses that do not exist come back as hard bounces.
- **Failed authentication.** Email that fails SPF, DKIM or DMARC looks like spoofing.

A low reputation sends more of your email to spam. A good one makes the inbox more likely.

## Email sender as bulk sending software

"Email sender" is also a common name for software that sends many emails at once. Newsletter tools, email marketing platforms and transactional email services are all called email senders. A transactional email is a one-to-one message such as a receipt or a password reset. The industry name for these companies is email service provider, or ESP.

These tools do not replace your sender address. Your From address still uses your own domain. To pass DMARC, you add records to your domain's DNS. These records let the service send for your domain. Each service gives the exact records in its setup guide.

A sending tool sends to the list you give it. It does not remove bad addresses before the first send.

## Email senders and email verification

Your sender reputation depends on who you send to. Every email to an address that does not exist bounces. A high bounce rate suggests to mailbox providers that the list was not checked.

An email verifier checks addresses before you send. Giggal.ai checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. The free [email checker](/email-checker) checks one address at a time with no sign-up.

## Questions people ask

### Is the email sender the same as the Return-Path?

Not always. For a personal email sent from Gmail, both are usually your own address. For a newsletter, the Return-Path often belongs to the sending service, so the two differ.

### Can someone fake the sender of an email?

Yes. This is the spoofing described above. A domain with a DMARC policy of p=reject or p=quarantine tells receivers to block or filter fake email that uses it.

### Can I hide my sender email address?

No. Every email needs a From address, and the receiver can always see it. What you can do is send from a different address you own, such as an alias. Some services, such as Apple's Hide My Email for iCloud+ subscribers, give you a random address that forwards to your real inbox.
