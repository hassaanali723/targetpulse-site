---
title: Email preference center
seoTitle: "Email Preference Center: Best Practices and Rules"
description: What an email preference center is, what it should contain, the unsubscribe rules from CAN-SPAM, GDPR, Gmail and Yahoo, and best practices with a sample layout.
slug: email-preference-center
date: 2026-11-29
updated: 2026-11-29
keyword: email preference center
short: An email preference center is a web page where subscribers choose which emails they get from you and how often. It also lets them pause your emails or unsubscribe from all of them. People reach it from a link at the bottom of your emails.
related: double-opt-in, postmaster-tools, dkim, spam-filter, deliverability, domain-reputation
cta: Remove dead addresses that no preference center can fix
---

## What is an email preference center?

An email preference center is a page on your website where a subscriber controls the emails you send them. They can choose topics, choose how often they hear from you, take a break, or leave your list.

Other names for the same page are "subscription center", "email preferences" and "manage your subscriptions". The link to it usually sits in the footer of each email, next to the unsubscribe link.

The idea is simple. Some people who click unsubscribe do not want zero emails. They want fewer, or different ones. A preference center gives them that choice. It must still let anyone leave with one clear step.

## A simple example

Here is how a preference center works for one subscriber.

1. **Ana gets too many emails.** She subscribed to an outdoor shop's emails. She now gets offers four times a week.
2. **She clicks the footer link.** At the bottom of the latest email, she clicks "Manage email preferences".
3. **The page opens without a password.** It shows her current settings: offers, product news and the weekly blog digest are all on.
4. **She changes two things.** She turns off offers and keeps the weekly digest. She also pauses all emails for 30 days while she travels.
5. **She saves.** The page confirms the change right away.
6. **The shop keeps a reader.** Ana stays on the list for the one email she wants. She did not need to unsubscribe or mark anything as spam.

The shop and the names are examples only.

## What an email preference center usually contains

A good preference center fits on one page. These are the parts most of them have:

- **Topics.** A checkbox for each type of email, such as product news, tips, offers and event invites. Each one has a short line saying what it contains and how often it is sent.
- **Frequency.** A choice between every email, a weekly digest or a monthly digest.
- **Format.** HTML with images, or plain text. Not every sender offers this.
- **Pause.** A way to stop all emails for a set time, such as 30, 60 or 90 days, without leaving the list.
- **Contact details.** A way to change the email address or the name you use for them.
- **Unsubscribe from all.** One clear button that stops all marketing email. This part is required by law, as the next section explains.
- **A save button and a confirmation.** A message that shows the change worked.

Here is a sample layout as a figure:

![Sample email preference center layout: header with masked address, topics, frequency, format, pause, unsubscribe from all, and save](/blog/fig-email-preference-center-layout.webp)

## Preference center vs unsubscribe link vs List-Unsubscribe header

These three things work together. They are not the same.

| | Unsubscribe link | Email preference center | List-Unsubscribe header |
|---|---|---|---|
| What it is | A link in the email footer | A web page with settings | A hidden line of technical data at the top of the email |
| Who uses it | The reader | The reader | The email app, such as Gmail, which shows its own Unsubscribe button |
| What it does | Removes the reader from your list | Lets the reader choose topics, frequency, pause or leave | Lets the email app unsubscribe the reader in one click |
| Required? | CAN-SPAM requires a working opt-out | Not required by itself | Gmail and Yahoo require one-click unsubscribe from bulk senders |
| Can it lead to the preference center? | Yes, if the page still offers a clear "unsubscribe from all" | It is the preference center | No. It must unsubscribe directly. |

A **header** is a line of technical data at the top of every email. Readers do not see it, but email apps read it. The List-Unsubscribe header tells the email app where to send an unsubscribe request.

## Unsubscribe rules an email preference center must follow

A preference center is a convenience. The unsubscribe rules are the law, or the rules of the big mailbox providers. Your preference center must follow all of them.

![Table of unsubscribe rules a preference center must follow, from CAN-SPAM, CASL, GDPR, Gmail and Yahoo](/blog/fig-email-preference-center-rules.webp)

### CAN-SPAM (United States)

The FTC's [CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) sets these rules for the opt-out:

