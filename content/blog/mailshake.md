---
title: "Mailshake: How the Cold Email Tool Works, Limits and Prices"
seoTitle: "Mailshake: How It Works, Sending Limits and Prices"
description: "What Mailshake is, how its campaigns, follow-ups and Lead Catcher work, daily sending limits, list cleaning, the dialer and plan prices as of 1 December 2026."
slug: mailshake
date: 2026-12-01
updated: 2026-12-01
keyword: mailshake
image: /blog/covers/mailshake.webp
imageAlt: "Mailshake guide cover: the Starter plan at $29 a month on monthly billing, 1,500 sends per month on Starter, and no free trial"
---

Mailshake is a cold email tool. It sends personalized emails and automatic follow-ups from your own Gmail, Outlook or SMTP mailbox. When a prospect replies, Mailshake stops the follow-ups and puts the reply in one inbox for your team. Higher plans add a phone dialer, LinkedIn tasks and a contact database.

This guide explains how each part of Mailshake works. Every fact comes from Mailshake's own website, pricing page, help center and API documentation. Giggal.ai is not affiliated with Mailshake, and we have not used the product ourselves. All prices are as of 1 December 2026.

![Mailshake homepage hero with the headline "Email Automation That Lands in Inboxes, Gets Replies, and Books Meetings" and an email sign-up box](/blog/shots/mailshake-homepage.webp)
Screenshot of mailshake.com, taken 1 December 2026.

## What is Mailshake?

Mailshake's homepage title calls it a sales engagement and B2B lead platform. In plain terms, it helps a sales team contact many new prospects by email without writing each message by hand. A prospect is a person you want to sell to but have not spoken with yet.

Mailshake connects to your own email address and sends your cold email for you. Cold email means a first email to someone who has not asked to hear from you.

Mailshake's About page lists two founders, Sujan Patel and Robert Senoff, both in Austin, Texas. The homepage says sales teams at 100,000+ companies use it. That figure is Mailshake's own claim.

### How Mailshake is different from Mailchimp

People often ask whether Mailshake is like Mailchimp. The two tools send email in different ways.

| Question | Mailshake | A newsletter tool such as Mailchimp |
| --- | --- | --- |
| Who receives the email | Prospects you chose, one by one | Subscribers who signed up |
| Which server sends it | Your own Gmail, Outlook or SMTP mailbox | The platform's own sending servers |
| What it looks like | A normal one-to-one email | A designed newsletter or campaign |
| What happens on reply | Follow-ups stop and the reply becomes a lead | The reply goes to your inbox |
| Volume limit | Your mailbox's daily limit | The plan's monthly send limit |

Mailchimp's acceptable use policy does not allow sending to purchased or third-party lists. Mailshake is built for the one-to-one sales email that newsletter tools are not designed for.

### What Mailshake sells today

| Product | What it does, as Mailshake describes it | Where it is included |
| --- | --- | --- |
| Email outreach | Mail merge, automated follow-ups and multi-step sequences | Every plan |
| Lead Catcher | Collects replies in one place so your team can handle them | Not named on the pricing page. The unified inbox is listed from Email Outreach up |
| Email warmup | Sends and replies to emails to build trust in a new mailbox | Every plan, unlimited |
| List cleaning | Flags addresses that are likely to bounce | Every paid plan, unlimited |
| SHAKEspeare AI | Writes a draft cold email sequence for you | Every plan |
| Phone dialer and tasks | Calls from your browser, plus phone, social and custom tasks | Sales Engagement plan |
| Data Finder | Searches a contact database by job title, company, industry and location | Add-on, with some credits on each plan |
| Ready to Use Mailboxes | Creates extra sending addresses on a new domain | Add-on |
| API and integrations | Connects Mailshake to CRMs and your own code | CRM integrations and Zapier listed from Email Outreach up. See the API section for access |

## How Mailshake sends your emails

### Connecting a mailbox

