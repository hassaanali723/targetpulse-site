---
title: Email integration
seoTitle: "Email Integration: How It Works, Examples, Security"
description: What email integration is, how apps connect to Gmail and Outlook with IMAP, OAuth, APIs, webhooks and Zapier, examples, and how to revoke an app's access.
slug: email-integration
date: 2026-12-01
updated: 2026-12-01
keyword: email integration
short: Email integration means connecting an email account or email service to other software, such as a CRM, help desk or calendar. The connected app can then read, send or log emails for you, within the permissions you give it.
related: smtp, inbound-email, email-alias, web-based-email, esp, email-otp
cta: Check new addresses before they enter your CRM
---

## What is email integration?

Email integration means connecting an email account or email service to another piece of software. Once connected, the two can share data. Your CRM can save the emails you send to a client. Your help desk can turn support emails into tickets. A form on your website can add a new lead and send a welcome email.

A few words first. A CRM, or customer relationship management system, is a database of your customers, deals and conversations. A help desk is software that support teams use to answer customer messages. An app, in this page, means any software you connect to your email.

There are two sides to most integrations:

- **Mailbox integration** connects a person's own inbox, such as Gmail or Outlook, to another app.
- **Service integration** connects a sending service, such as a newsletter tool or a transactional email service, to your website, store or CRM.

## A simple example

Here is a common email integration in a small sales team.

1. **Daniel uses Gmail at work.** He also keeps his client records in a CRM.
2. **He clicks Connect inbox in the CRM.** A Google sign-in page opens in a new window.
3. **Google shows what the CRM is asking for.** The page lists the permissions, such as reading and sending email.
4. **Daniel clicks Allow.** He never types his Gmail password into the CRM.
5. **The CRM starts logging emails.** When he writes to a client, a copy appears on that client's record.
6. **He stops using the CRM a year later.** He removes its access in his Google Account settings. The CRM can no longer read or send his email.

The names are examples only.

## What people connect email to

| Software | What the integration does |
|---|---|
| **CRM** | Saves emails to customer records and sends emails from the CRM. HubSpot, for example, says you can connect Gmail, Microsoft Outlook, Microsoft Exchange or other accounts using IMAP. |
| **Help desk** | Turns emails sent to an address such as support@ into tickets, and sends replies from that address. |
| **Calendar** | Reads meeting invitations and adds events, or sends booking confirmations. |
| **Forms and sign-up pages** | Adds a new contact to a list or CRM, then triggers a welcome or confirmation email. |
| **Online store** | Sends receipts, shipping updates and abandoned cart reminders through an email service. |
| **Spreadsheets and accounting** | Copies data from incoming emails, such as invoice details, into a sheet or accounting tool. |

Many help desks receive mail through a forwarding rule or a special receiving address. Our pages on [email forwarding](/glossary/email-forwarding) and [inbound email](/glossary/inbound-email) explain how that works.

## How email integration works

There are five common ways software connects to email. Most modern integrations use OAuth to get permission, then one of the other methods to move the data.

![Table of five email integration methods: IMAP and SMTP, provider API, webhooks and push, no-code tools, and native integrations, with what each is good for and what to watch out for](/blog/fig-email-integration-methods.webp)

### IMAP and SMTP

IMAP and SMTP are the standard languages of email. IMAP lets an app read the messages and folders in a mailbox. [SMTP](/glossary/smtp) lets an app send email. Almost every mailbox provider supports both, so an integration built on them works with many providers.

For years, apps signed in to IMAP with your email address and password. Both Google and Microsoft have turned this off for most cases:

- **Google** has ended password-only sign-in for apps on Google Workspace accounts. Google says IMAP, SMTP and POP "will no longer work with legacy passwords" ([Google Workspace Help](https://knowledge.workspace.google.com/admin/sync/transition-from-less-secure-apps-to-oauth?hl=en)). Apps must sign in with OAuth instead.
- **Google gives two different dates for this.** Its Workspace Help page says 14 March 2025. Its [Workspace Updates blog](https://workspaceupdates.googleblog.com/2023/09/winding-down-google-sync-and-less-secure-apps-support.html) was last updated on 29 April 2025 and says 1 May 2025. Both dates are in the past, so the change applies now.
- **Microsoft** says Basic authentication is now disabled in all Exchange Online tenants for IMAP, POP, Exchange ActiveSync and other protocols ([Microsoft Learn](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-basic-authentication-exchange-online)). SMTP AUTH is still available, but Microsoft has announced plans to retire Basic authentication for it too.

### OAuth: permission without your password

OAuth is a standard way to give an app limited access to your account without sharing your password. Google's developer documentation says Google APIs use OAuth 2.0 "for authentication and authorization" ([Google for Developers](https://developers.google.com/identity/protocols/oauth2)).

Three terms explain how it works:

- **Access token.** A digital pass that the provider gives the app. The app shows it each time it reads or sends mail.
- **Scope.** The list of things the token allows. Google says a scope "controls the set of resources and operations that an access token permits."
- **Refresh token.** A second token that lets the app get a new access token when the old one expires.

![Six steps of OAuth email access: click Connect, sign in at the provider, read the scopes, allow or cancel, the app uses the token, revoke any time](/blog/fig-email-integration-oauth-steps.webp)

### Provider APIs

An API is a set of instructions one program can send to another. Google has the Gmail API. Microsoft has Microsoft Graph, which covers Outlook mail, calendar and contacts. These APIs give apps more than IMAP does, such as labels, search and settings.

Each Gmail API scope has a name and a plain description. These come from Google's [Gmail API scopes page](https://developers.google.com/workspace/gmail/api/auth/scopes):

| Scope | What Google says it allows | Google's class |
|---|---|---|
| `gmail.labels` | See and edit your email labels | Non-sensitive |
| `gmail.send` | Send email on your behalf | Sensitive |
| `gmail.metadata` | View message metadata such as labels and headers, but not the email body | Restricted |
| `gmail.readonly` | View your email messages and settings | Restricted |
| `gmail.modify` | Read, compose and send emails from your Gmail account | Restricted |
| `https://mail.google.com/` | Read, compose, send and permanently delete all your email from Gmail | Restricted |

Google says to ask for `https://mail.google.com/` only when an app must delete email permanently, without the trash. An app that only sends emails should ask for `gmail.send`, not full access. If a simple tool asks for `https://mail.google.com/`, ask why before you allow it.

### Webhooks and push notifications

A webhook is a message one service sends to another when something happens. Instead of the app checking your mailbox every few minutes, the provider tells the app when a new email arrives.

- **Gmail** sends push notifications through Google Cloud Pub/Sub. Google says apps "must call the watch method at least once every 7 days" or updates stop ([Gmail API push guide](https://developers.google.com/workspace/gmail/api/guides/push)). Each watched user is limited to one notification per second.
- **Microsoft Graph** sends change notifications to a webhook address. Subscriptions to Outlook messages last under seven days, or under one day if the notification includes the message data. Microsoft lists average delivery for message changes as less than one minute ([Microsoft Learn](https://learn.microsoft.com/en-us/graph/change-notifications-overview)).

### No-code tools such as Zapier

No-code tools let you build integrations by picking options instead of writing code. Zapier is a well-known example. Its help center defines a Zap as "an automated workflow that connects your apps and services together." A trigger is the event that starts a Zap. An action is what the Zap does next ([Zapier Help](https://help.zapier.com/hc/en-us/articles/8496181725453-Learn-key-concepts-in-Zapier)).

Zapier's Gmail integration lists triggers such as New Email, New Labeled Email and New Attachment, and actions such as Send Email, Create Draft and Add Label to Email. A simple Zap could be: when a new email arrives with the label Invoices, save the attachment to a cloud folder.

Zapier has two kinds of trigger. A polling trigger checks the app for new data on a schedule. Zapier says the interval depends on your plan and the trigger app. An instant trigger runs as soon as the app sends Zapier the event.

### Native integrations

A native integration is a connector built into the product, such as Connect inbox in a CRM. You do not need a separate tool. Under the hood, it uses OAuth with IMAP, a provider API, or both.

## Security: what you give an app when you connect email

Your mailbox holds password reset links, invoices and private conversations. An app with full access to it can read all of that. Each connection gives the app real access to your account, so check it with care.

**Before you click Allow:**

1. **Check you are on the real sign-in page.** The address bar should show the provider's own domain, such as accounts.google.com for Google, with https://.
2. **Read the permissions list.** Make sure it matches what the app does.
3. **Prefer the smallest access.** Send-only or read-only is safer than full access.
4. **Avoid app passwords where you can.** Google's Gmail Help says "App passwords aren't recommended and are unnecessary in most cases." It recommends Sign in with Google instead.

### How to remove an app's access to a Google Account

Google's steps, from its [Google Account Help](https://support.google.com/accounts/answer/13533235?hl=en) page:

1. Go to myaccount.google.com/linkedapps.
2. Select **Access to your Google Account**, then choose the app.
3. Select **See details** and review the access it has.
4. Select **Remove access**, then confirm.

Google says that after you remove access, "the app can't access your Google Account." Some features in that app may stop working.

### How to remove an app's access to a Microsoft work or school account

Microsoft's steps, from its [My Apps portal help](https://support.microsoft.com/en-US/accounts-billing/work-school/edit-or-revoke-application-permissions-in-the-my-apps-portal):

1. Go to the My Apps portal at myapplications.microsoft.com.
2. Hover over the app, select the three dots (**...**), then select **Manage your application**.
3. In the top section, select **Revoke Permissions** for the permissions you gave.

Permissions that your administrator approved for the whole company appear in a second section. You cannot revoke those yourself. Ask your IT admin.

### Check connected apps on a schedule

Review your connected apps every few months, and whenever someone leaves the team. Remove anything you no longer use. On a company account, your IT admin may also control which apps can connect.

## Email integration and address verification

Integrations move email addresses from one system to another. A form sends a new lead to the CRM. The CRM sends it to a marketing tool. If the address has a typo, the mistake is copied into every connected system.

The best place to catch a bad address is the moment it arrives. A form or CRM can call an email validation service before it saves the contact. The service checks the address and returns a result, such as deliverable or undeliverable. Your system then saves it, flags it or asks the person to correct it.

Giggal.ai has an [email validation API](/email-validation-api) for this. It checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists, without sending an email. Catch-all addresses get a deliverable or undeliverable result for 1 credit each.

## Questions people ask

### What does email integration mean?

It means connecting an email account or email service to other software, so they can share data. Examples are logging emails in a CRM, creating help desk tickets from emails, or sending a welcome email when someone fills in a form.

### Is it safe to connect my email to another app?

It can be, if the app uses OAuth and asks only for the access it needs. You can see what you allowed and remove it at any time in your Google or Microsoft account. Avoid apps that ask for your email password directly.

### Why did my email integration stop working?

Common causes are an expired or revoked token, a changed password, or an admin policy that blocks the app. Older apps that signed in with a password stopped working when Google and Microsoft turned off password-only access. Reconnecting the account with Sign in with Google or Microsoft often fixes it.

### What is the difference between IMAP and an email API?

IMAP is a standard that works with almost any mailbox. An API, such as the Gmail API or Microsoft Graph, works with one provider but gives more features, such as labels, search and change notifications. Both can use OAuth to sign in.

### Can I integrate email without writing code?

Yes. Many CRMs and help desks have a built-in Connect inbox button. Tools such as Zapier let you connect Gmail or Outlook to other apps by choosing a trigger and an action.
