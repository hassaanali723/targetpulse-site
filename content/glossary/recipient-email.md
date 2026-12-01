---
title: Email recipient
seoTitle: "Email Recipient: Meaning, To, Cc, Bcc and Limits"
description: What an email recipient and a recipient email address are, how To, Cc, Bcc and RCPT TO work, recipient limits in Gmail and Outlook, and rejected address errors.
slug: recipient-email
date: 2026-12-01
updated: 2026-12-01
keyword: email recipient
short: An email recipient is a person or mailbox that an email is sent to. The recipient email address is the address you type in the To, Cc or Bcc field, and the mail server uses it to deliver the email.
related: undisclosed-recipients, email-sender, smtp, hard-bounce, ndr, valid-email
cta: Check a recipient address before you send to it
---

## What is an email recipient?

An email recipient is a person or mailbox that an email is sent to. The recipient email address is the address you type in the To, Cc or Bcc field, such as ana@example.org.

The recipient is the opposite of the sender. The [sender](/glossary/email-sender) writes and sends the email. The recipient receives it. One email can have one recipient or hundreds.

A recipient does not have to be one person. It can be a shared inbox such as support@example.org, or a group address that passes the email on to many people.

## A simple example

Here is one email with three recipients.

1. **Tom writes to a supplier.** He puts the supplier's address, orders@supplier.example, in the To field.
2. **He copies his manager.** He puts his manager's address, lisa@shop.example, in the Cc field.
3. **He copies the accounts team quietly.** He puts accounts@shop.example in the Bcc field.
4. **Tom clicks Send.** His mail server now has three recipient addresses to deliver to.
5. **Each address gets a copy.** The supplier and Lisa can see each other's addresses. Neither can see the accounts address.
6. **One address fails.** If Tom had typed orders@suplier.example, with one "p", that copy would not arrive. Tom would get a bounce message for that recipient only.

![Four steps: the sender fills To, Cc and Bcc, the server reads all three addresses, sends one RCPT TO command per address, and the receiving server accepts or rejects each one](/blog/fig-recipient-email-delivery-steps.webp)

## To, Cc and Bcc: the three kinds of recipient

Every email has three fields for recipient addresses. The rules for them are in [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322), section 3.6.3. An RFC is a technical document that sets the rules all email programs follow.

- **To** is for the primary recipient. RFC 5322 says the To field holds "the primary recipient(s)" of the message. This is the person you expect to read and act on the email.
- **Cc** means carbon copy. It is for people who should receive the email, even though the message may not be aimed at them.
- **Bcc** means blind carbon copy. These recipients get a copy, but their addresses are hidden from everyone else.

| Field | Also called | Who can see the address | Typical use |
|---|---|---|---|
| To | Primary recipient | Everyone who gets the email | The person who needs to read or act |
| Cc | Secondary recipient | Everyone who gets the email | People who should stay informed |
| Bcc | Hidden recipient | Only the sender | People whose address should stay private |

When every address goes in Bcc and the To field is empty, the To line can show a label instead of a name. That label is explained on our page about [undisclosed recipients](/glossary/undisclosed-recipients).

## Recipient name vs recipient email address

A recipient line can hold two parts: a name and an address. For example, `Ana Silva <ana@example.org>`. RFC 5322, section 3.4, calls the name part the display name. It is optional.

- **The display name** is the text your email app shows, such as Ana Silva. The sender can type any name here, or leave it out.
- **The recipient email address** is the part inside the angle brackets. It is the only part used for delivery.

So an email with a wrong name but a correct address still arrives. An email with a correct name but a wrong address does not.

## Envelope recipient vs header recipients

An email carries two separate lists of recipients. The difference explains how Bcc works, and why an email can reach an address that is not in its To line.

1. **The header recipients.** These are the To, Cc and Bcc lines that the sender's email app writes into the email. The reader sees the To and Cc lines when they open it.
2. **The envelope recipient.** This is the address the sending server gives to the receiving server, before the email itself is sent. It decides where the email is actually delivered.

