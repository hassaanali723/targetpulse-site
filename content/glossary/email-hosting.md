---
title: Email hosting
seoTitle: "Email Hosting: Types, Providers and Prices"
description: What email hosting is, the four types, what to compare, prices from Google Workspace, Microsoft 365, Zoho, Proton and Fastmail, and how to set it up or switch.
slug: email-hosting
date: 2026-12-01
updated: 2026-12-01
keyword: email hosting
short: Email hosting is a service that runs the mail servers for your own domain. It receives, stores and sends email for addresses such as you@yourshop.com, so you do not have to run the servers yourself.
related: mx-record, spf, dkim, dmarc, web-based-email, email-alias
cta: Check that an address on your domain can receive mail
---

## What is email hosting?

Email hosting is a service that runs the mail servers for your domain. It receives your email, stores it and sends your replies. A business pays an email hosting provider so its staff can use addresses such as anna@yourshop.com.

A few words first. A domain is the name after the @ in an address, such as yourshop.com. You rent it from a company called a domain registrar. A server is a computer that runs all the time and does a job for other computers. A mailbox is the storage space for one address, with its folders and messages.

Owning a domain does not give you email. The domain is only a name. Email hosting is the service that makes addresses on that name work.

## A simple example

Here is how a small business gets email on its own domain.

1. **Leila opens an accounting office.** She registers the domain leila-accounts.example for her website.
2. **She wants a work address.** She does not want to send invoices from a personal Gmail address.
3. **She picks an email hosting provider.** She signs up for a business plan and adds her domain.
4. **She proves she owns the domain.** The provider gives her a code. She adds it to her domain's settings at the registrar.
5. **She creates two mailboxes.** One is leila@leila-accounts.example. The other is for her assistant, omar@leila-accounts.example.
6. **She points her domain's mail to the provider.** She changes one setting at the registrar, called the MX record.
7. **Mail starts arriving.** Clients now email her work address. She reads it in a browser and in an app on her phone.

The business and domain are examples only.

## How email hosting works

Email hosting does two jobs. It receives mail for your domain, and it sends the mail you write.

**Receiving email:**

1. Someone sends an email to leila@leila-accounts.example.
2. Their mail server asks the internet's address book, called DNS, where mail for that domain should go.
3. DNS answers with your domain's [MX record](/glossary/mx-record). MX means mail exchanger. It names the server that accepts your mail.
4. The sender's server delivers the email to that server, run by your email host.
5. The host checks it for spam and viruses, then puts it in Leila's mailbox.

**Reading and sending email:**

- You read your mailbox in a web browser or in an email app. An app connects with a standard called IMAP, which keeps the mail on the server and in sync on every device.
- When you click Send, your host's outgoing server delivers the email. Servers pass email to each other with a standard called SMTP.
- Your host also helps you publish SPF, DKIM and DMARC records. These are settings in your domain that prove your emails really come from you.

## The four types of email hosting

People get email in four main ways. They differ in who runs the servers and whether you can use your own domain.

![Table comparing free webmail, business email hosting, email with web hosting and self-hosting: own domain, who runs the servers, cost, admin tools and who fixes problems](/blog/fig-email-hosting-types.webp)

### Free webmail

Gmail, Outlook.com and Yahoo Mail give you a free address on their own domain, such as name@gmail.com. You cannot use your own domain on these free accounts. This is personal email, not email hosting for a business. Our page on [web-based email](/glossary/web-based-email) covers free webmail providers and their storage.

### Business email hosting

This is the main meaning of email hosting. A provider runs the servers, and you use your own domain. You pay a fee for each user, each month. Google Workspace, Microsoft 365, Zoho Mail, Proton and Fastmail all sell this.

Business plans add tools that free accounts do not have. An admin can create and remove users, reset passwords, set rules for the whole company and see sign-in activity. Most plans also include a calendar, contacts and file storage.

### Email included with web hosting

Many website hosting plans include email accounts on your domain. The web host runs a mail server next to your website. You manage the mailboxes in the host's control panel, such as cPanel, and read mail in webmail or an app.

This can cost nothing extra if you already pay for hosting. Storage, spam filtering and admin tools vary from host to host. Read the plan's limits before you rely on it for a team.

### Self-hosted email

Some companies run their own mail server software on a server they rent or own. They control everything, and they also fix everything: updates, spam filtering, backups, security and delivery problems.

