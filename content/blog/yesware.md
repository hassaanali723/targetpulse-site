---
title: "Yesware: Email Tracking, Campaigns and Prices for Gmail and Outlook"
seoTitle: "Yesware: Email Tracking, Campaigns and Prices"
description: "What Yesware is, how its email tracking and campaigns work in Gmail and Outlook, what open tracking cannot see, and every plan price as of 1 December 2026."
slug: yesware
date: 2026-12-01
updated: 2026-12-01
keyword: yesware
image: /blog/covers/yesware.webp
imageAlt: "Yesware guide cover: a free plan with 10 campaign recipients a month, the Pro plan at $15 a seat billed annually, and a 14-day free trial with no card"
---

Yesware is an add-on for Gmail and Outlook that tracks your sales emails. It tells you when a recipient opens an email, clicks a link or views an attachment. It also sends email campaigns with automatic follow-ups, stores templates and books meetings. Everything runs inside your normal inbox.

This guide explains how each part of Yesware works. Every fact comes from Yesware's own website, pricing page and help center. Giggal.ai is not affiliated with Yesware, and we have not used the product ourselves. All prices are as of 1 December 2026.

![Yesware homepage hero with the headline "Email engagement that lives in your inbox" and buttons to sign up with Microsoft or Google](/blog/shots/yesware-homepage-hero.webp)
Screenshot of yesware.com, taken 1 December 2026.

## What is Yesware?

Yesware is a sales email tool for people who sell by email every day. Its homepage says it "brings email tracking, templates, and automated follow-ups to Gmail and Outlook". You install it as a Chrome extension for Gmail or as an add-in for Outlook. An add-in is a small program that adds buttons and a side panel to Outlook.

Yesware was founded in Boston in 2010, according to its About page. In October 2022, it was acquired by Vendasta, a software company based in Canada. The site footer now reads "Vendasta Yesware", and the listed address is Vendasta's office in Saskatoon, Canada.

The About page gives two usage figures. It says 6,000+ companies use Yesware, and it counts 1.4M+ Outlook and Gmail installs. Both are Yesware's own claims.

### What Yesware includes

| Feature | What it does, as Yesware describes it |
| --- | --- |
| Email tracking | Shows when a recipient opens your email or clicks a link |
| Attachment tracking | Shows when a recipient views an attachment you sent |
| Campaigns | Sends multi-step sequences of emails, calls, LinkedIn steps and tasks |
| Templates | Saves reusable emails with merge fields for each recipient's details |
| Meeting Scheduler | Shares a booking link tied to your Google or Office 365 calendar |
| Reminders and Send Later | Reminds you to follow up and schedules emails (Gmail) |
| Reporting | Shows activity, recipient, template and campaign reports |
| Prospector | Searches a B2B contact database, as a paid add-on |
| Salesforce integration | Syncs emails, replies and calendar events to Salesforce |
| LinkedIn Sales Navigator sidebar | Shows LinkedIn profiles and sends InMail from the inbox |

Yesware's help center also lists three things it does not offer. It has no mobile app. It has no public API. It cannot send tracked emails from an alias or "Send As" address.

## How Yesware works inside Gmail and Outlook

### System requirements

The installation page in Yesware's help center lists these requirements:

| Inbox | What Yesware needs |
| --- | --- |
| Gmail | The current version of Chrome only. A Google-hosted Gmail or Google Workspace account |
| Outlook on Windows | Outlook on the web in Chrome or Edge (Windows 10 or higher), or Outlook 2016 desktop v16.0 or later |
| Outlook on Mac | Outlook on the web in Chrome, or Outlook 2016 desktop v16.13 or later (macOS 10.12 or higher) |
| Outlook account | A Microsoft 365 account hosted directly by Microsoft |

Two setups are not supported. Outlook accounts hosted by GoDaddy or other third parties do not work, even inside the Outlook app. Gmail accounts that you read through Outlook do not work either. In that case, Yesware says to install it through Gmail.

On Outlook for Mac, Yesware asks you to use the legacy Outlook view. You switch with Help, then Revert to Legacy Outlook. Yesware notes that this setting resets after 30 days.

