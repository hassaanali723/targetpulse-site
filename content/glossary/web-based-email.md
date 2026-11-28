---
title: Web-based email
seoTitle: "Web-Based Email (Webmail): Meaning and Providers"
description: What web-based email (webmail) is, how it differs from an email app with IMAP or POP3, the main webmail providers, their free storage, and safety tips.
slug: web-based-email
date: 2026-11-29
updated: 2026-11-29
keyword: web based email
short: Web-based email, or webmail, is email you read and send in a web browser. Your messages stay on the provider's servers, so you can sign in from any computer or phone with no email app installed.
related: smtp, mx-record, email-spoofing, email-alias, burner-email
cta: Check if an email address can receive mail before you send
---

## What is web-based email?

Web-based email is email you use inside a web browser, such as Chrome, Safari, Edge or Firefox. It is also called webmail. Gmail, Outlook.com and Yahoo Mail are the best-known examples.

You do not install anything. You go to the provider's website, sign in, and your inbox appears. Your emails are stored on the provider's servers, not on your computer. A server is a computer that runs all the time and stores or delivers data for other computers.

Because the mail stays on the server, you can sign in from any device. You see the same inbox, folders and sent mail on your laptop, a work computer or a phone browser.

## A simple example of webmail

Here is how one person uses web-based email in a normal day.

1. **Maria checks email at home.** She opens a browser on her laptop and goes to mail.google.com. She signs in and reads a message from her landlord.
2. **She replies.** She types a reply and clicks Send. The reply is saved in her Sent folder on Google's servers.
3. **She uses a library computer later.** Her laptop is at home. She opens a browser at the library and signs in to Gmail.
4. **Everything is there.** She sees the landlord's message and her reply. Nothing was copied to the library computer.
5. **She signs out.** She clicks her profile picture and signs out, so the next person cannot open her inbox.

That is the main point of webmail. The inbox lives online, and a browser is the only tool you need.

![Gmail product page with the Sign in and Create an account buttons](/blog/shots/web-based-email-gmail-home.webp)
Screenshot of google.com/gmail/about, taken 29 November 2026.

## How web-based email works

Three systems work together when you use webmail.

1. **The mail server stores your mailbox.** It receives email sent to your address and keeps it in folders.
2. **The web server builds the page you see.** When you open your inbox, it reads your mailbox and turns it into a web page.
3. **Your browser shows the page.** It sends your clicks back to the web server, such as "open this email" or "send this reply".

When you click Send, the provider's mail server delivers your email to the other person's mail server. Servers use a standard called [SMTP](/glossary/smtp) for this step. It is the same for webmail and for email apps.

The connection between your browser and the provider should be encrypted. Look for an address that starts with https:// and a lock icon in the address bar. All the large providers use encrypted connections.

## Web-based email vs an email app

An email app, also called an email client, is a program you install. Examples are Microsoft Outlook for Windows, Apple Mail and Mozilla Thunderbird. Phone apps such as the Gmail app also count.

An app does not store your mail by itself. It connects to your provider's mail server with one of two standards.

