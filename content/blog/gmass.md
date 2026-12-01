---
title: "GMass: What It Is, How It Sends From Gmail, and Pricing"
seoTitle: "GMass: How It Works in Gmail, Limits and Pricing"
description: "What GMass is, how its Chrome extension sends mass email through your Gmail account, setup, the settings box, limits and prices as of 1 December 2026."
slug: gmass
date: 2026-12-01
updated: 2026-12-01
keyword: gmass
image: /blog/covers/gmass.webp
imageAlt: "GMass guide cover: 50 emails a day during the 7-day free trial, $29.95 for the Standard plan billed monthly in the US, and Chrome only with no mobile app"
---

GMass is a Chrome extension that sends mass email from inside Gmail. It adds its own send button to the Gmail compose window. When you click it, GMass sends a separate, personal copy of your email to each person on a list. The emails go out from your own Gmail or Google Workspace account.

This guide explains what GMass is, how it sends, how to set it up, what the settings do, and what it costs. Every fact comes from GMass's own website, help guides, Chrome Web Store listing and Google Workspace Marketplace listing, checked on 1 December 2026. Giggal.ai is not affiliated with GMass, and we have not used the product ourselves. User counts are GMass's own claims.

![GMass homepage hero: One button to send any kind of email campaign, with a mock Gmail inbox showing a Choose your contact list box and a Connect to spreadsheet button](/blog/shots/gmass-homepage.webp)
Screenshot of gmass.co, taken 1 December 2026.

## What is GMass?

GMass is an email sending tool that works inside Gmail. Its homepage says it sends "newsletters, announcements, cold email campaigns, and transactional email from inside Gmail". Cold email means email to people who have not heard from you before, such as sales outreach. Transactional email means messages tied to an action, such as a receipt.

Some people search for it as "g mass" or "gmass email". All of these mean the same product at gmass.co.

Facts about the company and product, from its own pages:

- **Company.** The site footer reads "© 2026 GMass, Inc." The homepage says GMass has been building since 2015.
- **Developer.** The Chrome Web Store lists Ajay Goel as the developer of the extension.
- **Users.** The Chrome Web Store listing shows 400,000 users. The homepage gives the same figure.
- **Main product.** GMass's FAQ calls the Chrome extension its main product. The listing name is "GMass: Powerful mail merge for Gmail".

### GMass for Gmail on the Google Workspace Marketplace

GMass also has a Gmail add-on called "GMass for Gmail™" in the Google Workspace Marketplace. Its listing shows 1M+ installs. The listing says the add-on "must be paired with the GMass Chrome extension for full functionality". It also says "the Chrome extension is needed to launch email campaigns". So the add-on alone does not send campaigns.

## How GMass sends email through your Gmail account

GMass does not send your campaign from its own mail servers by default. Its FAQ says the emails go out from Gmail's servers through your own account. Each email appears in your Sent Mail folder, as if you had sent it by hand.

To do this, GMass connects to the Gmail API. An API is a way for one program to ask another program to do something. Here, GMass asks Gmail to create and send each message for you. You give GMass this access when you sign in with Google during setup.

Three facts follow from this design:

1. **Recipients see your address.** The email comes from your Gmail or Workspace address, not a GMass address.
2. **Gmail's limits apply.** Google limits how many emails one account can send a day. GMass works inside those limits unless you connect another sending server.
3. **Replies come to your inbox.** People reply to you in Gmail as normal.

On data, GMass's FAQ says "we don't store the contents of your email messages". It says GMass does store recipient addresses and subject lines, so it can show open and click reports.

GMass can also send through an outside SMTP server instead of Gmail. SMTP is the standard protocol mail servers use to pass email to each other. GMass's FAQ says this can handle "a few hundred thousand recipients". When an SMTP server is connected, the settings box lets you pick Gmail or SMTP for each campaign.

## What you need to use GMass

GMass's [Quickstart Guide](https://www.gmass.co/quickstart-guide) lists two requirements:

- **Google Chrome on a desktop computer.** The guide says GMass does not work on mobile devices.
- **A Gmail or Google Workspace account.** Personal @gmail.com accounts and paid Workspace accounts both work.