- You must honor an opt-out request within 10 business days.
- Your opt-out must keep working for at least 30 days after you send the email.
- You may offer a menu of choices, but it must include an option to stop all marketing messages from you.
- You cannot charge a fee. You cannot ask for any personal information beyond the email address.
- You cannot make people do more than reply to an email or visit a single web page.

That last rule matters for preference centers. A login and several screens before the opt-out go beyond a single page.

The FTC also says each email that breaks the law can cost up to $53,088 in penalties.

### CASL (Canada)

Canada's Anti-Spam Legislation, called CASL, has its own unsubscribe rules. They are in section 11 of the [official text of the act](https://laws-lois.justice.gc.ca/eng/acts/E-1.6/page-2.html):

- The unsubscribe must cost the reader nothing.
- It must use an email address or a link to a web page.
- The address or page must work for at least 60 days after you send the email.
- You must act on the request without delay, and no later than 10 business days.

If you send to readers in Canada, plan for the 60-day rule. It is longer than the 30 days in CAN-SPAM.

### GDPR (European Union)

The GDPR is the EU's data protection law. Two parts of it affect preference centers. Both come from the official text on [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj).

- **Article 7(3)** says "It shall be as easy to withdraw as to give consent." If someone joined with one checkbox, leaving should take no more effort than that.
- **Recital 32** says "Silence, pre-ticked boxes or inactivity should not therefore constitute consent." So a preference center cannot add new topics with boxes already ticked and treat that as a yes.

### Gmail and Yahoo rules for bulk senders

Google's [email sender guidelines](https://support.google.com/a/answer/81126?hl=en) set extra rules for bulk senders. Google's FAQ defines a bulk sender as one that sends close to 5,000 or more messages to personal Gmail accounts in 24 hours. Bulk senders must follow these rules:

- Marketing and subscribed messages must support one-click unsubscribe.
- Messages must include a clearly visible unsubscribe link in the body.
- Spam rates reported in Postmaster Tools must stay below 0.30%.

Google's [sender guidelines FAQ](https://support.google.com/a/answer/14229414?hl=en) adds three points that matter here. It recommends that you fulfill unsubscribe requests within 48 hours. It says the extra unsubscribe link in the body does not need to be one-click and can lead to a preferences page. And it says one-click unsubscribe is required only for marketing and promotional messages, not for messages such as password resets.

![Gmail Help page titled Email sender guidelines](/blog/shots/email-preference-center-google-sender-guidelines.webp)
Screenshot of support.google.com, taken 29 November 2026.

Yahoo's [sender best practices](https://senders.yahooinc.com/best-practices/) ask bulk senders to support one-click unsubscribe through the List-Unsubscribe header. Yahoo highly recommends the one-click method from RFC 8058, described below. Senders must also show a clearly visible unsubscribe link in the body, and honor unsubscribes within 2 days. Yahoo says the body link may lead to a preference page. Yahoo also asks senders to keep their spam rate below 0.3%.

## How the List-Unsubscribe header works with a preference center