- **IMAP** keeps your mail on the server and copies it to the app. Read an email on your phone, and it shows as read on your laptop too. [RFC 9051](https://www.rfc-editor.org/rfc/rfc9051.html) says IMAP lets a client "access and manipulate electronic mail messages on a server".
- **POP3** downloads your mail to the device that collects it. [RFC 1939](https://www.rfc-editor.org/rfc/rfc1939) defines it. Folders and read status do not sync between devices.

Webmail skips this setup. The provider's own website is the client.

![Table comparing webmail, an email app with IMAP and an email app with POP3: where you read mail, where mail is kept, folder sync, setup and offline use](/blog/fig-web-based-email-vs-apps.webp)

You can use both at the same time. Most people read Gmail in a browser at work and in the Gmail app on their phone. Both show the same mailbox, because the mail stays on Google's servers.

## Web-based email providers

These are the main free web-based email providers. The storage figures come from each provider's own help or product page, checked on 29 November 2026. Storage is the space for your emails and attachments. GB means gigabyte.

| Provider | Web address | Free storage | Notes from the provider |
|---|---|---|---|
| Gmail | mail.google.com | Up to 15 GB, shared with Google Drive and Google Photos | New accounts from 9 March 2026 get 5 GB. Verifying a phone number adds 10 GB. |
| Outlook.com | outlook.com | 15 GB of email storage | Separate from the 5 GB of free Microsoft cloud storage. If either one is full, you cannot send or receive email. |
| Yahoo Mail | mail.yahoo.com | 20 GB in the United States | Yahoo says its figures are for the US. Check your own account in other countries. |
| Proton Mail | proton.me/mail | Up to 1 GB of mail storage | Starts at 500 MB. Completing the get-started steps raises it to 1 GB. One address on the free plan. |
| iCloud Mail | icloud.com/mail | 5 GB, shared with backups, Photos and iCloud Drive | When storage is full, you cannot send or receive iCloud Mail. |
| Zoho Mail | mail.zoho.com | 5 GB per user, up to 5 users | Includes custom email for one domain. IMAP, POP and ActiveSync are not included. Offered only in some regions. |
| GMX | gmx.com | 65 GB | GMX says this is about 500,000 emails. |

Sources: [Google One Help](https://support.google.com/googleone/answer/9312312?hl=en), [Microsoft Support](https://support.microsoft.com/en-us/outlook/storage-limits-in-outlook-com), [Yahoo Help](https://help.yahoo.com/kb/SLN37064.html), [Proton Support](https://proton.me/support/proton-plans), [Apple Support](https://support.apple.com/en-us/102198), [Zoho Mail pricing](https://www.zoho.com/mail/zohomail-pricing.html), [GMX Mail](https://www.gmx.com/mail/).

There are many other webmail services, such as Tuta, Fastmail and mail.com. Providers change their free plans often, so check the provider's own page before you choose.

Your internet provider or your employer may also give you webmail. Work accounts on Google Workspace or Microsoft 365 use the same Gmail and Outlook websites, with your company's domain after the @.

## Webmail from your web hosting company

If you own a domain, such as yourshop.example, your web host may run your email. Many hosts give you webmail through software they install on their own servers. You do not need Gmail or Outlook for this.

- **Roundcube** is free, open-source webmail software. Its website calls it a "browser-based multilingual IMAP client". It reads your mailbox over IMAP and shows it in the browser.
- **Horde Groupware Webmail Edition** describes itself as "a free, enterprise ready, browser based communication suite".
- **cPanel** is a control panel many hosts use to manage websites. In its **Email Accounts** page, the **Check Email** option opens the account in webmail. cPanel's [port list](https://docs.cpanel.net/knowledge-base/general-systems-administration/how-to-configure-your-firewall-for-cpanel-services/) shows webmail on port 2095 and secure webmail on port 2096. A port is a numbered door on a server for one service.

![Roundcube homepage describing it as a browser-based multilingual IMAP client, with a download button](/blog/shots/web-based-email-roundcube-home.webp)
Screenshot of roundcube.net, taken 29 November 2026.

Your host's help pages give the exact web address for your webmail. Ask your host if you cannot find it.

## Why an email looks different in each webmail

Each webmail service displays HTML email in its own way. HTML is the code that gives an email its layout, colors and images. Gmail, Outlook.com and Yahoo Mail each support a different set of that code. So one newsletter can look right in Gmail and broken in Outlook.com.

Your own settings change it too. In Gmail, you can turn on **Ask before displaying external images** in [Settings](https://support.google.com/mail/answer/145919?hl=en). Images then stay hidden until you click **Display images below**. Senders test their emails in several webmail services before a campaign for these reasons. Our page on [email rendering](/glossary/email-rendering) explains how that testing works.

## Pros and cons of web-based email

**Pros:**

- **Works anywhere.** Any device with a browser and an internet connection can open your inbox.
- **No setup.** You do not type in server names, ports or passwords for IMAP or SMTP.
- **Nothing to back up on your computer.** If your laptop breaks, your mail is still on the server.
- **Updates happen for you.** The provider updates the website. You do not install new versions.
- **Free plans exist.** All the providers in the table have a free plan.

**Cons:**

- **You need an internet connection.** Most webmail does not work offline. An app with IMAP keeps a copy of recent mail.
- **Storage is limited.** On Outlook.com and iCloud Mail, a full account cannot send or receive email.
- **The provider holds your data.** Your email lives on a company's servers, under its rules.
- **Free plans may show ads.** Some free webmail services show ads in the inbox.
- **Harder to manage many accounts.** An app can show several mailboxes in one window. With webmail, you often switch between browser tabs.

## How to use webmail safely

Webmail accounts are a common target for scams, because one password opens all your mail. These steps keep your account safe.

1. **Turn on two-step verification.** This asks for a second proof after your password, such as a code on your phone. Every large provider offers it in its security settings.
2. **Check the address bar before you sign in.** Fake sign-in pages copy the look of Gmail or Outlook. The real page uses the provider's own domain and https://.
3. **Do not click sign-in links in emails.** Type the provider's address yourself, or use a saved bookmark.
4. **Sign out on shared computers.** Do not let the browser save your password on a library or hotel computer.
5. **Check the sender's address as well as the name.** A fake email can show any name. See our page on [email spoofing](/glossary/email-spoofing) for how that works.
6. **Use a different password for your email.** If another site leaks your password, your inbox stays safe.

## Web-based email and email verification

Addresses at large webmail providers are personal addresses. Lists of these domains are often called free email providers. You can look up common ones on our [free email providers](/free-email-providers) page.

A webmail address can still stop working. People close accounts or stop using them. An address that no longer exists bounces when you email it.

An email verifier checks an address before you send. Giggal.ai checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. You can try one address for free with the [email checker](/email-checker), with no sign-up.

## Questions people ask

### What is webmail?

Webmail is email you read and send in a web browser instead of an installed app. Gmail, Outlook.com and Yahoo Mail are webmail services. Web hosts also offer webmail through software such as Roundcube.

### Is Gmail a web-based email?

Yes. Gmail works in any browser at mail.google.com. Google also makes a Gmail app for phones. Both show the same mailbox, because your mail is stored on Google's servers.

### What is the difference between webmail and an email client?

Webmail runs in a browser and needs no setup. An email client is an installed app, such as Outlook for Windows or Apple Mail. It connects to your mailbox with IMAP or POP3. You can use both for the same account.

### Can I use webmail without internet?

Usually not. Webmail loads your mailbox from the provider's servers each time. If you need to read mail offline, use an email app with IMAP. It keeps a copy of your mail on the device.

### Is web-based email free?

Most large providers have a free plan with limited storage. Paid plans add more storage, custom domains and support. Business webmail, such as Google Workspace or Microsoft 365, is paid per user.
