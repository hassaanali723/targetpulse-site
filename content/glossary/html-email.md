---
title: HTML email
seoTitle: "HTML Email: Meaning, Structure and Templates"
description: What an HTML email is, how it differs from plain text, the multipart MIME structure, how HTML emails and templates are built, and when plain text is better.
slug: html-email
date: 2026-12-01
updated: 2026-12-01
keyword: html email
short: An HTML email is an email written in HTML code, so it can show formatting, colors, images, buttons and layouts. Most HTML emails also carry a plain-text copy of the same message, for email apps and readers that cannot use the HTML.
related: email-rendering, mjml, email-testing, dynamic-email, esp, spam-filter
cta: Verify your list before you send your next HTML email
---

## What is an HTML email?

An HTML email is an email whose content is written in HTML. HTML is the code that web pages use to set out text, links, images and tables. In an email, it lets the sender add headings, colors, fonts, images, buttons and columns.

The other kind is a plain-text email. It holds only text, with no formatting and no images. Links in a plain-text email show as full web addresses.

Newsletters, receipts and marketing emails are usually HTML emails. Email apps such as Gmail and Outlook also write HTML when you add formatting, such as bold text or a link.

## A simple example

Here is the same shipping notice in both forms.

**Plain-text version:**

```
Your order has shipped.

Order 10482 left our warehouse today.
Track your parcel: https://shop.example/track
```

**HTML version, as the reader sees it:** a logo sits at the top, with a bold heading that says "Your order has shipped". Below it are a short line of text and a blue "Track your parcel" button. The web address is hidden behind the button.

Both versions travel inside one email. The reader's email app picks which one to show. The next sections explain how.

The shop, order number and link are examples.

## HTML email vs plain-text email

| | HTML email | Plain-text email |
|---|---|---|
| Formatting | Headings, bold, colors, fonts | None |
| Images | Yes, usually loaded from a web server | No |
| Links | Can sit behind words or buttons | Shown as the full web address |
| Layout | Columns, boxes, buttons | One column of text |
| Looks the same everywhere | No, each email app displays HTML its own way | Yes, close to it |
| Open tracking | Possible, through a tiny hidden image | Not possible |
| Size | Larger | Small |
| Effort to build | Needs code or an email editor | Type and send |

Open tracking is how sending platforms count opens. Mailchimp's [help page on open tracking](https://mailchimp.com/help/about-open-tracking/) says it embeds "a tiny invisible graphic" in HTML emails. It also says open tracking "won't work in plain-text emails", because there is no image to load.

## How an HTML email is sent: the multipart/alternative structure

One email can hold several versions of the same message. The standard that makes this possible is called MIME, short for Multipurpose Internet Mail Extensions. MIME lets one email carry text, HTML and attachments together.

An HTML email usually has the type `multipart/alternative`. This means the email has two or more parts, and each part is a different version of the same content. A typical marketing email has two parts: plain text first, then HTML.

Here is a simplified example of the raw email, the code the email app receives:

```
From: Example Shop <orders@shop.example>
To: maria@example.com
Subject: Your order has shipped
MIME-Version: 1.0
Content-Type: multipart/alternative; boundary="b1"

--b1
Content-Type: text/plain; charset="UTF-8"
Content-Transfer-Encoding: quoted-printable

Your order has shipped.
Track your parcel: https://shop.example/track

--b1
Content-Type: text/html; charset="UTF-8"
Content-Transfer-Encoding: quoted-printable

<!doctype html>
<html lang="en">...the HTML version...</html>

--b1--
```

What each line does:

- **`MIME-Version: 1.0`** says the email uses MIME. [RFC 2045](https://www.rfc-editor.org/rfc/rfc2045.html), the MIME standard, says messages built this way "MUST include" this header.
- **`Content-Type: multipart/alternative`** says the parts are versions of the same message.
- **`boundary="b1"`** names the line that separates the parts. Each part starts with two hyphens and the boundary, `--b1`. The last line adds two more hyphens, `--b1--`, to close the email.
- **`Content-Type: text/plain`** and **`text/html`** say which version each part holds.
- **`Content-Transfer-Encoding: quoted-printable`** is a way to write text safely for email servers. RFC 2045 says quoted-printable lines must be no more than 76 characters long. That is why raw HTML emails often show an `=` sign at the end of lines.

### Why the HTML part comes last

[RFC 2046](https://www.rfc-editor.org/rfc/rfc2046.html) sets the order. It says the parts appear "in an order of increasing faithfulness to the original content". It also says the best choice is "the LAST part" of a type the reader's system supports.

So an email app reads the parts and shows the last one it can display. An app that shows HTML picks the HTML part. A text-only app picks the plain-text part.

![Timeline of how an email app reads a multipart/alternative email: it splits the parts at the boundary lines, plain text comes first, HTML last, and the app shows the last part it can display](/blog/fig-html-email-multipart.webp)

Some emails carry a third part for interactive AMP content, which Gmail and Yahoo Mail can show. Our page on [dynamic email](/glossary/dynamic-email) explains that format.

### How to see the raw code of an email you received

Some email apps let you open the full raw email:

- **Gmail on a computer:** open the email, click the three dots next to Reply, then **Show original**.
- **Apple Mail on a Mac:** open the email, then choose **View** > **Message** > **Raw Source** from the menu bar.

Look for `Content-Type: multipart/alternative` near the top. You will see each part and its boundary lines.

## How HTML emails are built

An HTML email looks like a small web page, but it is built differently. Email apps support less HTML and CSS than web browsers. CSS is the code that sets colors, fonts, spacing and widths. Our page on [email rendering](/glossary/email-rendering) explains how each email app handles the code. It also shows why one email can look different in Outlook, Gmail and Apple Mail.

Because of those differences, email developers follow a few habits:

- **Tables for layout.** Classic Outlook for Windows ignores most modern CSS layout. Tables with fixed widths work almost everywhere, so they hold the columns and boxes.
- **Inline CSS.** Styles are written on each element with a `style` attribute. Some email apps remove CSS from the head of the email, but they keep inline styles.
- **A fixed width of about 600 pixels.** This fits most email app preview panes. MJML, an email framework, also uses 600 pixels as its default width.
- **Common fonts.** Arial, Georgia and similar fonts are on almost every device. A custom web font needs a common font listed after it as a fallback.
- **No scripts or forms.** Interactive parts need a special format such as AMP, which only some email apps support.

To check whether an email app supports a given HTML or CSS feature, search for it on [caniemail.com](https://www.caniemail.com/). It is a public database of email app tests.

### A small HTML email example

Here is a complete, simple HTML email. It is one centered box, 600 pixels wide, with a heading, a line of text and a link.

```
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your order has shipped</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f4f4;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center" style="padding:20px 0;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"
               style="width:100%; max-width:600px; background-color:#ffffff;">
          <tr>
            <td style="padding:24px; font-family:Arial, sans-serif; font-size:16px;
                       line-height:24px; color:#222222;">
              <h1 style="margin:0 0 16px; font-size:22px;">Your order has shipped</h1>
              <p style="margin:0 0 16px;">Order 10482 left our warehouse today.</p>
              <a href="https://shop.example/track" style="color:#0b57d0;">Track your parcel</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
```

What the parts do:

- **The outer table** fills the full width and centers the content. It also carries the gray background.
- **The inner table** is the 600-pixel email box. `width="600"` holds it at 600 pixels in Outlook. `max-width:600px` with `width:100%` lets it shrink on phones in apps that support the CSS.
- **`role="presentation"`** tells screen readers that the table is for layout, not data. The accessibility section below explains why.
- **The `lang="en"` attribute** tells screen readers which language to use.
- **Every style is inline,** on the element it changes.

Writing this by hand gets slow when an email has many columns and buttons. Tools such as [MJML](/glossary/mjml) let you write short tags and produce this kind of HTML for you.

## Images in HTML emails

Images in an email are usually stored on a web server. The HTML has an `<img>` tag with the web address of each image. The email app loads the image when the reader opens the email.

There are three things to plan for:

- **Images may not load.** Some apps block images until the reader allows them. Gmail's [help page on images](https://support.google.com/mail/answer/145919?hl=en) says it shows images by default, but asks first when it thinks a sender or message is suspicious.
- **Alt text replaces a missing image.** Alt text is a short description in the `alt` attribute of the image tag. It shows in place of the image and is read aloud by screen readers.
- **Key words should be live text.** If the offer, the date or the button text exists only inside an image, readers who block images see nothing.

An image can also travel inside the email as an attachment. The HTML then points to it with a `cid:` address, defined in [RFC 2392](https://www.rfc-editor.org/rfc/rfc2392.html). Emails built this way use a `multipart/related` part to hold the HTML and its images together. This makes the email larger, and every reader downloads every image.

### How to write alt text

```
<img src="https://shop.example/img/boots.jpg" width="280"
     alt="Brown leather ankle boots, now $89">

<img src="https://shop.example/img/divider.png" width="600" alt="">
```

The first image carries meaning, so its alt text says what it shows. The second is a decorative line. The W3C's [guide to decorative images](https://www.w3.org/WAI/tutorials/images/decorative/) says to give such images an empty `alt=""`, so screen readers skip them. It also says that leaving out the attribute can make some screen readers read the file name aloud.

## Accessibility in HTML emails

Accessibility means that people with disabilities can read and use the email. Many readers use screen readers, zoom, or high-contrast settings.

| Practice | Why it helps |
|---|---|
| Add `lang="en"` (or the right language) to the `<html>` tag | Screen readers pronounce the text in the right language |
| Add `role="presentation"` to every layout table | Screen readers do not announce rows and columns that only hold the layout |
| Write alt text for meaningful images, and `alt=""` for decorative ones | Readers who cannot see images still get the message |
| Use real headings (`<h1>`, `<h2>`) and paragraphs | Screen reader users can jump between sections |
| Write link text that says where it goes, such as "Track your parcel" | "Click here" means nothing when read alone |
| Keep text contrast at 4.5:1 or more | Low-vision readers can read the text |
| Keep text as text, not inside images | Text can be zoomed, read aloud and translated |

MDN's [page on the presentation role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/presentation_role) says that a table with this role, and its rows and cells, are "not exposed to assistive technologies". Tables nested inside the cells are still exposed. So put `role="presentation"` on each layout table, not only the outer one.

The 4.5:1 figure comes from [WCAG success criterion 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). It asks for a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text. Large text means at least 18 point, or 14 point in bold.

## HTML email file size

Keep the HTML small. Gmail cuts off long emails and shows a "[Message clipped]" link. Google does not publish the size limit. Twilio SendGrid's [support article on clipping](https://support.sendgrid.com/hc/en-us/articles/9298249378075--Message-clipped-Emails-Sent-to-Gmail-Inboxes) says Gmail generally clips an email when its HTML is larger than 102 KB. The figure covers the HTML code, not images loaded from a server. SendGrid also says non-ASCII characters, such as © or é, can make Gmail clip a message.

To keep the size down:

- Remove unused CSS and comments.
- Do not paste HTML from a word processor. It adds a lot of extra code.
- Keep long content, such as full articles, on your website, and link to it.

## HTML email templates

An HTML email template is a ready-made HTML email with the layout and styles in place. You change the text, images and links, and send. Templates save you from building every email from scratch, and keep all your emails looking the same.

You can get a template in four ways:

1. **From your email platform.** Most [email service providers](/glossary/esp) include templates and a drag-and-drop editor. The platform writes the HTML for you.
2. **From an email framework.** MJML, Maizzle and Foundation for Emails publish example templates on their websites.
3. **From a template marketplace.** Check that the template includes a plain-text version and works in Outlook.
4. **By writing your own.** Start from a small base like the example above, then add sections.

A good template has:

- A single-column layout, or columns that stack on phones
- Inline CSS on every element that needs styling
- Alt text on every image
- Live text for the main message and the main button
- A plain-text version with the same content
- An unsubscribe link and your postal address, for marketing emails

## Google's rules that apply to HTML emails

Google's [email sender guidelines](https://support.google.com/a/answer/81126?hl=en) include two rules about HTML:

- "If your messages are in HTML, format them according to HTML standards."
- "Don't use HTML and CSS to hide content in your messages." Google says hidden content "might cause messages to be marked as spam."

The same page says links in the email body "should be visible and easy to understand". A button with clear text meets this rule. A link hidden behind a vague image does not.

## When plain text is the better choice

HTML is not always the right format. Plain text can be the better choice when:

- **The email is one-to-one.** A personal note to a client or a reply to a question reads more naturally as plain text.
- **The reader uses a text-only email app.** Some email programs, such as ones that run in a command-line window, show only plain text.
- **The message is short and has one link.** A sign-in code, a password reset or a short notice does not need a layout.
- **You want nothing to break.** Plain text has no rendering problems in any email app.

Plain text has limits too. You cannot track opens, and every link shows its full web address. If you track clicks, readers see the long tracking address instead of your own link.

Many senders use both. They send an HTML email with a plain-text part, which is what `multipart/alternative` is for. Many email platforms create the plain-text part for you. Read it before you send, because automatic versions can contain odd spacing or long tracking links.

## Questions people ask

### Does every HTML email need a plain-text version?

The MIME standard does not require one. It is still good practice. The plain-text part is what text-only apps show. Google also asks AMP senders to include a similar HTML or plain-text part.

### Are HTML emails more likely to go to spam?

HTML alone does not send an email to spam. Spam filters look at the sender's authentication, reputation and content. Problems in the HTML can count against you, such as hidden text, which Google's guidelines name.

### What is the best width for an HTML email?

Most HTML emails are 600 pixels wide, and MJML uses 600 pixels as its default. Let the email shrink to the screen width on phones.

### Can I send an HTML email from Gmail?

Gmail's compose window creates HTML emails when you use formatting, links or images. It does not offer a box to paste raw HTML code. To send your own HTML code, use an email platform that accepts custom HTML.

### Can a link in an HTML email hide where it goes?

Yes. In HTML, the words or button a reader sees can point to any web address. On a computer, hover over a link to see the real address before you click. Phishing emails use this to hide links to fake sign-in pages.

### How do I test an HTML email before sending it?

Send test emails to your own accounts in several email apps, check the links and images, and preview it on a phone. Our [email testing](/glossary/email-testing) guide covers each kind of test.

## HTML email and email verification

A well-built HTML email still fails if it goes to an address that does not exist. The email bounces, and a high bounce rate can hurt your sender reputation.

Before you send, check your list with a [bulk email verifier](/bulk-email-verifier). Giggal.ai checks the syntax, the domain's DNS and MX records, catch-all status, and whether each mailbox exists. It does this without sending an email.