Mailshake does not send email from its own servers. You connect a mailbox, and Mailshake sends from it. The pricing FAQ says Mailshake works with Gmail, G Suite, Office 365, most Outlook and Exchange accounts, and most addresses that support SMTP and IMAP. SMTP is the protocol used to send email. IMAP is the protocol used to read a mailbox.

When you connect a Google account, Mailshake asks for two permissions. It reads your inbox to find replies, unsubscribe requests and bounces. It also sends email on your behalf to run your campaigns. Mailshake's help article on Google access explains each permission.

The Getting Started guide gives one setup tip. Mailshake recommends sending cold email from a different domain than your main business domain. It says this protects your main domain.

### Domain health checks

When you connect a sending account, Mailshake runs a few checks on your domain. Its help center lists what it checks:

- **Domain resolution and SSL.** The domain works and has a valid security certificate.
- **MX records.** The domain has MX records. An MX record is the DNS setting that names a domain's mail server.
- **SPF record.** Mailshake checks only that one exists. SPF lists the servers allowed to send for your domain.
- **DMARC record.** Mailshake checks only that one exists. DMARC tells receiving servers what to do with mail that fails checks.

Mailshake says these checks do not confirm that SPF and DMARC are set up correctly. It also says it does not check DKIM, because DKIM records are unique per sending account.

### How many emails Mailshake can send per day

Your mail provider sets most of the limits. Mailshake adds its own cap on Microsoft and SMTP accounts.

![How many emails Mailshake sends per day: Gmail 500, Google Workspace 2,000, Microsoft 1,000 set by Mailshake, SMTP 1,000 set by Mailshake, and sending pauses when a Google quota is hit](/blog/fig-mailshake-daily-limits.webp)

The help center gives these figures:

| Mail account | Daily limit | Who sets the limit |
| --- | --- | --- |
| Gmail | 500 emails a day | Google |
| Google Workspace (called G Suite in the article) | 2,000 emails a day | Google |
| Microsoft accounts | 1,000 emails a day | Mailshake |
| SMTP accounts | 1,000 emails a day | Mailshake |

Mailshake also says Google may throttle your sending well below these limits. Throttling means the provider slows or stops your mail for a while. When Mailshake detects that a Google quota was hit, it pauses sending for a period and then resumes. Mailshake warns not to rely on this. The notice usually arrives after the quota is already exceeded, and emails already queued may still go out.

These are upper limits, not targets. You set your real daily pace in Sending Calendar Rules for each mail account. The same article tells new senders to warm up their address first and raise volume slowly. Our guide to [email warmup](/glossary/email-warmup) explains why a new mailbox needs time.

![Mailshake help center article "How many emails can I send per day?" saying Gmail accounts have a limit of 500 emails a day and G Suite accounts 2,000](/blog/shots/mailshake-help-daily-limits.webp)
Screenshot of docs.mailshake.com, taken 1 December 2026.

### Abuse monitoring

Mailshake says it works to block people who use it to send spam. Its help center describes two steps:

1. If its monitoring system flags your team's sending history, Mailshake sends you a warning by email.
2. If your team is flagged a second time, Mailshake automatically blocks your sending.

To ask for an unblock, you email compliance@mailshake.com.

## How a Mailshake campaign works

![How a Mailshake campaign runs: step 1 connect a mailbox, step 2 add prospects and run list cleaning, step 3 send the sequence, step 4 a reply stops follow-ups and becomes a lead](/blog/fig-mailshake-campaign-flow.webp)

### Simple and advanced campaigns

Mailshake offers two ways to build a campaign. The simple flow keeps most settings at their defaults. The advanced flow lets you choose every option, such as CRM sync and scheduling. Both create the same kind of campaign.

### The four kinds of campaign messages

Every campaign starts with an initial email. After that, Mailshake lets you add three kinds of messages:

| Message type | When it sends | Threading, as the help center describes it |
| --- | --- | --- |
| Follow-up | After a delay you set, until the prospect becomes a lead | A reply to an earlier message, or a new email |
| Drip | On schedule, and it keeps sending even when the prospect replies | Described as new emails |
| On-click email | 24 hours after the prospect clicks a link in an earlier email. The delay cannot be changed | Not stated |

The help center adds three rules for follow-ups. Unsubscribed and bounced prospects do not receive follow-ups. You can delay a follow-up by more than 30 days. Mailshake suggests spacing follow-ups about 5 days apart for better deliverability. To stop a drip for one prospect, you pause that prospect.

### How many prospects fit in one campaign

Mailshake's own pages give different figures for this. The help article on prospects per campaign lists a limit by plan:

- **Email Outreach:** 5,000 prospects per campaign.
- **Sales Engagement:** 10,000 prospects per campaign.

That article does not list the Starter plan. The daily limits article gives one figure for everyone: a limit of 5,000 prospects per campaign. The pricing page lists unlimited uploaded contacts on every plan, which is a total, not a per-campaign figure. Ask Mailshake which limit applies to your plan before you build a large campaign.

If your list is larger than the limit, Mailshake suggests splitting it into separate files. You then duplicate the campaign and upload one file to each copy. The pricing page lists unlimited campaigns.

### Personalization and A/B tests

Mailshake fills in each email with the prospect's details, such as first name or company. It calls these fields text replacements. They come from the columns of your uploaded CSV, a plain spreadsheet file.

Every plan includes A/B testing. An A/B test sends two versions of a message to different prospects so you can compare results.

### SHAKEspeare, the AI writer

SHAKEspeare is Mailshake's built-in AI writing tool. The help center says it creates a complete 6-email cold outreach sequence. You describe your business, add success stories, and SHAKEspeare writes the drafts. Mailshake says the drafts are a starting point and you should review them before sending.

### Out-of-office replies

Mailshake detects common out-of-office replies and logs them in the prospect's history. Follow-ups keep going, because an automatic reply is not a real reply. Some unusual out-of-office replies may be counted as a normal reply instead.

### Lead Catcher: what happens when someone replies

Lead Catcher is where replies go. By default, anyone who replies to one of your messages becomes a lead. You can change this in the campaign's Lead Catcher settings, so that a link click or repeated opens also count. Once a prospect becomes a lead, follow-up and on-click messages stop.

From the Lead Catcher queue, you can:

- reply to the lead
- reassign the lead to a teammate
- mark the lead as won, lost or ignored
- add the person to your unsubscribe list, or move them into a new campaign

If a won, lost or ignored lead replies again, the lead is reopened and returns to the queue.

## Unsubscribes and tracking in Mailshake

### How Mailshake handles unsubscribes

Mailshake gives prospects two ways to opt out.

**Reply-based unsubscribes** are always on. If a prospect replies with a phrase such as "unsubscribe" or "remove me" in roughly the first 15 words, Mailshake adds them to your unsubscribe list. The help center lists accepted phrases in English, Spanish, French and Hebrew. Mailshake skips anyone on that list, even if you add them to a new campaign.

**Unsubscribe links** are optional. You insert one into a message or into your signature. Mailshake offers two settings for how the link works:

| Setting | What the recipient does | Mailshake's note |
| --- | --- | --- |
| One-click | Clicks the link and is unsubscribed at once | Spam filters that scan links can unsubscribe people by accident |
| Two-click | Clicks the link, then confirms with a button | Recommended by Mailshake for this reason |

Google's [Email sender guidelines](https://support.google.com/a/answer/81126) require one-click unsubscribe for marketing and subscribed messages from bulk senders. Google defines a bulk sender as one that sends close to 5,000 messages or more to personal Gmail accounts within 24 hours. Check which setting fits the rules for your type and volume of email.

### Open tracking and Apple Mail

Mailshake tracks opens with a small invisible image, often called a tracking pixel. Apple's Mail Privacy Protection affects this. Apple's own help page says the feature prevents senders from seeing if you opened their email.