![Yesware help center page "Installing Yesware" listing the system requirements for Gmail and Outlook (O365)](/blog/shots/yesware-help-install.webp)
Screenshot of docs.yesware.com, taken 1 December 2026.

### Installing Yesware

**For Gmail:**

1. Go to yesware.com/install and select Gmail.
2. Sign in with your Google account and grant Yesware access.
3. On the Enterprise plan, you also sign in to Salesforce.

**For Outlook:**

1. Open Yesware's listing in Microsoft AppSource and click Get it Now.
2. Close and reopen Outlook.
3. Open or write an email and click the blue Yesware icon in the ribbon. The ribbon is the row of buttons at the top of Outlook.
4. Sign in with your email address.

In Outlook, the Yesware sidebar has two parts, one for reading and one for writing. Both must be opened and pinned. The writing sidebar must be open to send tracked emails.

### Extensions and settings that conflict with Yesware

Yesware for Gmail is built for an unchanged Gmail screen in current Chrome. The help center lists known conflicts:

- **Gmail settings:** plain text mode, and Conversation View turned off.
- **Other Chrome extensions:** the list includes Boomerang, Hunter, EmailTracker, Ginger Software, Gist, FastestChrome, Adblocker, Adblocker Plus, Ghostery, and the HubSpot and Salesforce extensions. Yesware says any extension that takes space in the compose window can conflict.
- **Cookies:** some features need third-party cookies. Yesware explains how to allow them for `[*.]yesware.com` in Chrome settings.

## How Yesware email tracking works

### The tracking pixel

Yesware adds an invisible image to the end of each tracked email. This is called a tracking pixel. When the recipient opens the email, their mail app loads the image, and Yesware records an open. The recipient sees nothing different.

To send a tracked email in Gmail, you keep the Track box checked when you write. In Outlook, the Yesware sidebar must be open when you send. On Outlook for Mac and older Outlook versions, you may need the Send with Yesware button instead of the normal Send button. With that button, Outlook saves a draft for a moment while Yesware adds the pixel. The help center says this is why tracked messages can appear briefly in your Drafts folder.

Opens and clicks appear in your Activity Feed. In Gmail, the feed sits at the top of the inbox, and tracked emails show an eye icon. In Outlook, notifications show in the Yesware sidebar.

### What open tracking cannot see

Open tracking depends on the recipient's mail app loading that image. Yesware's help center lists several cases where it does not.

![What Yesware open tracking can and cannot see: plain-text emails are not tracked, images turned off means no open, Apple privacy may hide location and device, proxy opens are filtered, CC addresses are not tracked](/blog/fig-yesware-tracking-limits.webp)

- **Plain-text emails.** Tracking does not work in plain-text mode, because plain text has no images. Yesware says to send in HTML or rich text. Our guide to [HTML email](/glossary/html-email) explains the difference.
- **Images turned off.** A recipient can read your email without loading images. Yesware then records no open, even if they reply.
- **Apple's privacy protection.** Apple's own help page says Mail Privacy Protection "prevents senders from seeing if you've opened" an email. Yesware says the feature may hide a recipient's location and device data.
- **Security systems.** Yesware filters out opens that seem to come from proxies or email security devices. It says you may see fewer opens as a result.
- **CC addresses.** Only addresses in the To field are tracked.
- **Several recipients.** If an email goes to several people or is forwarded, Yesware cannot tell who opened it. You see a note such as "Eleanor or 5 others opened."
- **Some government domains.** The help center says emails to .mil and .gov domains are not tracked reliably.

Yesware's advice is to include at least one tracked link per email. It says link clicks can still record location and device data when open tracking is limited.

### Link tracking and spam filters

When link tracking is on, Yesware replaces each link with a trackable link. The recipient clicks it, Yesware records the click, and then sends them to the real page. Yesware's deliverability guide warns that some spam filters flag tracked links. Hiding a link's true address is a common trick in phishing emails.

To lower that risk, Yesware recommends:

- writing links as words, such as "our website", not as a full web address
- not putting too many tracked links in one email
- keeping a steady sending pattern so your sender reputation builds over time

### Tracking on the Free plan

The Free plan tracks only emails sent in the last 24 hours. The installation page adds a limit of 40 events. Paid plans have unlimited tracking history.

## How Yesware campaigns work

A Yesware campaign is a planned series of steps. Yesware calls each step a touch.

![How a Yesware campaign runs: step 1 build the touches, step 2 add recipients by CSV or Salesforce, step 3 launch and send in time windows through your provider, step 4 stop when the recipient replies, answers a call or books a meeting](/blog/fig-yesware-campaign-flow.webp)

### Touch types

| Touch | What happens |
| --- | --- |
| Automated email | Queued and sent in the scheduled time window with no action from you |
| Manual email | Waits for you to review and send it from your inbox |
| Phone call | Creates a reminder task to call the recipient |
| LinkedIn | Creates a LinkedIn task. Needs the Sales Navigator integration |
| Custom task | Creates any other to-do you define |

There is no limit on the number of touches. Yesware recommends 5 to 10. You set how many days to wait after the previous touch. If you need ideas for the emails themselves, our [cold email templates](/blog/cold-email-templates) give examples you can adapt.

### What stops a campaign for one recipient

By default, Yesware removes a recipient from a campaign when they "connect" with you. A connection is a reply, an answered phone call or a booked meeting. You can turn this setting off.

You can also chain campaigns. If a recipient finishes every touch without connecting, Yesware can move them into a follow-up campaign after a delay. Recipients who opted out or whose address bounced are never moved into the follow-up campaign.

### How Yesware sends campaign email

Yesware does not send email from its own servers. It hands each email to your own Gmail or Outlook account, which sends it. The help center says this means:

- the email comes from your own mail server, with your provider's IP address
- recipients see no "sent on behalf of" line
- emails go out in time windows, not at an exact minute

Delivery can be slower for large campaigns or when your provider throttles your sending.

### Adding recipients

You can add recipients in four ways:

- **Upload a CSV file.** CSV is a plain spreadsheet format that Excel and Google Sheets can export.
- **Type them in** to the recipient table.
- **Import from Salesforce.** This is on the Enterprise plan only.
- **From an email thread in Gmail,** with the Add to Campaigns option.

The help center lists strict CSV rules. The email column must be the first column, column A. Column headers must match your merge fields exactly. For example, a column named FirstName will not fill the merge field `{!First}`. Every row needs an email address, because the upload stops at the first row without one. The file must be saved as .csv, not .xlsx.

One more rule matters for list planning. The same email address cannot be in more than one campaign at a time.

### Campaign recipient limits

Yesware limits how many new recipients you can add to campaigns:

| Plan | Campaign recipients |
| --- | --- |
| Free | 10 a month |
| Pro | 20 a month |
| Premium | Unlimited |
| Enterprise | Unlimited |
| Free trial | 500 for the whole trial |

The monthly limits reset on the first day of each month. The help center adds two size limits for every plan. You can upload at most 900 recipients at a time, and one campaign holds at most 5,000 recipients. One feature table on the pricing page lists Pro as "20 recipients total" instead of 20 a month. The plan cards and the help center say 20 a month.

On Premium and Enterprise, which include the Teams feature, admins can also set a daily recipient cap. The account-wide cap is a whole number between 1 and 2,000. Team leaders can set a lower cap for each member. The cap counts new campaign recipients in a rolling 24-hour window. Follow-ups and one-off emails do not count toward it.

### Daily sending limits

Yesware says it does not limit how many emails you send per day. Your email provider does. Yesware's deliverability guide gives these typical figures:

- **Google Workspace:** typically 2,000 emails per day.
- **Microsoft 365:** varies by plan, typically 10,000 recipients per day.

### Finding bounced recipients

A bounce is an email that comes back undelivered. Yesware removes a bounced recipient from the campaign automatically. It has no report with bounce statistics. The help center explains how to find bounced recipients for each campaign:

1. Open the campaign and select the Recipients tab.
2. Set the filter to Bounced and click Apply.
3. Check the box next to Personal Details and click Export.

## Templates, Meeting Scheduler and reminders

**Templates.** Every plan includes unlimited personal templates and folders. Templates support merge fields and attachments. Premium adds shared templates for a team, and template reports show how each one performs.

**Meeting Scheduler.** This links to your Google or Office 365 calendar and lets people book a time. The Free plan allows 2 event types. Paid plans allow unlimited event types. The help center says Zoom integration is on the Premium and Enterprise plans.

**Reminders and Send Later.** Reminders tell you to follow up if no one replies. Send Later schedules an email for a set time. The feature table lists both for Gmail.

## Prospector: Yesware's contact database

Prospector searches for new contacts from inside the Yesware app. Yesware says its database has 100+ million B2B contacts. That figure is the vendor's own claim.

You must fill in at least one filter. The filters are job title, seniority, location, company name, company size, industry and company website. Prospector only returns results that include an email address. By default, it also limits results to contacts with a phone number and a LinkedIn profile.

Turning a result into a contact uses 1 credit. Credits are sold as an add-on:

| Add-on | Credits | Price shown, billed annually |
| --- | --- | --- |
| Starter | 600 credits a year | $37.50 a month |
| Growth | 3,000 credits a year | $125 a month |

Yesware's pricing page shows conflicting details for these add-ons. It lists a second price, $49.50 a month, for both add-ons, with no billing period next to it. It also gives two monthly credit counts for each one: 50 and 40 a month for Starter, and 250 and 200 a month for Growth. Ask Yesware sales for the current figures before you buy.

## Yesware pricing as of 1 December 2026

