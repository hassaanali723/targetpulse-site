---
title: Dynamic email
seoTitle: "Dynamic Email: Meaning, Examples and AMP Explained"
description: What a dynamic email is. Personalized content at send time, live content at open time and interactive AMP emails in Gmail, with examples and fallbacks.
slug: dynamic-email
date: 2026-11-29
updated: 2026-11-29
keyword: dynamic email
short: A dynamic email is an email whose content changes depending on who reads it, or when they read it. The term covers three things. Personalized blocks filled in at send time, live images built at open time, and interactive AMP emails that readers can use inside Gmail or Yahoo Mail.
related: email-rendering, esp, order-confirmation-email, dkim, dmarc, spam-filter
cta: Clean your list before you build dynamic emails for it
---

## What is a dynamic email?

A dynamic email is an email that does not look the same for every reader. Parts of it change based on data about the reader, or on the moment the reader opens it.

People mean three different things by "dynamic email":

1. **Dynamic content.** One template, with blocks that change for each person. The changes happen when the email is sent. Example: "Hi Maria" for Maria, and a different product block for customers in Canada.
2. **Live content.** Images that are built when the reader opens the email. Example: a countdown timer that shows the real time left in a sale.
3. **AMP for Email.** Emails with parts the reader can use inside the email, such as a form or a poll. Gmail calls these "dynamic email" in its settings.

In Portuguese, the term is **e-mail dinâmico**. It covers the same three ideas.

## A simple example

Here is one sale email from an online bookshop, built with all three kinds of dynamic content.

1. **The template.** The bookshop writes one email about a weekend sale.
2. **Send time.** The sending platform fills in each reader's first name. Readers who bought crime novels see crime titles. Everyone else sees bestsellers.
3. **Open time.** At the top sits a countdown image. When Maria opens the email on Saturday morning, the image shows "1 day 14 hours left". When she opens it again that evening, it shows less time.
4. **Interaction.** In Gmail, the email also has a small AMP form. Maria picks her favourite genre and clicks Save, without leaving her inbox.
5. **Fallback.** Her colleague reads the same email in Outlook. Outlook does not show AMP, so he sees a normal button that opens the bookshop's website.

The bookshop and the names are examples only.

## Dynamic content, live content and AMP compared

| | Dynamic content | Live content | AMP for Email |
|---|---|---|---|
| When the content is decided | At send time | At open time | While the reader uses the email |
| How it works | Merge tags and rules in the sending platform | An image URL that a server builds on request | A separate AMP part of the email, run by the email app |
| Typical examples | First name, product picks, local store address | Countdown timers, weather, latest prices | Forms, polls, carousels, lists that refresh |
| Works in | Every email app | Apps that load images | Gmail, Yahoo Mail, AOL Mail, Mail.ru and FairEmail |
| Sender setup | None beyond your sending platform | An image service | Registration with Google and Yahoo |
| Changes after delivery? | No | Yes, each time images load | Yes, while the reader uses it |

![Timeline showing when each part of a dynamic email is filled in: merge tags at send time, live images at open time, AMP during interaction](/blog/fig-dynamic-email-timing.webp)

## Dynamic content: personalization at send time

This is the most common kind of dynamic email. Your sending platform, also called an [email service provider](/glossary/esp) or ESP, holds data about each subscriber. When you send, it builds a separate copy of the email for each person.

It uses two tools:

- **Merge tags.** A merge tag is a placeholder that the platform swaps for data. In Mailchimp, `*|FNAME|*` becomes the subscriber's first name.
- **Conditional blocks.** These show or hide a part of the email based on a rule. For example, show block A to people in Canada and block B to everyone else.

Here is Mailchimp's conditional syntax, from its [help page on conditional merge tags](https://mailchimp.com/help/use-conditional-merge-tag-blocks/). It shows the first name if there is one, and "Friend" if not:

```
Hello *|IF:FNAME|*
*|FNAME|*,
*|ELSE:|*
Friend,
*|END:IF|*
```

Other platforms use other syntax, but the idea is the same. Check your platform's help pages for its exact tags.

Dynamic content is plain HTML by the time it leaves your platform. So it works in every email app, including Outlook and Apple Mail.

### Common uses

- First name or company name in the greeting and subject line
- Products based on past purchases or browsing
- The nearest store, event or sales contact
- Different offers for new and old customers
- [Order confirmation emails](/glossary/order-confirmation-email), where every item, price and address comes from the order

## Live content: images built at open time

Live content changes after the email is delivered. It works through images.

An email can include an image from a web address. Normally that address points to a fixed file. For live content, the address points to a server that builds the image at the moment the email app asks for it. So the picture can show the current time, price or stock level.

**Example:** a countdown timer. The email contains an image like this:

```
<img src="https://timer.example/countdown.gif?ends=2026-12-01T23:59Z"
     alt="Sale ends 1 December at midnight UTC" width="600">
```

Each time the image loads, the server works out the time left. It sends back an animated image that counts down from that number.

Live content has limits you need to plan for:

- **Images may be turned off.** Microsoft's [support page](https://support.microsoft.com/en-us/office/block-or-unblock-automatic-picture-downloads-in-email-messages-15e08854-6808-49b1-9a0a-50b81f2d617a) says Outlook blocks automatic picture downloads by default. The reader then sees only the alt text.
- **Animation may not play.** [caniemail.com](https://www.caniemail.com/features/image-gif/) lists Outlook 2007 to 2019 for Windows as not playing animated GIF images. With an Office 365 account, Outlook 2019 plays the animation 3 times and then stops. A countdown may then show a frozen frame.
- **Location can be wrong.** An IP address is the number that identifies a device on the internet. Apple says [Mail Privacy Protection](https://support.apple.com/guide/iphone/use-mail-privacy-protection-iphf084865c7/ios) hides the reader's IP address from senders. An image that guesses the reader's city from the IP address may show the wrong place.

## AMP for Email: interactive emails

AMP for Email is a format from the AMP project that lets an email contain working parts. The [list of AMP email components](https://amp.dev/documentation/guides-and-tutorials/learn/email-spec/amp-email-components) includes `amp-form`, `amp-list` and `amp-carousel`. With these, readers can fill in a form, see fresh data or swipe through images inside the email.

Gmail uses the name "dynamic email" for AMP emails. Its [help page](https://support.google.com/mail/answer/9266768?hl=en) describes dynamic email as "a message with interactive content". Its examples are replying to Google Calendar events, filling out questionnaires, browsing catalogs and responding to comments in Google Docs.

### Which email apps support AMP

![Table of which email apps show AMP for Email: Gmail web and apps, Yahoo Mail, Mail.ru, AOL Mail and FairEmail yes; Outlook and Apple Mail no](/blog/fig-dynamic-email-amp-support.webp)

The [amp.dev list of supported clients](https://amp.dev/support/faq/email-support/) names five email apps: AOL Mail, FairEmail, Gmail, Mail.ru and Yahoo Mail. Yahoo's [AMP page for senders](https://senders.yahooinc.com/amp/) says AMP works in Yahoo webmail and the Yahoo Mail apps for iOS and Android.

Google's [supported platforms page](https://developers.google.com/workspace/gmail/ampemail/supported-platforms) lists the browser versions Gmail needs on a computer. They are Chrome 69, Firefox 58, Opera 48 and Safari 10 or newer. The same table lists Microsoft Edge and Internet Explorer as not supported. In those browsers, Gmail shows the HTML version instead. On phones, AMP needs the latest Gmail app for iOS or Android. On Android, the phone also needs Android 5.0 or newer and system WebView version 74 or newer.

![Google developer page titled Supported platforms, with the desktop browser compatibility table for AMP in Gmail](/blog/shots/dynamic-email-gmail-amp-platforms.webp)
Screenshot of developers.google.com, taken 29 November 2026.

### How an AMP email is built

An AMP email is a normal email with one extra part. Emails can carry several versions of the same message, called MIME parts. MIME is the standard that lets one email hold text, HTML and attachments together.

The [amp.dev guide to AMP email structure](https://amp.dev/documentation/guides-and-tutorials/learn/email-spec/amp-email-structure) says to add a part with the type `text/x-amp-html`. It sits next to the usual `text/plain` and `text/html` parts. The guide recommends placing the AMP part before the HTML part, because some email apps only show the last part.

Here is a simplified example of the structure:

```
Content-Type: multipart/alternative; boundary="b1"

--b1
Content-Type: text/plain; charset="UTF-8"

Pick your favourite genre at https://books.example/prefs

--b1
Content-Type: text/x-amp-html; charset="UTF-8"

<!doctype html>
<html ⚡4email>
<head>
  <meta charset="utf-8">
  <script async src="https://cdn.ampproject.org/v0.js"></script>
  <style amp4email-boilerplate>body{visibility:hidden}</style>
</head>
<body>...the interactive form...</body>
</html>

--b1
Content-Type: text/html; charset="UTF-8"

<p><a href="https://books.example/prefs">Pick your favourite genre</a></p>

--b1--
```

### Registering as an AMP sender

Gmail and Yahoo only show AMP from senders they have approved.

Google's [registration page](https://developers.google.com/workspace/gmail/ampemail/register) sets these steps:

1. Meet Google's guidelines. These include SPF, [DKIM](/glossary/dkim) and DMARC on your emails. These three checks prove that an email really comes from your domain. Google also asks for a low rate of spam complaints. The email must also include an HTML or plain-text version with the same content.
2. Send a real, production-quality email with the AMP part from your production servers to `ampforemail.whitelisting@gmail.com`. Send it directly. Google says Gmail removes AMP parts when an email is forwarded.
3. Fill in Google's registration form.

Google says it aims to reply to most requests within 5 business days. You register each sender address once. Each address needs its own registration, even when two addresses share a domain.

![Google developer page titled Register with Google to send dynamic emails, listing the registration steps](/blog/shots/dynamic-email-gmail-amp-register.webp)
Screenshot of developers.google.com, taken 29 November 2026.

Yahoo has its own process. Its page says to send a production-ready email with the AMP part to `ampverification@yahoo.com`, then complete Yahoo's form. If your ESP is already registered with Yahoo and meets the rules, you may not need to register yourself.

### How readers turn dynamic email on or off in Gmail

On a computer, Gmail's help page gives these steps:

1. Click the Settings gear, then **See all settings**.
2. Next to **Dynamic email**, turn **Enable dynamic email** on or off.
3. Click **Save changes**.

The same page says Gmail must be allowed to always display images for dynamic email to work. Dynamic email is on by default. In Google Workspace, an admin can turn it off for a whole company. Google's [admin help page](https://support.google.com/a/answer/9707629) puts the setting under **Apps** > **Google Workspace** > **Gmail** > **User settings** > **Dynamic email**.

## Fallbacks: what readers see when it does not work

Every dynamic email needs a plan for readers whose app or data does not cooperate.

| Problem | What the reader sees without a fallback | Fallback to add |
|---|---|---|
| The first name field is empty | "Hi ," | A default word, such as "Hi there" |
| No purchase history | An empty product block | A bestsellers block for everyone else |
| Images are blocked | A blank box where the timer was | Alt text with the end date, and the date in normal text |
| The app does not animate GIFs | A frozen first frame | A first frame that still makes sense, such as the end date |
| The app does not support AMP | The HTML part | A complete HTML version with a link to the same action on your website |
| The email is forwarded | The HTML part, because Gmail removes AMP on forwarding | The same complete HTML version |

The HTML part is not optional. Outlook and Apple Mail are not on the amp.dev list, so their readers only ever see the HTML part.

## How to test dynamic emails

1. **Make test contacts with messy data.** Include one with no first name, one with a very long name, and one with no purchases.
2. **Preview each version.** Use your sending platform's preview or test-send feature to see the email as each test contact. Check each rule and each fallback.
3. **Send real test emails.** Send to your own Gmail, Outlook, Apple Mail and Yahoo accounts. See our page on [email rendering](/glossary/email-rendering) for what to look for.
4. **Test with images off.** Check that the alt text and the plain-text dates still make sense.
5. **Test AMP in Gmail before you register.** Google's [testing guide](https://developers.google.com/workspace/gmail/ampemail/testing-dynamic-email) says to go to **Settings** > **General** > **Dynamic email**, click **Developer settings**, and add your sending address. Gmail then shows your AMP emails to your own account. Google suggests testing from your production system, so you see any changes your ESP makes.
6. **Open the email again later.** For live content, check that the countdown or price has changed.

## Questions people ask

### Is a dynamic email the same as a personalized email?

Not quite. A personalized email is one that feels made for the reader. Dynamic email is a way to build it: one template, plus data and rules. Live images and AMP are dynamic too, even when they show the same thing to everyone.

### Do dynamic emails work in Outlook?

Dynamic content filled in at send time works in Outlook, because it arrives as normal HTML. Live images work if the reader allows images. AMP does not work in Outlook. Outlook readers see the HTML part.

### Can a dynamic email change after I send it?

Only the live images and AMP parts can. The text and merge tags are fixed once the email leaves your sending platform.

### Does dynamic email affect deliverability?

Not by itself. Google's [sender guidelines](https://support.google.com/a/answer/81126?hl=en) apply to all email from bulk senders, dynamic or not. Bulk senders need SPF, DKIM and DMARC, and a spam rate below 0.30%. The AMP part adds one more step. Gmail and Yahoo only show it from senders they have registered.

### What is "dynamic email" in Gmail settings?

It is Gmail's name for AMP emails. With the setting on, emails from registered senders can show forms, polls and other interactive parts.

## Dynamic email and email verification

Dynamic content depends on clean data. A wrong first name looks careless. A wrong address is worse: the email bounces and never shows any content at all. Google's AMP guidelines also ask for a low rate of spam complaints, which starts with sending only to people who asked for your email.

Before you build segments and rules, run your list through a [bulk email verifier](/bulk-email-verifier). Giggal.ai checks the syntax, the domain's DNS and MX records, catch-all status, and whether each mailbox exists. It does not send an email to do it.