Mailshake's help center says the impact on its users has been small. Its reason is that only Apple Mail users with the feature turned on are affected. It also says link click tracking is not affected, because a click opens a real browser page. If you judge campaigns by results, replies and clicks are more reliable signals than opens.

## Deliverability features inside Mailshake

Deliverability means whether your email reaches the inbox rather than the spam folder or nowhere at all. Mailshake includes several tools for it.

### Email warmup

Mailshake's warmup sends emails from your address to addresses that Mailshake owns. Its system replies automatically and marks any warmup email that lands in spam as not spam. Subscribers get unlimited warmup. The help center gives this timing:

- Wait 7 or more days after creating a new domain before you start.
- Run warmup for at least 1 to 2 weeks before sending campaigns.
- After 2 to 3 weeks, start sending a small number of real, personal emails.
- Most customers leave warmup on. Some turn it off after about 30 to 60 days.

Warmup replies cannot be turned off. You can filter them by their footer text, "Sent from Warmup Email Platform".

### List cleaning

List cleaning checks the addresses in your campaign before you send. Mailshake says every paid plan includes unlimited list cleaning. The check runs in the background and can take up to 15 minutes. Results fall into these groups:

| Result | What Mailshake says it means |
| --- | --- |
| Bad | The address is almost certain to bounce |
| Risky | The address has a higher-than-normal risk of bouncing |
| OK | Not defined in the article |

Mailshake recommends removing both Bad and Risky addresses. It says Risky results can include catch-all addresses. A catch-all domain accepts mail for any address, so a single mailbox cannot be confirmed by asking the server. Mailshake also says cleaning works best on lists without many public domain addresses, such as Gmail or Yahoo. It says these addresses almost always return OK, even when the specific address does not work. It also says cleaning does not guarantee zero bounces.

### Ready to Use Mailboxes

This add-on spreads your outreach across several mailboxes. Mailshake's mailboxes page says 1 domain gives you 5 mailboxes. It says SPF, MX and DKIM records are set up for you. The pricing page lists the add-on at $12 a month, or $11 a month on yearly billing. The mailboxes page lists $129 a year for 1 domain with 5 mailboxes.

If you plan to upload a prospect list, our page on [verifying lists before you upload them to Mailshake](/verify-for/mailshake) covers that step.

## Phone dialer, LinkedIn and tasks

The Sales Engagement plan adds steps that are not email. Mailshake calls them tasks. You add them to the same sequence as your emails.

### Tasks

A task can be a social message, a phone call or a general to-do. The help center says a typical sequence has 7 to 10 touchpoints mixing email, social and phone. You can import phone numbers and social profile links with your prospects. Mailshake warns that imported fields cannot be remapped later.

The Mailshake Chrome extension shows prospect activity, such as opens, clicks and replies. It is also where you run your open LinkedIn tasks.

### The phone dialer

The dialer makes calls from your browser over the internet. The help center gives these facts:

- **Phone numbers:** available in Australia, Canada and the United States. The pricing page lists 5 phone numbers on Sales Engagement.
- **Free minutes:** each Sales Engagement user gets 100 free minutes a month. Mailshake says this is an estimate based on calls within the continental US.
- **Free calls:** calls to some countries are free and do not use your minutes. The list includes the United States, Canada, Mexico, the United Kingdom, Ireland, France, Germany and Australia. The pricing page describes this as unlimited free dialer minutes to North American numbers. The help center says daily limits may be imposed at any time.
- **Paid calls:** other countries have per-minute rates listed in the help center.
- **Top-ups:** when your balance runs out, Mailshake charges $50 at a time. These charges are non-refundable.
- **Recording:** costs about $0.0025 a minute. You can record all calls or choose calls one by one.

## Data Finder: Mailshake's contact database

Data Finder searches for prospects inside Mailshake. Mailshake's FAQ says it was first called Prospect Finder. You can search by job title, company, industry and location. Mailshake says Data Finder holds data for over 100 million prospects. That is the vendor's own claim.