The envelope is part of SMTP, the protocol that moves email between servers. A protocol is a fixed set of rules that two computers follow to talk to each other. [SMTP](/glossary/smtp) is defined in [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321). Section 2.3.1 says the envelope contains "one or more recipient addresses". Each one is sent with a command called `RCPT TO`, short for recipient to.

### A raw example

Here is what a sending server and a receiving server say to each other when Tom's email is delivered to the supplier. Lines from the sending server are marked C (client). Lines from the receiving server are marked S (server). All names and domains are examples.

```
S: 220 mx.supplier.example ESMTP ready
C: EHLO mail.shop.example
S: 250 mx.supplier.example
C: MAIL FROM:<tom@shop.example>
S: 250 OK
C: RCPT TO:<orders@supplier.example>
S: 250 OK
C: DATA
S: 354 Start mail input
C: From: Tom Price <tom@shop.example>
C: To: orders@supplier.example
C: Cc: Lisa Grant <lisa@shop.example>
C: Subject: Order for December
C:
C: Hello, please find our order below.
C: .
S: 250 OK, queued
```

Notice two things. The `RCPT TO` line names only the supplier, because this server only handles supplier.example. Lisa's copy is delivered to the shop.example server in a separate conversation. And the To and Cc lines inside the email are just text. The receiving server does not use them to decide where the email goes.

### Why the two lists can differ

The envelope and the header do not have to match. This is normal, and it is how Bcc works.

- **Bcc.** The Bcc address gets its own `RCPT TO` command. It is not left in the header copies that other people see. RFC 5321, section 7.2, says servers should not copy the full list of `RCPT TO` addresses into the header, so blind copies stay blind.
- **Mailing lists.** You send one email to a list address. The list server sends a copy to each member, with a new envelope recipient each time. The To line still shows the list address.
- **Forwarding.** A forwarding rule changes the envelope recipient to a new address. The To line still shows the original address.

![Table comparing the envelope recipient, written as RCPT TO, with the header recipients written in the To, Cc and Bcc lines](/blog/fig-recipient-email-envelope-vs-header.webp)

## How many recipients can one email have?

Providers limit how many recipients you can add to one email, and how many you can reach in a day. Google Workspace and Exchange Online say their per-email limit counts To, Cc and Bcc together. These are the limits each provider publishes.

