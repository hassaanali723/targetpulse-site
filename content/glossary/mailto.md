---
title: Mailto
seoTitle: "Mailto Link: Syntax, Subject, Body and HTML Examples"
description: What a mailto link is, the full syntax from RFC 6068, HTML examples with subject, body, cc and bcc, how to encode spaces and line breaks, and safer options.
slug: mailto
date: 2026-11-29
updated: 2026-11-29
keyword: mailto link
short: Mailto is a type of web link that opens a new email instead of a web page. A mailto link can fill in the recipient, the subject line and the message text, and the visitor then sends the email from their own mail app.
related: web-based-email, spam-trap, undisclosed-recipients, valid-email, email-alias
cta: Check that the address in your mailto link can receive mail
---

## What is mailto?

Mailto is a type of web link that opens a new email instead of a web page. When a visitor clicks a mailto link, their mail app opens a new message with the address already filled in.

A few words first. A **link** on a web page has an address, called a URL. Most URLs start with `https:`, which tells the browser to load a web page. A mailto link starts with `mailto:` instead. That first word is called the **scheme**. It tells the browser to hand the link to a mail app.

A **mail app** is a program for reading and writing email, such as Outlook, Apple Mail or Thunderbird. People who read email in a browser, such as Gmail on the web, use [webmail](/glossary/web-based-email) instead. This difference affects what happens when a visitor clicks a mailto link.