All prices below come from the [Yesware pricing page](https://www.yesware.com/plans-and-pricing/) on 1 December 2026. Prices are per seat per month. A seat is one user. The page has a Monthly and an Annual switch, and Monthly is selected when the page loads.

![Yesware plans: Free $0, Pro $19 a seat monthly or $15 annually, Premium $45 or $35, Enterprise $85 or $65](/blog/fig-yesware-plans.webp)

| Plan | Billed monthly | Billed annually | Who Yesware says it is for |
| --- | --- | --- | --- |
| Free | $0 | $0 | Sales professionals just getting started |
| Pro | $19 a seat a month | $15 a seat a month | Solo sales professionals and small businesses |
| Premium | $45 a seat a month | $35 a seat a month | Scaling sales teams |
| Enterprise | $85 a seat a month | $65 a seat a month | Sales teams who use Salesforce |

Yesware says annual billing saves up to 23%. Its FAQ says this is the only discount. There are no nonprofit or student discounts.

![Yesware pricing page with Monthly billing selected, showing Free at $0, Pro at $19, Premium at $45 and Enterprise at $85 per seat per month](/blog/shots/yesware-pricing.webp)
Screenshot of yesware.com/plans-and-pricing, taken 1 December 2026.

### What each plan includes

- **Free:** basic open and attachment tracking, 10 campaign recipients a month, Meeting Scheduler, weekly webinar training and email support.
- **Pro:** unlimited open, link and attachment tracking, 20 campaign recipients a month, personal activity and recipient engagement reports, and email and phone support.
- **Premium:** everything in Pro, plus no Yesware branding, unlimited campaigns, unlimited teams, shared templates and campaigns, team reporting and central team billing.
- **Enterprise:** everything in Premium, plus the Salesforce inbox sidebar, email, reply and calendar sync, two-way activity sync, importing Salesforce list views to campaigns, Salesforce single sign-on and trusted IP ranges.

### The free trial and the Free plan

The pricing page says "14-day trial. No credit card required." The installation page explains what happens after it. If your trial ends without a paid plan, your account moves to the Free plan. Your teams, templates, campaigns and tracking history are kept. During the trial, the help center allows 500 campaign recipients in total.

Yesware's pricing page uses both terms for the free option. The top of the page calls it a "Free Forever" option. The FAQ answer to "Is there a free version of Yesware?" describes a 14-day free trial, then lists the Free plan's features. Based on the installation page, the trial comes first and the Free plan follows it.

### Cancelling and refunds

You cancel from the Plans and Usage page in your account. Your plan stays active until the end of the current term. Yesware's FAQ says no refunds are given for the unused part of a term.

Removing the extension or add-in does not cancel a paid plan. The help center says to go to app.yesware.com/account/plan and select Cancel Renewal.

### Payment methods

Yesware accepts Visa, MasterCard, Discover and American Express. It does not accept PayPal.

## Security and privacy

Yesware's help center says it holds a SOC 2 Type 2 report from an independent auditor. SOC 2 is an audit of a company's security controls. Yesware shares that report under a non-disclosure agreement. It also offers a SOC 3 report, which needs no agreement. You request both from support@yesware.com.

When you remove the extension or add-in, Yesware stops collecting email and tracking data. To ask Yesware to erase your data, the help center says to contact support@yesware.com.

## What Yesware can and cannot do for deliverability

Deliverability means whether your email reaches the inbox. Yesware is clear about its limits here. Because your own provider sends the email, Yesware says it cannot improve your deliverability.

The help center makes three points:

- **Authentication.** SPF, DKIM and DMARC records come from your email provider, Google or Microsoft, not from Yesware. Adding records "for Yesware" does not change anything.
- **Sender reputation.** Your reputation is tied to your provider's IP address and your own domain.
- **Blocklisted IPs.** If your provider's IP address is flagged for spam, you must fix it with your provider.

Yesware's own list hygiene advice is to clean lists regularly, remove bounced addresses quickly and respect opt-outs at once. Our guide on [how to improve email deliverability](/blog/how-to-improve-email-deliverability) covers the other steps.

## Yesware and email verification

Yesware sends from your own mailbox. Every bounce therefore counts against your own account and domain. A high bounce rate can push your future emails into spam folders. Yesware removes a bounced address from the campaign only after the bounce has happened. Its own advice is to monitor bounces and remove invalid addresses.

The safest time to catch a bad address is before it enters a campaign. That matters most for two kinds of lists:

- **CSV uploads.** Lists from events, old CRM exports or other tools may hold addresses that no longer work.
- **Prospector contacts.** Yesware does not say whether these addresses are checked before you get them.

Giggal.ai is an email verification tool. It checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. On catch-all addresses, it returns a deliverable or undeliverable result for 1 credit each. It also verifies addresses behind 15 secure email gateways, such as Proofpoint and Mimecast.

Pricing is $9.90 per 10,000 emails, pay as you go, and credits never expire. You get 1,000 free credits with no card when you sign up. You can check your campaign CSV in the [bulk email verifier](/bulk-email-verifier) before you upload it to Yesware. To test one address, use the free [email checker](/email-checker), which needs no sign-up.

## Questions people ask about Yesware

### Is Yesware free?

Yesware has a Free plan at $0. It includes basic open and attachment tracking, 10 campaign recipients a month and the Meeting Scheduler. Tracking on the Free plan covers only emails sent in the last 24 hours. Paid plans start at $15 a seat a month on annual billing, or $19 on monthly billing. There is also a 14-day trial with no credit card.

### Who owns Yesware?

Vendasta acquired Yesware in October 2022, according to Yesware's About page. Yesware was founded in 2010.

### Does Yesware work with Outlook?

Yes, with a Microsoft 365 account hosted directly by Microsoft. It works in Outlook on the web and in Outlook 2016 desktop or later. It does not work with GoDaddy-hosted Outlook accounts.

### Can recipients tell their email is tracked by Yesware?

Yesware says no, because the tracking pixel is invisible. If a recipient has images turned off, their mail app may ask whether to load images. Yesware says this is the same method major email marketing platforms use.

### Does Yesware have an API or a mobile app?

No. Yesware's help center says it has no public API and no mobile app.

### What is Yesware used for?

Salespeople use it to see who opened their emails, send follow-up sequences, reuse templates and book meetings. It runs inside Gmail and Outlook instead of in a separate app.