GMass does not describe support for Outlook, Yahoo or other mail services. Its FAQ says you need a Gmail or Google Workspace account.

## How to install GMass and send a first campaign

These steps follow GMass's Quickstart Guide. The menu and button names are GMass's own.

### Step 1: Install the Chrome extension

1. Open the GMass listing in the Chrome Web Store and click **Add to Chrome**.
2. Click **Add extension**.

### Step 2: Connect your Google account

1. Chrome sends you to Gmail. In the pop-up, click **Sign up with Google**.
2. Choose your Google account.
3. Click **Allow** on the permission request.
4. Allow Chrome notifications if you want campaign alerts.
5. Click **Close Window**. GMass offers a short built-in tour.

### Step 3: Prepare a Google Sheet

Create a sheet with one column per detail and one person per row. GMass's guide uses column names such as FirstName, LastName and EmailAddress. Your column names become your merge fields. A merge field is a placeholder that GMass replaces with each person's value.

| EmailAddress | FirstName | City |
| --- | --- | --- |
| ana@example.com | Ana | Denver |
| ben@example.com | Ben | Austin |
| chloe@example.com | | Boston |

This example list uses example.com, a domain reserved for examples. Chloe's first name is blank on purpose, to show the fallback rule below.

### Step 4: Connect the sheet in Gmail

1. In Gmail, click the **Google Sheets** button next to the search bar. GMass adds this button.
2. The first time, click **Sign up with Google** and **Allow** to give GMass access to Sheets and Drive.
3. Click the **Google Sheets** button again and pick your sheet from the list.
4. Click **Connect to Spreadsheet**.

GMass's guide says the normal Gmail Send button is hidden after you connect. This stops you from sending the campaign as one email without the merge.

### Step 5: Write and personalize the email

Write the message in the normal Gmail compose window. To add a merge field, type `{`. A list of your column names appears. Pick one, such as **FirstName**.

You can add a fallback after a pipe character `|`. GMass uses the fallback when a cell is blank. In this example, Chloe would get "Hi there":

```
Subject: {FirstName|Hi there}, a question about {City}

Hi {FirstName|there},

We are opening a new office in {City} next month.
Would a 15-minute call next week work for you?
```

### Step 6: Check the settings and send

Click the small **down arrow** next to the GMass button to open the settings box. For a first test, the defaults are fine. The guide suggests sending your first campaign to your own addresses. Then click the **GMass** button. GMass shows a confirmation when the emails go out.

To see results, click the **dashboard icon** next to the Gmail search box for recent campaigns. Click the **chart icon** for the full web report, which you can share.

## The GMass settings box, option by option

