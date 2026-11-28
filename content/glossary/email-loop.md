---
title: Email loop
seoTitle: "Email Loop: What a Mail Loop Is and How to Fix It"
description: What an email loop is, why auto-replies and forwarding rules cause mail loops, what "554 5.4.14 Hop count exceeded" means, and how to find and fix a loop.
slug: email-loop
date: 2026-11-29
updated: 2026-11-29
keyword: email loop
short: An email loop is a message that keeps being sent back and forth between two addresses or mail servers without ever stopping. It is usually caused by two auto-replies answering each other, or by forwarding rules that send mail in a circle.
related: mailer-daemon, ndr, backscatter, return-path, smtp, email-alias
cta: Check addresses before your auto-replies and forwards send mail to them
---

## What is an email loop?

An email loop is a message that keeps going back and forth between two addresses or mail servers. It never reaches a final inbox, so it never stops on its own.

People also call it a mail loop or looping mail. In Portuguese it is called "looping de e-mails" or "loop de e-mails".

A few words first. A **mail server** is a computer that receives and sends email for a domain. A **domain** is the part of an address after the @, such as example.com. An **auto-reply** is a message that a mailbox sends by itself, such as an out-of-office notice. A **forwarding rule** is a setting that sends a copy of incoming mail to another address.

Loops usually start when two automatic systems react to each other. Nobody presses Send. The systems keep sending until a server stops them, or until someone turns one of them off.

### Other meanings of "looping" in email

The word has two other uses. They have nothing to do with the technical problem.

- **"Loop someone in."** This means adding a person to an email conversation, usually in the To or Cc field. "Keep me in the loop" means "keep copying me on these emails".
- **A marketing loop.** Some marketing tools use "loop" for an automated series of emails that repeats, such as a monthly reminder.

The rest of this page is about the technical mail loop.

## A simple example

Here is a forwarding loop between two addresses.

1. **Maria sets up forwarding.** She is leaving on holiday. Her work address, maria@shop.example, forwards everything to her personal address, maria@mail.example.
2. **The personal account forwards too.** Months ago, Maria set her personal account to forward everything to her work address. She forgot about it.
3. **A customer sends an email.** It arrives at maria@shop.example and is forwarded to maria@mail.example.
4. **It goes back.** The personal account forwards it back to maria@shop.example.
5. **The circle repeats.** Each server adds a line to the email's header every time it handles the message. The header is the block of technical lines at the top of an email that most mail apps hide. The header gets longer on every trip.
6. **A server stops it.** After too many trips, one of the servers refuses the email. It sends a bounce message that says the hop count was exceeded. A bounce message is the notice a server sends when an email cannot be delivered.

These names and addresses are examples.

![Six steps of a forwarding loop between two addresses, from the first email to the server rejecting it with a hop count exceeded error](/blog/fig-email-loop-forwarding.webp)

## What causes an email loop

### Two auto-replies answering each other

This is the best-known case. Anna and Ben both turn on out-of-office replies. Anna's auto-reply goes to Ben. Ben's system sees a new email and sends its own auto-reply to Anna. Anna's system sees a new email and replies again.

Well-written auto-reply software does not do this. It follows the rules in RFC 3834, explained below. An RFC is a public technical document that sets an internet standard. Loops happen when one side ignores those rules, such as a home-made script or an old helpdesk tool.

### Forwarding in a circle

Address A forwards to address B, and B forwards back to A. The circle can also be longer: A to B, B to C, C to A. Each forward looks normal on its own. The problem only shows when you look at all of them together.

### Mail server settings that point back to themselves

Sometimes the loop is between servers, not people. A server receives mail for a domain, thinks another server is responsible for it, and passes it on. The other server sends it back. Microsoft lists two common examples in Microsoft 365: a domain that is not set up correctly as an "accepted domain", and badly configured connectors in hybrid setups. An accepted domain is a domain that Microsoft 365 receives mail for. A connector is a setting that tells Microsoft 365 how to route mail to or from another mail server. Both are covered in the 5.4.14 section below. A hybrid setup is a company that uses both its own Exchange server and Microsoft's cloud service.

### Auto-replies to bounce messages

If an auto-reply answers a bounce, and the bounce address answers back, you get a loop. RFC 3834 forbids replies to the empty sender address that bounces use, for this reason.

## How mail servers stop email loops