Each result always has an email address. It may also have a name, job title, company, LinkedIn profile and industry. You select the prospects you want and click Use Credit. One credit is used for each prospect selected. You can then add them to a campaign or export them to a CSV file.

The Data Finder add-on is $19 a month, or $17 a month on yearly billing. The Starter and Email Outreach plans include 50 free Data Finder credits. Sales Engagement includes 2,500. The Data Finder page does not say whether the addresses are verified before you get them.

## Mailshake pricing as of 1 December 2026

All prices below come from the [Mailshake pricing page](https://mailshake.com/pricing/) on 1 December 2026. The page has a Monthly and a Yearly switch, and Yearly is selected when the page loads. Yearly prices are shown per month.

![Mailshake plans: Starter $29 a month monthly or $25 yearly, Email Outreach $49 or $45, Sales Engagement $99 or $85, Agency through sales](/blog/fig-mailshake-plans.webp)

| Plan | Monthly billing | Yearly billing | Email addresses | Email sends | Data Finder credits |
| --- | --- | --- | --- | --- | --- |
| Starter | $29 a month | $25 a month | 1 per account | 1,500 a month | 50 |
| Email Outreach | $49 a month | $45 a month | 2 per account | Unlimited | 50 |
| Sales Engagement | $99 a month | $85 a month | 10 per account | Unlimited | 2,500 |
| Agency | Talk to Sales | Talk to Sales | Unlimited | Not listed | Not listed |

Every plan lists unlimited uploaded contacts, unlimited warmup, unlimited campaigns and unlimited email verification.

![Mailshake pricing page with the Yearly option selected, showing Starter at $25, Email Outreach at $45 and Sales Engagement at $85 a month, with the monthly prices crossed out](/blog/shots/mailshake-pricing.webp)
Screenshot of mailshake.com/pricing, taken 1 December 2026.

### What each plan adds

- **Starter:** mail accounts from any provider, automated sequences, A/B testing and SHAKEspeare AI.
- **Email Outreach:** adds email rotation, advanced scheduling and throttling, the unified inbox, Salesforce, Pipedrive and HubSpot integrations, Zapier, the browser extension and template management.
- **Sales Engagement:** adds 5 phone numbers, the power dialer, phone scripts, lead temperature, an account-level view, custom tasks and a 1-on-1 onboarding call.
- **Agency:** everything in Sales Engagement, with unlimited email addresses.

### How billing per user works

The pricing FAQ says you pay by the number of users on your team. Each user you pay for lets your team connect mail accounts. You can pay for more users than people, just to connect more mailboxes.

Mailshake's own pages give three different counts for mail accounts:

| Mailshake page | Starter | Email Outreach | Sales Engagement |
| --- | --- | --- | --- |
| Pricing page plan cards | 1 email address per account | 2 per account | 10 per account |
| "Pricing explained" help article | 1 mail account per user | 2 per user | Up to 5 per user |
| Pricing page FAQ | 1 mail account per paid user | 1 per paid user | 1 per paid user |

Confirm the number with Mailshake if it affects your plan choice.

### Free trial, refunds and cancelling

- **Free trial:** there is none. The pricing FAQ says Mailshake collects payment up front.
- **Refunds:** the help center says Mailshake does not issue refunds or pro-rated refunds for cancellations.
- **Downgrades:** you get a prorated credit for future charges. This credit is not refunded.
- **Plan changes mid-cycle:** costs are prorated, so you get a pending charge or a credit.
- **Cancelling:** go to Settings, then Billing, then Cancel Plan. Your plan stays active until the end of the period you paid for.
- **After cancelling:** Mailshake deletes your campaigns 30 days after you cancel. Export anything you need first.

## Mailshake integrations and API

### Integrations

The [Integrations page](https://mailshake.com/integrations/) lists these native connections:

| Group | Integrations listed |
| --- | --- |
| CRM | Salesforce, HubSpot, Pipedrive, Zoho, Copper, Freshsales, Nimble, Salesmate, Agile CRM, Salesflare, WhatConverts |
| Calendar and scheduling | Calendly, ScheduleOnce, Acuity Scheduling, HubSpot Scheduling |
| Chat and messaging | Slack, Drift, HubSpot Chat, LiveAgent, Crisp Chat |
| Calls and SMS | Dialpad, Twilio, Call Loop |
| Google Workspace | Google Sheets, Google Forms, Google Calendar |
| Other | Voila Norbert, Vidyard, Facebook |

Zapier connects Mailshake to apps that are not on this list.

### The Mailshake API

An API lets your own software send requests to Mailshake. Mailshake describes access in two ways. Its Integrations page says to email hello@mailshake.com to request API access. Its MCP and API help article says the Email Outreach and Sales Engagement plans include API access. The [API documentation](https://api-docs.mailshake.com/) says you create a key in the app under Extensions, then API. It gives these details:

- **Base address:** `https://api.mailshake.com/2017-04-01`
- **Sign-in:** send your API key as a Bearer token. This is the recommended method. Older methods still work but are deprecated.
- **Limits:** each team has an hourly quota based on its plan. Write actions cost quota units. For example, creating a campaign with a sequence costs 20 units.
- **Main areas:** campaigns, recipients, unsubscribes, activity (sent, opens, clicks, replies) and leads.

Here is a connection test. The key is a placeholder.

```
curl "https://api.mailshake.com/2017-04-01/me" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

Mailshake also supports the Model Context Protocol, or MCP. This lets you connect an AI assistant such as Claude, ChatGPT or Grok to your Mailshake account. The help center lists MCP access on the Email Outreach, Sales Engagement and Unlimited plans. The pricing page does not show a plan named Unlimited.

## Mailshake and email verification

Mailshake's own list cleaning flags Bad and Risky addresses. Mailshake also says cleaning does not guarantee zero bounces. A bounce is an email that comes back undelivered. A high bounce rate can push your future emails into spam folders, and it uses up your daily sending limit on mail that never arrives. Our guide on [why cold emails bounce](/blog/why-cold-emails-bounce) covers the common causes.

Three groups of addresses need extra care before you send:

- **Risky results.** Mailshake says these include catch-all addresses. Other tools also label catch-all addresses "risky" or "accept-all".
- **OK results on public domains.** Mailshake says Gmail and Yahoo addresses almost always return OK, even when the mailbox does not work.
- **Old lists.** People leave jobs and companies close mailboxes. A list that was clean last quarter may not be clean today.

Giggal.ai is an email verification tool. It checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. On catch-all addresses, it returns a deliverable or undeliverable result for 1 credit each. It also verifies addresses behind 15 secure email gateways, such as Proofpoint and Mimecast.

Pricing is $9.90 per 10,000 emails, pay as you go, and credits never expire. You get 1,000 free credits with no card when you sign up. You can upload your prospect CSV to the [bulk email verifier](/bulk-email-verifier) before you import it into Mailshake. To test one address, use the free [email checker](/email-checker), which needs no sign-up.

## Questions people ask about Mailshake

### Is Mailshake free?

No. Mailshake has no free plan and no free trial. Its pricing FAQ says payment is collected up front. The lowest price is the Starter plan at $25 a month on yearly billing or $29 a month on monthly billing.

### Does Mailshake work with Outlook?

Yes. Mailshake works with Office 365 and most Outlook and Exchange accounts. It caps sending from Microsoft accounts at 1,000 emails a day.

### Does Mailshake verify emails?

It has a list cleaning feature included on every paid plan. Results are Bad, Risky or OK. Mailshake says public domain addresses, such as Gmail, almost always return OK, even when the address does not work.

### Who founded Mailshake?

Mailshake's About page names Sujan Patel and Robert Senoff as founders. Both are listed in Austin, Texas.