The settings box is where most of GMass's features live. This table summarizes GMass's [guide to the settings box](https://www.gmass.co/blog/users-guide-to-the-gmass-settings-box/), updated 21 November 2026.

| Section | Option | What it does |
| --- | --- | --- |
| Top buttons | Spam Solver | Sends test copies to several accounts to estimate inbox, spam or promotions placement |
| Top buttons | Link Checker | Checks every link in the message |
| Testing | Send Test | Sends a test to addresses you choose, with personalization applied |
| Message | Unsubscribe Link | Inserts an unsubscribe link at the cursor |
| Tracking | Track opens and clicks | Both are on by default |
| Action | Send emails or Create Drafts | Sends one email per person, or makes drafts for you to review |
| Auto Follow-Up | Follow-up stages | Sends follow-ups to people who did not open, reply or click |
| Schedule | Time, Speed, Repeat | Sends later, spreads sends over days, or repeats on a schedule |
| Advanced | Verify | Checks each address before sending |
| Advanced | A/B Test | Sends versions to parts of the list and can send the winner to the rest |
| Advanced | Suppression | Skips people from past campaigns, or chosen addresses and domains |
| Advanced | Reply-To | Sends replies to a different address |

Two settings need a short explanation:

- **Create Drafts.** GMass writes one personal draft per person into your Drafts folder and sends nothing. This lets you read each email before it goes out.
- **Send as replies.** Under Advanced, GMass can add the email to your last conversation with each person, instead of starting a new thread.

## GMass sending limits

GMass works inside Google's daily limits when it sends through Gmail. Google's own pages give these figures:

- **Personal Gmail.** Gmail Help gives a limit of 500 emails a day.
- **Google Workspace.** Google's admin help gives 2,000 messages a day per user, and 500 during a Workspace trial.

GMass adds its own limit during the free trial. Its FAQ says the trial lasts 7 days and allows 50 emails a day. Its [sending limits article](https://www.gmass.co/g/limits) says that on the trial "you're still limited to sending 50 emails/day with GMass", even on a Workspace account. For paid plans, the pricing page says all plans "include unlimited emails", with the note that "breaking limits depends on individual account configuration".

### What GMass does when you reach Gmail's limit

GMass's limits article describes three behaviors:

1. **It spreads a large campaign over several days.** Its example is 10,000 recipients sent at 2,000 a day for 5 days from a Workspace account. The **Speed** option under Schedule can spread a campaign over even more days.
2. **It pauses when Gmail pushes back.** If GMass sees bounces caused by the limit, it pauses the campaign for a few hours and tries again.
3. **It warns you after repeated failures.** GMass alerts you after 30 failed send attempts. It says this may mean the account can no longer send.

GMass's article also says a new Gmail account is sometimes limited to 10 emails right after it is created. That figure is GMass's own observation, not a published Google limit.

## GMass pricing as of 1 December 2026

GMass shows prices in local currency, based on the visitor's country. The prices below are the US prices, from [gmass.co/pricing](https://www.gmass.co/pricing?country=US) with the country set to US.

![GMass pricing page in US dollars with annual billing selected: Standard $20 a month or $249 a year, Premium $29 a month or $349 a year, Professional $49 a month or $599 a year](/blog/shots/gmass-pricing.webp)
Screenshot of gmass.co/pricing, taken 1 December 2026.

| Plan | Billed monthly | Billed yearly | Included |
| --- | --- | --- | --- |
| Standard | $29.95 a month | $249 a year | Mail merge, tracking, sequences and follow-ups, verification, Spam Solver |
| Premium | $39.95 a month | $349 a year | Standard, plus API and Zapier, A/B testing, triggered emails, MultiSend |
| Professional | $59.95 a month | $599 a year | Premium, plus high-priority support and email support |
| Team, 5 users | $175 a month | $1,750 a year | Every feature |
| Team, 10 users | $295 a month | $2,950 a year | Every feature |
| Team, 25 users | $725 a month | $7,250 a year | Every feature |
| Team, 50 users | $1,350 a month | $13,500 a year | Every feature |
| Team, 100 users | $2,200 a month | $22,000 a year | Every feature |

On the yearly plans, the pricing page shows a rounded monthly figure: $20 for Standard, $29 for Premium and $49 for Professional.

Other pricing facts from GMass's own pages:

- **Free trial.** 7 days, 50 emails a day. The pricing page says "No credit card required" to try GMass.
- **Price change.** GMass's [January 2026 notice](https://www.gmass.co/blog/price-changes-jan-2026/) raised Standard from $25 to $29.95 a month and Premium from $35 to $39.95. Professional went from $55 to $59.95. Yearly plans rose too: Standard from $225 to $249, Premium from $325 to $349, and Professional from $525 to $599. The new prices took effect on 1 January 2026.
- **SMTP usage.** The same notice says its SMTP billing did not change: the first 10,000 emails are free, then $5 per 10,000.
- **PayPal.** The pricing page offers PayPal for people who do not want to enter a card.

## GMass MultiSend is not Gmail multi-send

The names look alike, but they are different features.

- **GMass MultiSend** is inbox rotation. GMass's [MultiSend article](https://www.gmass.co/blog/multisend-distributed-campaigns/) describes it as "distributing a single email campaign across multiple email accounts". For example, 1,000 recipients across 10 accounts means 100 emails from each account. Replies go to the account that sent each email. GMass says you can read them together in its Reply Project tool.
- **Gmail multi-send** was Google's own name for a Gmail feature that sends a separate copy to each person on the To line. Google now calls it mail merge. Our glossary entry on [Gmail multi-send](/glossary/gmail-multi-send) explains it.

On plans, GMass's pricing page lists "Inbox Rotation (MultiSend)" on Premium, Professional and team plans. The MultiSend article says the main sending account needs a Professional or Team plan. The two pages differ, so check the pricing page before you buy for this feature.

## GMass, YAMM and Gmail mail merge compared

People who search for GMass often compare it with [YAMM](/blog/yamm), a mail merge add-on for Google Sheets, and with Gmail's built-in mail merge. The table lists facts from each tool's own pages. It does not rank them.

![GMass, YAMM and Gmail mail merge facts side by side: maker, how each runs, personal Gmail support, free use, daily cap, merge fields in subject, follow-ups and unsubscribe link](/blog/fig-gmass-vs-yamm-vs-gmail.webp)

The main differences in how they run:

- **GMass** is a Chrome extension. You work in Gmail, and the list can be a Google Sheet or addresses you type.
- **YAMM** is a Google Sheets add-on. You start the merge from the sheet, and the message is a Gmail draft.
- **Gmail mail merge** is built into Gmail on the web. It needs certain paid Google Workspace plans, and it allows 1,500 recipients a day.

## GMass and email verification

The GMass settings box has a **Verify** option under Advanced. GMass's guide says it "tests each address for validity before sending to them". The pricing page lists "Free email address verification" on every plan.

If you want to check a list before you connect it, our page on [verifying email lists for GMass](/verify-for/gmass) walks through that workflow step by step. You can also check a single address on the free [email checker](/email-checker), with no sign-up.

Giggal.ai checks syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists, without sending an email. It returns a deliverable or undeliverable result on catch-all addresses, for 1 credit each. It verifies addresses behind 15 secure email gateways, such as Proofpoint and Mimecast. It costs $9.90 per 10,000 emails, pay as you go, and credits never expire. New accounts get 1,000 free credits with no card.

## How to remove GMass

GMass has two parts that can be installed: the Chrome extension and the Google account access you gave it.

**Remove the Chrome extension.** Google's Chrome Web Store Help gives these steps:

1. Open Chrome on your computer.
2. At the top right, select **More**, then **Extensions**, then **Manage extensions**.
3. Find GMass and select **Remove**.
4. Select **Remove** again to confirm.

You can also right-click the GMass icon to the right of the address bar and select **Remove from Chrome**.

**Remove GMass's access to your Google account.** The sign-in step gave GMass access to your Google account. Google's Account Help explains how to remove it: open myaccount.google.com/linkedapps, select the app, select **See details**, then select **Remove access** and confirm.

**Remove the Gmail add-on.** If you installed GMass for Gmail from the Marketplace, open workspace.google.com/marketplace/myapps. Select the options icon for the app, choose **Uninstall**, then confirm with **Uninstall App**.

## Questions people ask about GMass

### What is GMass used for?

GMass is used to send one email to many people from Gmail, with each person getting a separate copy. Its homepage lists newsletters, announcements, cold email campaigns and transactional email.

### Is GMass free?

Not after the trial. GMass offers a 7-day free trial with 50 emails a day. After that, you need a paid plan. In the US, the Standard plan costs $29.95 a month or $249 a year, as of 1 December 2026.

### Does GMass work with Outlook or on a phone?

GMass's Quickstart Guide says you need a Gmail or Google Workspace account and Chrome on a desktop computer. It says GMass does not work on mobile devices. GMass does not describe support for Outlook.

### Will GMass send from my own email address?

Yes, by default. GMass's FAQ says emails go out from Gmail's servers through your account, and you can see them in your Sent Mail folder. If you connect an SMTP server, you can choose to send through it instead.

### Does GMass have an AI or MCP feature?

GMass's site says it now has an MCP server for use with Claude or ChatGPT. MCP is a standard that lets AI assistants use outside tools. GMass's settings box guide also lists a ChatGPT option that drafts a template with follow-ups.
