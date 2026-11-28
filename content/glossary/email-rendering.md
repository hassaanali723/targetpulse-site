---
title: Email rendering
seoTitle: "Email Rendering: Meaning, Problems and How to Test"
description: What email rendering means, why one email looks different in Outlook, Gmail and Apple Mail, the most common breakages, and how to run an email rendering test.
slug: email-rendering
date: 2026-11-29
updated: 2026-11-29
keyword: email rendering
short: Email rendering is how an email app turns the code of an email into what the reader sees on screen. Each app does this in its own way, so the same email can look different in Outlook, Gmail and Apple Mail.
related: dynamic-email, esp, spam-score, deliverability, spam-filter
cta: Make sure your tested emails reach real inboxes
---

## What is email rendering?

Email rendering is the step where an email app reads the code of an email and draws it on the screen. To render an email means to display it from its code.

Most marketing emails are written in HTML and CSS. HTML is the code that sets out the content: text, images, links and tables. CSS is the code that sets the look: colors, fonts, spacing and widths. The email app reads both and decides what to show.

The problem is that every email app reads HTML and CSS a little differently. Some ignore parts of the CSS. Some change the colors. Some block images. So the same email can look right in one app and broken in another.

## A simple example

Here is one newsletter, opened in four email apps.

1. **Apple Mail on a Mac.** The email looks as designed. It has two columns, a custom font and a dark mode version.
2. **Classic Outlook for Windows.** The two columns sit in the wrong place. The custom font is replaced with a default font. The background image behind the headline is missing.
3. **Gmail in a browser.** The layout holds. The custom font does not load, so Gmail shows the fallback font. The dark mode version does not apply.
4. **Yahoo Mail.** Most of the layout holds. The dark mode version does not apply here either.

The code is the same in all four. The difference comes from how each app renders it. This example matches the support data in the table further down this page.

## Why the same email looks different in each email app

A web browser such as Chrome follows web standards closely. Email apps do not have to. Each one decides which HTML and CSS it accepts, and many remove code for security reasons.

| Email app | How it renders HTML email |
|---|---|
| Classic Outlook for Windows | Uses Microsoft Word's HTML engine, so many CSS features are missing |
| New Outlook for Windows | Microsoft describes it as based on WebView2, with the experience provided by Outlook on the web |
| Gmail | Shows email in a browser or app, but removes some CSS first |
| Apple Mail | Supports every feature in the support table below, in caniemail.com's tests |
| Yahoo Mail | Supports much of the CSS, but changes or drops some rules |

### Classic Outlook for Windows uses Word to render email

Microsoft's [documentation for Outlook 2007](https://learn.microsoft.com/en-us/previous-versions/office/developer/office-2007/aa338201(v=office.12)) says Outlook "uses the HTML parsing and rendering engine from Microsoft Office Word 2007 to display HTML message bodies". Word was built for documents, not web pages.

The same page lists CSS that Word does not support. The list includes `float`, `position`, `background-image`, `max-width` and `min-width`. It also says animated GIF images show only as a still picture. Those properties are the usual tools for page layout on the web. Without them, HTML tables with fixed widths are the main layout tool left in classic Outlook.

### New Outlook for Windows works like Outlook on the web

Microsoft's [overview of the new Outlook for Windows](https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/overview-new-outlook-windows) says it is "a native application, based on WebView2". It also says "the experience is provided by Outlook on the web". WebView2 is Microsoft's component for showing web content inside Windows apps.

The same page says new Outlook "is currently offered as a preview for commercial accounts and is generally available for consumer accounts". So your readers may use either version. Test both.

![Microsoft Learn page titled Overview of the new Outlook for Windows, with the Architecture section that mentions WebView2](/blog/shots/email-rendering-new-outlook-docs.webp)
Screenshot of learn.microsoft.com, taken 29 November 2026.

### Gmail filters CSS before it renders