Every server that handles an email adds a "Received" line to the top of its header. RFC 5321, the standard for sending email, calls this a "trace record". It says relayed messages "will have multiple time stamp lines".

Each Received line is one hop, meaning one stop on the journey. A normal email has a handful. A looping email gains a new line on every trip.

RFC 5321 tells servers how to use this. Section 6.3 says counting Received lines is an effective way to detect loops. Servers that use it "SHOULD use a large rejection threshold, normally at least 100 Received entries". It also says servers "MUST contain provisions for detecting and stopping trivial loops" ([RFC 5321, section 6.3](https://www.rfc-editor.org/rfc/rfc5321#section-6.3)).

When the limit is reached, the server rejects the email and sends a bounce. That is why a loop ends with a "hop count exceeded" error.

The limit is not the same on every server. Postfix, a widely used open-source mail server, bounces a message with more than 50 Received lines by default ([Postfix](https://www.postfix.org/postconf.5.html#hopcount_limit)). Postfix also adds a `Delivered-To` line when it delivers mail to a mailbox. If a message arrives for an address that is already in a Delivered-To line, Postfix bounces it. This stops forwarding loops early. The bounce then reads "mail forwarding loop for" followed by the address, with the code 5.4.6.

That code is not only used by Microsoft. RFC 3463, the standard list of email status codes, defines X.4.6 as "Routing loop detected" ([RFC 3463](https://www.rfc-editor.org/rfc/rfc3463)). The X is 4 for a temporary failure and 5 for a permanent one.

Here is part of the header of a looping email. This is an example:

```
Received: from mx.mail.example by mx.shop.example; Sat, 29 Nov 2026 09:00:09 +0000
Received: from mx.shop.example by mx.mail.example; Sat, 29 Nov 2026 09:00:07 +0000
Received: from mx.mail.example by mx.shop.example; Sat, 29 Nov 2026 09:00:05 +0000
Received: from mx.shop.example by mx.mail.example; Sat, 29 Nov 2026 09:00:03 +0000
Received: from mx.customer.example by mx.shop.example; Sat, 29 Nov 2026 09:00:01 +0000
```

Read it from the bottom up. The email came from the customer's server. Then the same two servers pass it back and forth. The repeating pair is the sign of a loop.

## The "554 5.4.14 Hop count exceeded - possible mail loop" error

This is the error Microsoft 365 users see when Exchange Online stops a loop. Exchange Online is the email service inside Microsoft 365. A bounce might look like this example:

```
Remote Server returned '554 5.4.14 Hop count exceeded - possible mail loop ATTR34'
```

Microsoft's documentation explains the codes ([Microsoft Learn](https://learn.microsoft.com/en-us/troubleshoot/exchange/email-delivery/ndr/fix-error-code-5-4-6-through-5-4-20-in-exchange-online)):

| Code | Where it comes from | What it means |
|---|---|---|
| `5.4.14` | Exchange Online | A mail loop or routing problem in Exchange Online |
| `5.4.6` | Exchange Server on your own hardware | The same problem in on-premises Exchange, often seen in hybrid setups |
| `ATTR34` at the end | Exchange Online | A label that Exchange Online adds to its hop count errors |

![Microsoft Learn page titled Fix NDR error 5.4.6 or 5.4.14 in Exchange Online, explaining that 5.4.14 means a mail loop or routing problem](/blog/shots/email-loop-microsoft-5-4-14.webp)
Screenshot of learn.microsoft.com, taken 29 November 2026.

One Microsoft page covers a specific cause of this error. Users synced to Exchange Online show a primary address such as user@contoso.onmicrosoft.com, or are missing a second address. Microsoft says this happens by design when the organization has one or more unverified domains. The fix is to add and verify the missing domains in Microsoft 365 ([Microsoft Learn](https://learn.microsoft.com/en-us/troubleshoot/exchange/administration/hop-count-exceeded-ndr)).

Microsoft also says these problems "can only be fixed by an Exchange Online admin and not the average email sender". If you received this bounce for a normal email, send it to the recipient's IT team or to your own email admin.

For admins, Microsoft's page lists these checks:

1. **Accepted domains.** Check that the recipient's domain is set up as an authoritative accepted domain in Exchange Online.
2. **Hybrid inbound routing.** If the domain's MX record points to Exchange Online, the connector to your own Exchange server should use smart host routing, not DNS routing. DNS is the internet's address book, which turns domain names into server addresses. An MX record is the DNS setting that says which server receives a domain's mail. Smart host routing sends the mail to one named server instead.
3. **Hybrid outbound routing.** If all outgoing mail goes through your own server, you need a connector with the type "On-premises" that is not limited to specific accepted domains.
4. **Rerun the Hybrid Configuration Wizard.** Microsoft calls this the easiest way to fix the hybrid connector problems.

You find connectors in the Exchange admin center under **Mail Flow** > **Connectors**.

Exchange Online can also warn admins about loops before users complain. The **Fix possible mail loop** insight in the Insights dashboard of the new Exchange admin center reports a detected loop. It shows the domains involved and how many messages were in the loop the day before. Select **View details** to see the likely cause and Microsoft's suggested fix ([Microsoft Learn](https://learn.microsoft.com/en-us/exchange/monitoring/mail-flow-insights/mfi-fix-possible-mail-loop-insight)).

## How auto-replies avoid loops: RFC 3834

RFC 3834 is the standard for automatic email responses ([RFC 3834](https://www.rfc-editor.org/rfc/rfc3834)). It sets the rules that stop out-of-office notices from looping. The main ones:

| Rule in RFC 3834 | What it prevents |
|---|---|
| Do not reply to any message with an Auto-Submitted header, unless its value is "no" | Two auto-replies answering each other |
| Send the same "away" notice to the same sender at most once within several days. A 7-day period is the recommended default | One person getting a reply to every email |
| Only reply if your address is in the To, Cc or Bcc field | Replies to mailing lists and copies you were not named on |
| Never reply to an empty sender address, which bounce messages use | Replies to bounces |
| Send the reply to the Return-Path address, not to the Reply-To or From | Replies to whole mailing lists |
| Mark every auto-reply with `Auto-Submitted: auto-replied` | Lets the other side know not to answer |

The [Return-Path](/glossary/return-path) is the address that bounces are sent to. RFC 3834 calls it the only address in the header that is suitable, as a matter of protocol, for automatic responses.

The RFC's example "vacation" program also refuses to answer messages with a `Precedence` header of "list", "junk" or "bulk". That header is common on newsletters and mailing lists.

A correct auto-reply header looks like this example:

```
From: Anna Lopez <anna@shop.example>
To: ben@client.example
Subject: Auto: Out of office until 8 December
Auto-Submitted: auto-replied
In-Reply-To: <a1b2c3@client.example>
```

Microsoft Exchange also reads its own header, `X-Auto-Response-Suppress`. A sender can set it to `All` to ask that no automatic replies are sent to the message ([Microsoft Open Specifications](https://learn.microsoft.com/en-us/openspecs/exchange_server_protocols/ms-oxcmail/e489ffaf-19ed-4285-96d9-c31c42cab17f)). It is a Microsoft header, not part of RFC 3834.

## How to find an email loop

1. **Read the bounce.** Look for words such as "hop count exceeded", "mail loop" or "too many hops". Note which address it mentions. A bounce message is also called a [non-delivery report](/glossary/ndr).
2. **Open the full header of one copy.** In Gmail on a computer, open the email, click More next to Reply, then Show original ([Google](https://support.google.com/mail/answer/29436)). In the new Outlook and Outlook on the web, click More actions, then View, then View message details ([Microsoft](https://support.microsoft.com/en-us/office/view-internet-message-headers-in-outlook-cd039382-dc6e-4264-ac74-c048563d212c)).
3. **Count the Received lines.** Dozens of lines with the same server names repeating show a loop. Our free [email header analyzer](/email-header-analyzer) lists each hop in order.
4. **Find the pair.** The two servers or addresses that repeat are the two ends of the loop.
5. **Check each end for automatic rules.** Look at forwarding settings, inbox rules, auto-replies, helpdesk tools and any scripts that send email.

## How to fix an email loop

Break the circle at one point. Then remove the rule that should not be there.

- **Forwarding loop in Gmail.** Click Settings, then See all settings. Open the Forwarding and POP/IMAP tab, select Disable forwarding and click Save Changes ([Google](https://support.google.com/mail/answer/10957)). Also check Filters for any filter that uses "Forward it".
- **Forwarding or rules in Outlook.** Check your inbox rules and your forwarding setting. Turn off the one that sends mail back to the other address.
- **Two auto-replies.** Turn off one of them. Then change the software that ignored the Auto-Submitted header, or ask its vendor to fix it.
- **Server loop in Microsoft 365.** Follow Microsoft's checks above: accepted domains, unverified domains and hybrid connectors.
- **Your own scripts.** Make every script that sends automatic email add `Auto-Submitted: auto-generated` or `auto-replied`. Make it skip messages that already have an Auto-Submitted header.

After the fix, delete the stuck copies. Then send one test email through the same path and check that it arrives once.

## How to set up out-of-office replies that do not loop

Gmail and Outlook already limit how often they reply to the same person. These settings make them safer.

### Gmail vacation responder

1. Open Gmail on a computer.
2. At the top right, click Settings, then See all settings.
3. On the General tab, go to the Vacation responder section.
4. Select Vacation responder on, then fill in the dates, subject and message.
5. To reply only to people you know, tick the box to send the response only to your contacts.
6. Click Save Changes at the bottom of the page.

Google says the reply is usually only sent the first time someone writes to you. The same person gets it again if they write after four days and the reply is still on. Emails that go to Spam, or that are sent to a mailing list you belong to, get no reply ([Google](https://support.google.com/mail/answer/25922)).

### Outlook automatic replies

**In the new Outlook for Windows:** select the View tab, then View settings. Go to Accounts, then Automatic Replies. Turn on the Automatic replies toggle and click Save.

**In Outlook on the web:** select Settings, then Account, then Automatic replies. Turn on the toggle, type your message and click Save.

In both, you can choose "Send replies only to contacts". With a work or school account, the new Outlook also shows "Send replies outside your organization". Microsoft warns that this option sends your reply "to every email you receive", including newsletters and ads, and recommends "Send replies only to contacts" instead ([Microsoft](https://support.microsoft.com/en-us/office/send-automatic-replies-out-of-office-from-outlook-9742f476-5348-4f9f-997f-5e208513bd67)).

Exchange, the system behind Outlook work accounts, sends the automatic reply only once to each sender. The list of people who got a reply is cleared when you turn automatic replies off ([Microsoft Learn](https://learn.microsoft.com/en-us/exchange/troubleshoot/client-connectivity/one-reply-sent-sender)). An inbox rule that replies to every message has no such limit. That kind of rule can start a loop with another auto-reply.

### Good habits for auto-replies

- Set an end date, so the reply does not run for months.
- Never set two accounts to forward to each other.
- Before you leave, check that no old forwarding rule points back to your own address.
- For shared inboxes and helpdesk tools, check that the tool ignores messages marked Auto-Submitted.

## Email loops and email verification

RFC 3834 says responders "are encouraged to check the destination address for validity before generating the response". An auto-reply or a forward sent to an address that does not exist only creates a bounce. On a busy shared inbox, those bounces hide the messages that matter.

If a helpdesk, a forwarding rule or an automated sequence sends mail to addresses from a list, check those addresses first. The free [email checker](/email-checker) on Giggal.ai checks one address for syntax, the domain's DNS and MX records, catch-all status and whether the mailbox exists, without sending an email. A catch-all domain accepts mail for any address, even ones that do not exist.

## Questions people ask

### What does looping mean in email?

In technical use, looping means an email is stuck going back and forth between two addresses or servers. In everyday office language, "looping someone in" means adding them to an email conversation.

### What does "hop count exceeded - possible mail loop" mean?

The email passed through too many mail servers. Each server adds a Received line to the header. When there are too many, the server assumes a loop and rejects the email.

### Can an out-of-office reply cause an email loop?

Only if one side does not follow the rules. Gmail sends the reply again to the same person only after four days. Exchange sends it once to each sender. A loop can still happen with inbox rules that reply to every message, or with old or home-made auto-reply tools.

### How do I stop an email loop in Outlook?

Turn off the forwarding rule or automatic reply at one end of the loop. If the bounce shows `5.4.14`, ask your Microsoft 365 admin to check accepted domains and connectors.

### Is an email loop dangerous?

It does not damage your computer. It can fill a mailbox with copies and slow down other email. Cisco's support page (in Portuguese) lists high CPU use and slow delivery as symptoms ([Cisco](https://www.cisco.com/c/pt_br/support/docs/security/email-security-appliance/118522-qa-esa-00.html)).