One-click unsubscribe is defined in [RFC 8058](https://www.rfc-editor.org/rfc/rfc8058.html), an internet standard. It uses two headers. Here is the example from the RFC:

```
List-Unsubscribe: <https://example.com/unsubscribe/opaquepart>
List-Unsubscribe-Post: List-Unsubscribe=One-Click
```

When the reader clicks Unsubscribe in their email app, the app sends a request to that web address. Your server then removes the person. No page opens and nobody needs to confirm anything.

The RFC sets these technical rules:

- The List-Unsubscribe header must contain one HTTPS web address.
- The request must not include cookies or a login. Cookies are small files a website stores in the browser to remember a visitor.
- Your server must not answer with a redirect, which sends the request on to another address.
- The email must carry a valid [DKIM](/glossary/dkim) signature that covers both headers. DKIM is a digital signature that proves the email came from your domain.

![The first page of RFC 8058, Signaling One-Click Functionality for List Email Headers](/blog/shots/email-preference-center-rfc-8058.webp)
Screenshot of rfc-editor.org, taken 29 November 2026.

So a complete setup has two routes out:

1. **The header route.** The email app's Unsubscribe button uses the List-Unsubscribe header. It removes the person from that list in one click.
2. **The footer route.** The link in the email body opens your preference center. The reader can change settings or unsubscribe from everything.

Both routes must update the same subscriber record. Otherwise a person who unsubscribed in one place may still get email from another system.

## Email preference center best practices

1. **Open it from the email without a login.** Use a link with a unique code for each subscriber. A password adds a step, and CAN-SPAM limits the opt-out to a reply email or a single web page.
2. **Show the current settings.** Tick the boxes the person is already subscribed to. Never tick new ones they did not choose.
3. **Describe each topic in plain words.** Write what the email contains and how often it goes out, for example "Weekly tips, every Tuesday".
4. **Keep "unsubscribe from all" easy to see.** Put it on the same page, as a clear button, not in small grey text at the bottom.
5. **Offer fewer emails, not only zero.** A digest or a pause option gives people a choice between all and nothing.
6. **Confirm the change on screen.** Show a message such as "Your settings are saved". Do not send an email that asks them to confirm their unsubscribe.
7. **Apply changes fast.** Google recommends 48 hours and Yahoo asks for 2 days. CAN-SPAM and Canada's CASL allow at most 10 business days. Use the shortest one.
8. **Keep the link working.** CAN-SPAM requires the opt-out to work for at least 30 days after each email. CASL requires 60 days.
9. **Separate marketing from transactional email.** Order and password emails are not marketing. Say so on the page, so people know they will still get receipts.
10. **Sync every system.** Your newsletter tool, your CRM and your sales tools must all respect the same choices. A CRM is the customer database your sales team uses.
11. **Make it work on a phone.** Test the page on a phone as well as a computer.

## Mistakes to avoid

| Mistake | Why it causes problems |
|---|---|
| A login wall before the settings | It adds a step. CAN-SPAM says you cannot require more than a reply email or a visit to a single page. |
| Pre-checked boxes for new topics | The GDPR says pre-ticked boxes are not consent. |
| Hiding "unsubscribe from all" | The reader's other way out is the "Report spam" button, and every report counts against you. |
| Making the reason for leaving mandatory | Extra steps break the one-page rule. Make the question optional. |
| Asking for more data, such as a phone number | CAN-SPAM forbids asking for personal data beyond the email address to opt out. |
| A one-click link that opens a confirmation page | RFC 8058 says the one-click process has to work without manual intervention. |
| Settings that never reach the sending tool | The person keeps getting the emails they turned off and complains. |

## How a preference center lowers spam complaints

A spam complaint happens when a reader clicks "Report spam" or "Junk" on your email. Mailbox providers count these. Gmail shows your spam rate in [Postmaster Tools](/glossary/postmaster-tools), and Google requires bulk senders to stay below 0.30%.

A reader who wants fewer emails has three choices: complain, unsubscribe or adjust. A preference center makes the third choice possible. A visible unsubscribe makes the second one easy. Both give the reader a way out that is not the spam button.

Google's sender guidelines say: "Letting people opt out of your messages can improve open rates, click-through rates, and sending efficiency."

## Questions people ask

### Is an email preference center required by law?

Neither CAN-SPAM nor the GDPR requires a preference center itself. CAN-SPAM requires a working opt-out, and it allows a menu of choices as long as one choice stops all marketing email. Gmail and Yahoo require one-click unsubscribe from bulk senders.

### Can my unsubscribe link go to the preference center?

Yes, for the link in the email body. Google's FAQ says the body link can lead to a preferences page if you also have one-click unsubscribe headers. The page must still offer a clear way to stop all marketing email.

### Should a preference center ask why someone is leaving?

You can ask, but make the question optional. A required question adds a step to the opt-out.

### What if someone unticks every topic but does not click unsubscribe from all?

Treat it as a stop for every topic they unticked. Send them no marketing email from those topics. Receipts and password emails can still go out, because they are not marketing. If you add a new topic later, leave it unticked for this person.

### Do transactional emails need to be in the preference center?

Google's FAQ says one-click unsubscribe is required only for marketing and promotional messages. The FTC says transactional or relationship messages are exempt from most CAN-SPAM rules. You can still list them on the page, so people know they will keep getting receipts.

## Preference centers and email verification

A preference center helps people who still read your email. It does nothing for addresses that no longer exist. Those addresses bounce, and nobody is there to click a link.

Google's guidelines list this as another good option: "Automatically unsubscribe recipients who have multiple bounced messages." Before that happens, [email list cleaning](/email-list-cleaning) removes dead addresses for you. Giggal.ai checks the syntax, the domain's DNS and MX records, catch-all status, and whether each mailbox exists, without sending an email.