Gmail runs in a browser or in its own apps, but it does not pass your code through as it is. A `<style>` block is the part of an email that holds CSS rules in one place. The head is the hidden top part of the HTML, before the body. A media query is a CSS rule that applies only on some screens, such as phones. Google's [CSS support page for Gmail](https://developers.google.com/workspace/gmail/design/css) sets these limits:

- Gmail reads `<style>` blocks only from the head. It removes `<style>` blocks placed in the body.
- All `<style>` blocks together can hold at most 16,384 characters. If a block goes over that limit, Gmail drops it and every block after it.
- Some people add a non-Google address to the Gmail app, such as a work Microsoft Exchange account. For these accounts, Gmail removes `<style>` blocks and media queries. Only CSS written on each element works.

Gmail also cuts long emails. Email platforms such as Twilio SendGrid say Gmail generally clips an email when its HTML is larger than 102 KB. This figure comes from email platforms, not from a Google help page. SendGrid's [support article](https://support.sendgrid.com/hc/en-us/articles/9298249378075--Message-clipped-Emails-Sent-to-Gmail-Inboxes) says the reader then sees "[Message clipped] View entire message" and must click to see the rest.

## Common email rendering problems

The table below lists common rendering problems. The support facts come from [caniemail.com](https://www.caniemail.com/), a public database of email app tests, and from Microsoft and Google help pages.

| Problem | Where it happens | What the reader sees | How to avoid it |
|---|---|---|---|
| Layout breaks | Classic Outlook for Windows | Columns in the wrong place, widths ignored | Build the layout with HTML tables and fixed widths |
| Styles are ignored | Gmail, when `<style>` is in the body or over 16,384 characters | Plain text formatting, wrong colors | Put CSS inline on each element, and keep the head CSS small |
| Custom font is missing | Gmail, Yahoo Mail, most Outlook versions | A default font instead of yours | List a fallback font stack, such as `font-family: 'Brand Font', Arial, sans-serif;` |
| Dark mode looks wrong | Apps that recolor emails, or ignore your dark mode CSS | Dark logo on a dark background, unreadable text | Test both modes, and use logos that work on light and dark |
| Images do not show | Outlook blocks automatic picture downloads by default | Empty boxes, missing buttons, no message | Write alt text, and keep key text and buttons in HTML |
| Background image is missing | Classic Outlook for Windows | Text on a plain background | Set a background color too, or use VML, an older Microsoft drawing code that classic Outlook reads |
| Email is cut off | Gmail, when the HTML is over about 102 KB | "[Message clipped]" and a link | Remove unused code and very long sections |
| Animation does not play | Outlook for Windows | Only the first frame of a GIF | Put the key message in the first frame |
| Too wide on a phone | Apps without media query support | Readers must scroll sideways | Use one column, or let columns stack, and test on a phone |

![Table of CSS support in Gmail web, classic Outlook, Apple Mail and Yahoo web for style blocks, media queries, web fonts, dark mode, background images and flexbox](/blog/fig-email-rendering-support.webp)

### Dark mode

Dark mode is a setting that shows dark backgrounds with light text. Email apps handle it in different ways.

Some apps let your email choose its own dark colors, through a CSS rule called `prefers-color-scheme`. caniemail.com shows that Apple Mail and the Outlook apps for Mac, iOS and Android support it, as does Outlook.com. Its latest tests show no support in Gmail, Yahoo Mail or classic Outlook for Windows.

caniemail.com also notes that Outlook.com adds its own attributes, such as `data-ogsc`, to an email shown in dark mode. That means the app is changing your colors itself.

![caniemail.com page for the prefers-color-scheme media query, showing 41.86% estimated support and results for Apple Mail, Gmail and Outlook](/blog/shots/email-rendering-caniemail-dark-mode.webp)
Screenshot of caniemail.com, taken 29 November 2026.

### Images turned off

Microsoft's [support page](https://support.microsoft.com/en-us/office/block-or-unblock-automatic-picture-downloads-in-email-messages-15e08854-6808-49b1-9a0a-50b81f2d617a) says Outlook "is configured by default to block automatic picture downloads from the Internet". Gmail's [help page on images](https://support.google.com/mail/answer/145919?hl=en) says Gmail shows images by default, but asks first for suspicious messages.

An email built as one large image shows nothing when images are off. Alt text is the short description inside the image code. It shows in place of the image, so write one for every image that carries meaning. This matters most for [dynamic emails](/glossary/dynamic-email) with live images, such as countdown timers.

### Fonts

Web fonts are fonts loaded from the internet with a CSS rule called `@font-face`. caniemail.com estimates their support at about 24% across the email apps it tests. Apple Mail supports them. Gmail and Yahoo Mail do not. For classic Outlook for Windows, caniemail.com notes that remote fonts are ignored.

So always end your font list with a common font, such as Arial or Georgia. The reader then sees a font you chose, not the app's own default.

Classic Outlook has one more problem. caniemail.com notes that Outlook 2007 to 2016 for Windows can skip your font list when you use `@font-face`. It then shows Times New Roman instead. Send a test to classic Outlook whenever you use a web font.

## How to run an email rendering test

An email rendering test is a check of how one email looks in many email apps before you send it to your list.

![Timeline of how to run an email rendering test: check the code, preview, send tests, check hard cases, fix and resend](/blog/fig-email-rendering-test-steps.webp)

1. **Check your code against support data.** Look up each CSS feature you use on caniemail.com. If an app you care about does not support it, plan a fallback.
2. **Run a preview.** Preview services build screenshots of your email in many email apps at once. Litmus and Mailgun Inspect are two examples of this kind of service. Many [email service providers](/glossary/esp) also have a built-in preview.
3. **Send real test emails.** Send the email to your own accounts in Gmail, Outlook and Yahoo, and open it in Apple Mail. Open each one on a computer and on a phone. Real sends also show changes your sending platform makes, such as rewritten links.
4. **Check the hard cases.** Turn images off. Switch to dark mode. Open the email on a small phone screen. Forward it to yourself.
5. **Fix and test again.** Change the code, then repeat the tests that failed.

### Email rendering checklist

Use this list before every campaign:

- The layout holds in classic Outlook for Windows and in new Outlook
- CSS needed for the layout is inline, not only in a `<style>` block
- The HTML is under about 102 KB, so Gmail does not clip it
- Every image that carries meaning has alt text
- The main message and the main button are live HTML text, not part of an image
- The font list ends with a common font such as Arial
- The logo and text are readable in dark mode
- The email reads well on a phone, without sideways scrolling
- Animated GIFs make sense on their first frame
- There is a plain-text version of the email
- All links work and go to the right pages

## Questions people ask

### Why does my email look different in Outlook than in Gmail?

Classic Outlook for Windows renders email with Microsoft Word's engine. Word does not support many CSS layout features. Gmail renders in a browser or app, but first removes some CSS. The two apps start from the same code but follow different rules.

### Does new Outlook still use Word to render email?

Microsoft describes new Outlook for Windows as based on WebView2, with the experience provided by Outlook on the web. It does not describe the Word engine as part of new Outlook. Classic Outlook is still in use, so test both.

### How can I render an email for free?

Send test emails to free accounts at Gmail, Outlook.com and Yahoo Mail, and open them on a computer and a phone. Use caniemail.com to check which code each app supports. Paid preview services save time when you need many apps at once.

### Does rendering affect deliverability?

Rendering happens after the email arrives, so it does not decide inbox or spam on its own. But a broken email can lead readers to delete it or mark it as spam. Spam complaints do affect [deliverability](/glossary/deliverability).

## Email rendering and email verification

A rendering test shows how your email looks in an inbox. It cannot show whether the email reaches that inbox. If an address on your list does not exist, the email bounces and nobody sees your design.

Before a campaign, run your list through a [bulk email verifier](/bulk-email-verifier). Giggal.ai checks the syntax, the domain's DNS and MX records, catch-all status, and whether each mailbox exists. It does this without sending an email.