The rules for mailto links are in RFC 6068 ([RFC 6068](https://www.rfc-editor.org/rfc/rfc6068)). An RFC is a public technical standard for the internet.

## A simple mailto link example

This is the shortest mailto link in HTML:

```html
<a href="mailto:support@shop.example">Email our support team</a>
```

On the page, the visitor sees the words "Email our support team". When they click, a new email opens, addressed to support@shop.example. Nothing is sent until the visitor clicks Send in their mail app.

That last point is part of the standard. RFC 6068 says the mail app creates a message, and "the user can edit the message, send the message unedited, or choose not to send the message".

## The mailto syntax

A mailto link has up to three parts:

```
mailto:to-address?field=value&field=value
```

1. **`mailto:`** The scheme. It is always first.
2. **The address.** One or more recipient addresses, separated by commas.
3. **The fields.** Optional. They start after a `?`. Each field is a name, an `=` and a value. Fields are separated by `&`.

A link cannot contain spaces or some symbols. They must be written as a `%` sign and a two-character code. This is called URL encoding, or percent-encoding. For example, `%20` stands for a space. The full list is in the encoding section below.

![A mailto link split into its parts: the mailto scheme, the recipient address, the question mark, the subject field, the ampersand and the body field](/blog/fig-mailto-link-parts.webp)

### Mailto parameters

| Field | What it fills in | Example |
|---|---|---|
| (address after `mailto:`) | The To field | `mailto:sales@shop.example` |
| `to` | More To addresses | `mailto:?to=sales@shop.example` |
| `cc` | The Cc field (a visible copy) | `?cc=manager@shop.example` |
| `bcc` | The Bcc field (a hidden copy) | `?bcc=archive@shop.example` |
| `subject` | The subject line | `?subject=Order%20question` |
| `body` | The message text | `?body=Hello%20team` |

Field names do not care about capital letters. Values do (RFC 6068, section 2).

You can put an address after `mailto:` or in a `to` field, or both. RFC 6068 says the mixed form, such as `mailto:sales@shop.example?to=billing@shop.example`, is not recommended. Some mail apps ignore the `to` field. Put all addresses after `mailto:`, separated by commas.

A header field is a labelled line at the top of an email, such as To, Subject or Date. The standard allows other header fields in a mailto link too, such as `In-Reply-To`. But mail apps do not have to use them. RFC 6068 says only a small set, "such as Subject and Keywords, as well as Body", are believed to be safe and useful in general (section 4). Fields like From and Date in a mailto link "MUST be ignored".

## Mailto examples in HTML

### Mailto with a subject

```html
<a href="mailto:support@shop.example?subject=Question%20about%20my%20order">
  Email support about an order
</a>
```

The `%20` stands for a space. The subject line becomes "Question about my order".

### Mailto with a subject and body

```html
<a href="mailto:support@shop.example?subject=Order%20question&amp;body=Hello%2C%0D%0A%0D%0AMy%20order%20number%20is%3A%20">
  Email support about an order
</a>
```

The message text becomes:

```email
Hello,

My order number is: 
```

Two things to notice. `%0D%0A` is a line break. And the `&` between the fields is written as `&amp;` inside HTML. RFC 6068 asks for this, because `&` has its own meaning in HTML.

### Mailto with multiple recipients

```html
<a href="mailto:sales@shop.example,billing@shop.example">Email sales and billing</a>
```

Separate the addresses with a comma and no space.

### Mailto with cc and bcc

```html
<a href="mailto:sales@shop.example?cc=manager@shop.example&amp;bcc=archive@shop.example&amp;subject=Quote%20request">
  Request a quote
</a>
```

A Bcc address is hidden from the other recipients of the email. It is not hidden on your web page. Anyone who views the page source can read it.

### An empty mailto link

```html
<a href="mailto:?subject=Article%20you%20might%20like&amp;body=https%3A%2F%2Fshop.example%2Fguide">
  Share this guide by email
</a>
```

With no address, the visitor chooses the recipient. This is a common "share by email" link.

## How to encode spaces, line breaks and special characters

This table lists the characters to encode in a mailto link, and how to write each one.

| Character | Write it as | Rule from RFC 6068 |
|---|---|---|
| Space | `%20` | All spaces SHOULD be encoded as `%20`, not `+` |
| Line break | `%0D%0A` | Line breaks in the body MUST be `%0D%0A` |
| `?` inside a value | `%3F` | Reserved, because it starts the fields |
| `=` inside a value | `%3D` | Reserved, because it joins a name and value |
| `&` inside a value | `%26` | Reserved, because it separates fields |
| `#` | `%23` | MUST be escaped inside values |
| `%` | `%25` | Used for encoding itself |
| `+` | `%2B` (optional) | Avoids confusion with the old "+ means space" habit |
| Letters such as é or ü | UTF-8 bytes, such as `%C3%A9` | Encode as UTF-8, then percent-encode each byte |

The rules are in sections 2 and 5 of RFC 6068.

Why not `+` for spaces? Some tools write a space as `+`. RFC 6068 explains the problem: a `+` that means a space cannot be told apart from a real `+`. And real addresses often contain one, such as `bill+ietf@example.org`.

If you build links in JavaScript, `encodeURIComponent` does the encoding for you. Use `\r\n` for line breaks:

```js
const subject = 'Order question';
const body = 'Hello,\r\n\r\nMy order number is: ';
const href = 'mailto:support@shop.example'
  + '?subject=' + encodeURIComponent(subject)
  + '&body=' + encodeURIComponent(body);
// mailto:support@shop.example?subject=Order%20question&body=Hello%2C%0D%0A%0D%0AMy%20order%20number%20is%3A%20
```

This code sets the link from a script, so the `&` stays a plain `&` here. The `&amp;` form is only for links written directly in HTML.

## What a mailto link cannot do

- **No attachments.** There is no field for files. The body is only "the first text/plain body part of the message" (RFC 6068, section 2).
- **No HTML formatting.** The body is plain text. Bold text, colours and images are not possible.
- **No sending by itself.** The visitor always sees the message first and decides whether to send it.
- **No variables.** RFC 6068 says it is "impossible to create a 'mailto' URI that includes a user's email address in the message body". The link is the same for every visitor.
- **No record for you.** The email goes from the visitor's own account. Your website does not know whether they sent it.

## What happens when the visitor has no mail app or uses webmail

A mailto link opens whatever app the visitor's computer or phone has set as the default for email. That causes three common problems:

- **The default app is not the one they use.** Many people read email in Gmail or Outlook in a browser. The computer still opens a desktop mail app, which may have no account in it.
- **Nothing seems to happen.** On some setups, no app is linked to mailto at all.
- **A work computer opens the wrong account.** The link opens the work mail app, but the visitor wanted to write from a personal address.

So always show the address as plain text next to the link, or use the address itself as the link text. Then visitors can copy it into whatever email service they use.

## How to make Gmail or Outlook open mailto links

These steps are for the visitor's own device.

### Gmail in Google Chrome

Gmail can ask Chrome to handle email links. Chrome calls this permission "Protocol handlers", and describes it as letting sites "handle tasks when you select certain links, like create a message in your email client" ([Google](https://support.google.com/chrome/answer/114662)).

1. Open Gmail in Chrome.
2. If Chrome asks whether Gmail may open email links, allow it.
3. To check or change it later, open Chrome's three-dot menu, then Settings, then Privacy and security, then Site settings, and find Protocol handlers. You can also type `chrome://settings/handlers` in the address bar ([Chrome for Developers](https://developer.chrome.com/blog/getting-gmail-to-handle-all-mailto-links-with-registerprotocolhandler/)).

### Windows (Outlook or another mail app)

1. Open Settings, then Apps, then Default apps.
2. In the search box, type `mailto`.
3. Select the result and choose the app you want, such as Outlook ([Microsoft](https://support.microsoft.com/en-us/windows/change-default-apps-in-windows-e5d82cad-17d1-c53b-3505-f10a32e1894d)).

### Mac

1. Open the Mail app. Apple says Mail must be set up with an email account first. You can remove the account later.
2. From the Mail menu, choose Settings (or Preferences).
3. Click General, then choose your app from the "Default email reader" menu ([Apple](https://support.apple.com/en-us/102362)).

Apple notes that you can pick a web browser here for webmail. But the browser "might not open webmail automatically when you click email links".

### iPhone and iPad

1. Open Settings, then tap Apps.
2. Tap Default Apps at the top of the list.
3. Tap Email and choose the app you want.

Apple says this choice sets the app used when you open links to send email ([Apple](https://support.apple.com/en-us/121430)). The app you choose must support this setting.

## Mailto link or contact form?

| | Mailto link | Contact form |
|---|---|---|
| What the visitor needs | A mail app or webmail set up on their device | Only the web page |
| Where the message is written | In the visitor's own mail app | On your website |
| Your address on the page | Visible in the page code | Hidden on your server |
| Copy of the message for the visitor | Yes, in their Sent folder | Only if the form sends one |
| Attachments | No, unless the visitor adds them in their mail app | Only if the form has an upload field |
| Spam risk | Address harvesting | Form spam, so it needs its own protection |

Many sites use both. They show a contact form, and they also show the address as text for people who prefer email.

## How to test a mailto link

1. Publish the page, or open it in your browser.
2. Click the link on a computer and on a phone.
3. Check that the To, Cc, Bcc, Subject and Body fields hold the right text.
4. Check that spaces, commas and line breaks look right, with no `%20` or `+` left in the text.
5. Send the test email and check that it arrives.

## Mailto links and spam harvesting

Spammers run programs that read web pages and copy every email address they find. This is called address harvesting. A mailto link puts the address in the page code, where these programs look first.

RFC 6068 warns about this directly: "'mailto' URIs on public Web pages expose mail addresses for harvesting". It adds that this "applies to all mail addresses" in the link, including Bcc addresses (section 7). Harvested addresses are then used to send spam. Anti-spam groups know this. They hide addresses on web pages on purpose, to catch senders who use harvested lists. These addresses are called [spam traps](/glossary/spam-trap).

Safer options:

- **A contact form.** The address stays on your server. The visitor never sees it. Add spam protection to the form itself.
- **A [role address](/role-account-checker).** Publish an address such as support@ rather than a person's own address. You can filter it or replace it without changing anyone's inbox.
- **A separate address for the website.** If it starts to get spam, you can retire it.

Some sites hide the address with JavaScript or write it as "support at shop dot example". This makes copying harder for real visitors too.

## Accessible mailto link text

The words you click on are the link text. They should say what the link does. WCAG 2.2, the main web accessibility standard, requires that "the purpose of each link can be determined from the link text alone" or from the text around it. This is success criterion 2.4.4, at Level A ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)).

MDN, Mozilla's developer documentation, adds that links which open an app unexpectedly can confuse people who use screen readers. It suggests saying what will happen ([MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a)).

| Link text | Problem | Better |
|---|---|---|
| Click here | Says nothing about where it goes | Email our support team |
| Contact | Visitors expect a contact page | Email support@shop.example |
| A mail icon with no text | Screen readers may read nothing useful | Add text, or `aria-label="Email support"` |

Showing the address as the link text is often the clearest choice. It tells visitors that an email will open, and it lets them copy the address.

## Mailto in email headers: List-Unsubscribe

Mailto links are also used inside emails, in the List-Unsubscribe header. This header tells mail apps how to unsubscribe from a mailing list. RFC 2369 gives examples such as `<mailto:list@host.com?subject=unsubscribe>` ([RFC 2369](https://www.rfc-editor.org/rfc/rfc2369)).

For one-click unsubscribe, a mailto address is not enough. RFC 8058 says the header "MUST contain one HTTPS URI", and it may also contain a mailto ([RFC 8058](https://www.rfc-editor.org/rfc/rfc8058)). Gmail requires one-click unsubscribe for marketing mail from senders of more than 5,000 messages a day to Gmail accounts ([Google](https://support.google.com/a/answer/81126)).

An example header with both:

```
List-Unsubscribe: <mailto:unsubscribe@news.shop.example?subject=unsubscribe>, <https://shop.example/unsubscribe?id=8f2a91>
List-Unsubscribe-Post: List-Unsubscribe=One-Click
```

## Mailto links and email verification

A mailto link is only useful if the address in it works. If the mailbox was deleted, every visitor who writes to you gets a bounce message. You will not see those emails, so you may not notice the problem.

Check the address in each mailto link when you publish the page, and again when staff or mailboxes change. The free [email checker](/email-checker) on Giggal.ai checks one address for syntax, the domain's DNS and MX records, catch-all status and whether the mailbox exists. It does not send an email. DNS is the internet's address book for domain names. An MX record names the server that receives a domain's email. A catch-all domain accepts mail for any address, even ones that do not exist.

## Questions people ask

### What does mailto mean?

Mailto is the start of a link that opens a new email. "mailto:sales@shop.example" means "write an email to sales@shop.example".

### How do I add a subject to a mailto link?

Add `?subject=` after the address, then the subject with spaces written as `%20`. Example: `mailto:sales@shop.example?subject=Price%20question`.

### How do I add a line break in a mailto body?

Use `%0D%0A` for each line break. Use it twice for an empty line between paragraphs.

### Can a mailto link include an attachment?

No. RFC 6068 has no field for files. Ask people to attach the file themselves, or use an upload form.

### Why does my mailto link not open Gmail?

The computer sends mailto links to its default mail app. If you use Gmail in a browser, set Gmail as the handler in Chrome, or change the default app in Windows or macOS settings.

### Is it safe to put my email address in a mailto link?

The address becomes public, and harvesting programs will find it. Use a role address you can filter, or a contact form, if spam is a concern.