| Account | Recipients per email | Per day | Source |
|---|---|---|---|
| Personal Gmail | 500 | 500 emails | [Gmail Help](https://support.google.com/mail/answer/22839?hl=en) |
| Google Workspace | 2,000, of which up to 500 outside your company | 2,000 messages | [Google Workspace Admin Help](https://knowledge.workspace.google.com/admin/gmail/gmail-sending-limits-in-google-workspace?hl=en) |
| Outlook.com with Microsoft 365 | 500 | 5,000 recipients, of which 1,000 people you have not emailed before | [Microsoft Support](https://support.microsoft.com/en-us/office/sending-limits-in-outlook-com-279ee200-594c-40f0-9ec8-bb6af7735c2e) |
| Microsoft 365 business (Exchange Online) | Set by the admin, from 1 to 1,000 | 10,000 recipients | [Exchange Online limits](https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits) |

A few details from the same pages:

- **Gmail:** when you go over a limit, Gmail shows "You have reached a limit for sending mail". Google says you should be able to send again within 1 to 24 hours.
- **Outlook.com:** Microsoft says the limits "will be lower for non-subscribers".
- **Exchange Online:** a distribution group in your company's address book counts as one recipient. In a personal contact group, each member counts.

### The rule servers follow

Mail servers have their own rule for recipients per message. RFC 5321, section 4.5.3.1.8, says a server must accept at least 100 recipients for one email. Rejecting an email with fewer than 100 `RCPT TO` commands breaks the standard.

A server that hits its own limit answers the extra recipients with code `452`. The sending server then tries those recipients again in a later delivery. Gmail's version of this reply is `452 4.5.3 Your message has too many recipients`, according to the [Gmail SMTP error list](https://knowledge.workspace.google.com/admin/support/troubleshooting/gmail-smtp-errors-and-codes?hl=en).

## What "recipient address rejected" means

A receiving server can refuse one recipient and accept the others. When it refuses, it answers the `RCPT TO` command with an error code. Your mail server then sends you a bounce message, also called a [non-delivery report](/glossary/ndr).

"Recipient address rejected" is the wording some mail servers use in that reply. The rest of the line tells you why. Here are real formats from official documentation.

| Error text | Where it comes from | What it means |
|---|---|---|
| `550 5.1.1 The email account that you tried to reach does not exist` | Gmail | The mailbox does not exist on that domain |
| `553 5.1.2 We weren't able to find the recipient domain` | Gmail | The domain after the @ could not be found |
| `550 5.4.1 Recipient address rejected: Access denied` | Microsoft Exchange Online | The address is not valid in that company's directory |
| `Recipient address rejected: User unknown in local recipient table` | Postfix mail servers | No local user has that name |

Sources: the Gmail SMTP error list, Microsoft's page on [error 550 5.4.1](https://learn.microsoft.com/en-us/troubleshoot/exchange/email-delivery/ndr/fix-error-code-550-5-4-1), and the [Postfix configuration manual](https://www.postfix.org/postconf.5.html).

The first digit tells you whether to try again.

- **5** means a permanent failure. The address is wrong or does not exist. This is a [hard bounce](/glossary/hard-bounce). Sending again will fail the same way.
- **4** means a temporary failure. The server is busy or the mailbox is full. Your mail server retries by itself.

### How to fix a rejected recipient

1. **Read the address in the bounce message.** Look for typos such as a missing letter, a wrong domain ending, or a space.
2. **Check the domain.** If the error says the domain was not found, the part after the @ is wrong or no longer in use.
3. **Ask the person for their current address.** People change jobs, and companies close old mailboxes.
4. **Check that it is not only one domain.** Microsoft suggests testing other addresses at the same domain. If all of them fail, the problem is on the receiving side.
5. **Remove the address from your list** if it fails with a 5xx code again.

## How to check a recipient address before sending

You can check most problems before you click Send.

- **Read it back.** Typos in the domain are common, such as gmial.com or outlok.com.
- **Use one address per field entry.** Separate addresses with commas. A missing comma can join two addresses into one invalid address.
- **Check the domain has mail servers.** A domain needs an MX record to receive email. An MX record is a DNS setting that names the servers that accept email for a domain.
- **Check the mailbox exists.** A verification tool can ask the receiving server about the address without sending an email.

Our free [email checker](/email-checker) does this for one address at a time, with no sign-up. It checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does not send an email to the recipient.

## Recipient email in email marketing

In email marketing, "recipients" means everyone a campaign is sent to. Email platforms report on this group. A typical report shows how many recipients the email was sent to, how many it reached, and how many bounced.

A recipient is not always a subscriber. A subscriber is a person who signed up to hear from you. A recipient is anyone you send to, signed up or not.

For a large list, check every address before the send. A list with many dead addresses produces many bounces. Mailbox providers can see those bounces and count them against the sender.

## Questions people ask

### What does recipient mean in email?

A recipient is anyone an email is sent to. Every address in the To, Cc and Bcc fields is a recipient.

### What is a recipient email address?

It is the email address of the person or mailbox receiving the email. For example, if you write to ana@example.org, that is the recipient email address.

### Who is the primary recipient of an email?

The address in the To field. RFC 5322 calls the To field the place for "the primary recipient(s)". Cc and Bcc recipients are secondary.

### Can a recipient see who else received the email?

They can see every address in To and Cc. They cannot see Bcc addresses.

### Why did only one of my recipients get a bounce?

Each recipient is checked on its own. The receiving server can accept one address and reject another, so the email still reaches everyone else.

### Does the recipient know if I Bcc someone?

No. The Bcc address is not in their copy of the email. They may find out if the Bcc recipient clicks Reply all.