Cloud providers often block the port that mail servers use to send to each other, which is port 25. Amazon says EC2 blocks port 25 traffic to public IPv4 and IPv6 addresses by default, and you can ask for the limit to be removed ([AWS documentation](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html)). Google Cloud says connections to port 25 are blocked when the destination is outside your network ([Google Cloud documentation](https://docs.cloud.google.com/compute/docs/tutorials/sending-mail)). Self-hosting is a job for people who already manage servers.

## What to compare in an email hosting provider

These are the questions that matter when you choose a provider.

| What to check | Why it matters | Example from a provider's page |
|---|---|---|
| **Custom domain** | Some cheap plans do not allow your own domain. | Fastmail says custom domains are "not supported on Basic plan". |
| **Storage per user** | A full mailbox can stop receiving mail. | Microsoft lists 50 GB for Exchange Online Plan 1 and 100 GB for Business Basic. |
| **Access from apps** | Some free plans only work in the browser. | Zoho's free plan says "IMAP/ POP/ Active Sync not included." |
| **Security** | Spam filtering, two-step verification and encryption protect your accounts. | Proton's Mail Essentials plan lists 10 encrypted email addresses per user. |
| **Admin tools** | You need to add and remove staff, and reset passwords. | Google and Microsoft both include an admin console. |
| **User limits** | Some plans have a maximum number of users. | Google's Business plans and Microsoft's Business plans stop at 300 users. |
| **Billing terms** | Yearly plans are cheaper but lock you in. | Google says its annual plan saves 16% with a one-year commitment. |
| **Migration tools** | You need a way to bring your old mail across. | Google and Microsoft both have import tools for IMAP mailboxes. |
| **Uptime promise** | A service level agreement, or SLA, says how much downtime the provider accepts. | Google's [Workspace SLA](https://workspace.google.com/terms/sla/) promises at least 99.9% uptime each month. |

## Email hosting providers and prices

These are entry business plans from five well-known providers. All prices and limits come from each provider's own pricing page, checked on 1 December 2026. They are the US dollar prices, before tax. For Microsoft, that is its United States page. For Zoho, it is the default US dollar price list. Google, Microsoft and Zoho show other prices in other regions and currencies. Prices change often, so check the provider's page for your country before you buy.

| Provider and plan | Price per user per month | Mail storage per user | Notes from the provider |
|---|---|---|---|
| **Google Workspace Business Starter** | $7 with a one-year commitment, or $8.40 on the monthly Flexible Plan | 30 GB, pooled across the company | Up to 300 users. 14-day free trial. New customers get 10% off for 12 months, for up to 20 users. |
| **Google Workspace Business Standard** | $14 with a one-year commitment, or $16.80 on the monthly Flexible Plan | 2 TB, pooled | Adds more storage and features. |
| **Microsoft Exchange Online (Plan 1)** | $4, paid yearly | 50 GB, plus 50 GB archive | Email and calendar only. Annual subscription that renews automatically. |
| **Microsoft 365 Business Basic** | $7, paid yearly | 100 GB, plus 50 GB archive | Adds web and mobile versions of the Office apps and 1 TB of cloud storage. 1 to 300 users. |
| **Zoho Mail Lite** | $1 for 5 GB, or $1.25 for 10 GB, billed yearly | 5 GB or 10 GB | No monthly plan. In the eurozone, Zoho shows €0.90 and €1.13. |
| **Zoho Mail Premium** | $4, billed yearly | 50 GB, plus 50 GB retention | No monthly plan. |
| **Proton Mail Essentials** | $6.99 on 12-month billing, charged as $83.88 a year | 15 GB | Encrypted email and calendar. 14-day free trial. |
| **Fastmail Standard** | $6 paid monthly, or $5 a month paid yearly | 60 GB per user | Custom domains included. Free trial for up to 30 days. |

Sources: [Google Workspace pricing](https://workspace.google.com/pricing) and Google's [Flexible and Annual plan prices](https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans), [Microsoft Exchange Online plans](https://www.microsoft.com/en-us/microsoft-365/exchange/exchange-online-business-plans-and-pricing), [Zoho Mail pricing](https://www.zoho.com/mail/zohomail-pricing.html), [Proton business pricing](https://proton.me/mail/pricing?product=business), [Fastmail pricing](https://www.fastmail.com/pricing/).

![Google Workspace pricing page showing the Starter, Standard, Plus and Enterprise plans with the annual billing switch turned on](/blog/shots/email-hosting-google-workspace-pricing.webp)
Screenshot of workspace.google.com/pricing, taken 1 December 2026. The Starter and Standard prices shown include the 10% introductory discount.

A free option exists too. Zoho's Forever Free plan hosts email for one domain, for up to 5 users, with 5 GB each. It does not include IMAP, POP or ActiveSync, so you read mail in Zoho's own apps and website. Zoho says the plan is available only in select data centers, so it is not offered in every region.

## How to set up email hosting for your domain

The steps are much the same with every provider. The provider's setup wizard gives you the exact values to copy.

1. **Sign up and add your domain.** Choose a plan and type in the domain you own.
2. **Prove you own the domain.** The provider gives you a TXT record, which is a short line of text. You add it in your registrar's DNS settings.
3. **Create the mailboxes first.** Microsoft tells admins to add users and mailboxes before changing the MX record, so no mail is lost.
4. **Change the MX record.** Point it to the new provider. Google's MX value is `smtp.google.com` with priority 1. Microsoft shows your MX value in the admin center and asks for priority 0.
5. **Publish one SPF record.** [SPF](/glossary/spf) lists the servers allowed to send for your domain. Google's value is `v=spf1 include:_spf.google.com ~all`. Microsoft's is `v=spf1 include:spf.protection.outlook.com -all`. A domain must have only one SPF record, so add to it rather than creating a second one.
6. **Turn on DKIM.** [DKIM](/glossary/dkim) adds a signature to each email. The provider creates a key. You publish it in DNS, then switch DKIM on in the admin console.
7. **Add a DMARC record.** [DMARC](/glossary/dmarc) tells receiving servers what to do with email that fails SPF and DKIM checks. Many people start with a policy of `p=none` and read the reports.
8. **Test it.** Send an email to a different provider and reply to it. Check that both directions work.

Here is what the records look like for a domain on Google Workspace. The domain and the report address are examples.

| Type | Host | Value |
|---|---|---|
| MX | @ | `smtp.google.com` (priority 1) |
| TXT | @ | `v=spf1 include:_spf.google.com ~all` |
| TXT | The host name Google gives you | The DKIM key from the Google Admin console |
| TXT | _dmarc | `v=DMARC1; p=none; rua=mailto:dmarc@leila-accounts.example` |

Google says new MX records can take up to 72 hours to be recognized ([Google Workspace Help](https://knowledge.workspace.google.com/admin/domains/set-up-mx-records-for-google-workspace)). Microsoft's DNS steps are in its guide to [connecting your domain](https://learn.microsoft.com/en-us/microsoft-365/admin/get-help-with-domains/create-dns-records-at-any-dns-hosting-provider).

## How to move to a new email hosting provider

Switching providers has two parts. You move the delivery of new mail, and you copy the old mail.

![Six steps to move email hosting: list addresses, create mailboxes, lower the TTL, change MX and SPF, copy old mail, turn on DKIM and DMARC](/blog/fig-email-hosting-move-steps.webp)

**New mail moves when you change the MX record.** Microsoft explains that after the change, all new email for your domain goes to Microsoft 365. Existing email stays at the old host unless you migrate it.

**Old mail moves with an import tool.** Each large provider has one.

- **Google Workspace** has a data import tool. Google says it copies email from Microsoft Exchange Online, IMAP accounts and Gmail accounts. Messages larger than 25 MB, including attachments, are not imported.
- **Microsoft 365** supports several migration types, including IMAP migration and Google Workspace migration. Microsoft notes that IMAP migration copies only email folders. Contacts, calendar items and tasks are not moved, and you must create each mailbox first ([Microsoft Learn](https://learn.microsoft.com/en-us/exchange/mailbox-migration/mailbox-migration)).

**Keep the old account for a while.** DNS changes take time to reach every server. Some mail may still arrive at the old host for a day or more. Cancel the old plan only after mail has stopped arriving there.

**Lower the TTL before you switch.** TTL means time to live. It tells other servers how long to remember your DNS record. Microsoft's guides use 3600 seconds, which is one hour. A lower value means servers pick up the new MX record sooner.

## Common email hosting mistakes

- **Two SPF records.** Adding a new SPF record next to the old one breaks both. Edit the existing record instead.
- **Changing MX before users exist.** Mail for missing mailboxes bounces back to the sender.
- **Forgetting other senders.** Your website, invoicing tool or newsletter service may also send as your domain. Add each one to SPF, or their emails can fail checks.
- **Leaving DKIM off.** Microsoft's setup wizard lists DKIM as optional, so it is easy to skip. Gmail requires SPF or DKIM from all senders.
- **Letting the domain expire.** If the domain registration lapses, all your email stops, even if the hosting plan is paid.
- **Choosing a plan without app access.** Check for IMAP or ActiveSync if your team wants to use Outlook, Apple Mail or a phone app.

## Email hosting and email verification

Email hosting decides whether addresses on a domain can receive mail. A domain with no MX record, or a broken one, cannot accept email. Every address on it will bounce.

This is also why email verification checks the domain before the mailbox. Giggal.ai checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists, without sending an email. After you move hosting, you can test one of your own addresses with the free [email checker](/email-checker). It needs no sign-up.

## Questions people ask

### What is the difference between email hosting and web hosting?

Web hosting stores your website and shows it to visitors. Email hosting runs the mailboxes for your domain. They are separate services. Many web hosts include basic email, but you can also host your website with one company and your email with another.

### Do I need my own domain for email hosting?

Yes, for business email hosting. The domain gives you the name after the @. If you do not have one, you can register one at a domain registrar. Some email hosts sell domains too.

### Can I use Gmail with my own domain?

Yes, through Google Workspace. Its plans include custom business email, such as you@your-company.com, in the Gmail interface. A free Gmail account gives you an address that ends in gmail.com.

### Is there free email hosting?

Zoho Mail's Forever Free plan hosts one domain for up to 5 users, with 5 GB each and no IMAP or POP access. Zoho offers it only in some regions. Many web hosting plans also include email at no extra cost. Most business plans from Google, Microsoft, Proton and Fastmail are paid, with free trials.

### How long does it take to switch email hosting providers?

The setup takes an hour or two for a small team. The DNS change can take longer. Google says new MX records can take up to 72 hours to be recognized. Copying old mail depends on how much there is.

### Does email hosting affect deliverability?

Yes. Your host's outgoing servers send your mail, so their reputation and setup matter. What you control is your domain's records. Publish SPF, DKIM and DMARC for every service that sends as your domain. The setup steps above show the values for Google and Microsoft.
