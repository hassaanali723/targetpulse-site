---
title: "YAMM (Yet Another Mail Merge): How It Works, Quotas and Pricing"
seoTitle: "YAMM: Yet Another Mail Merge Setup, Quotas, Prices"
description: "What YAMM (Yet Another Mail Merge) is, how to send a mail merge from Gmail and Google Sheets, daily quotas, prices as of 1 December 2026, and tracking."
slug: yamm
date: 2026-12-01
updated: 2026-12-01
keyword: yamm
image: /blog/covers/yamm.webp
imageAlt: "YAMM guide cover: 20 recipients a day on the free plan, 1,500 a day on Pro with Google Workspace, and 2014 as the year YAMM opened in Google's add-on store"
---

YAMM stands for Yet Another Mail Merge. It is an add-on for Google Sheets that sends a personal email to each row of a spreadsheet, from your own Gmail account. You write the message once as a Gmail draft, and YAMM fills in each person's name and other details.

This guide explains how YAMM works, how to install it, how to send your first mail merge, and what each plan allows. Every fact comes from YAMM's own website, help center and Google Workspace Marketplace listing, checked on 1 December 2026. Giggal.ai is not affiliated with YAMM, and we have not used the product ourselves. Install counts and similar numbers are YAMM's own claims.

![YAMM homepage hero: Mail merge for Gmail, with four points about sending mass emails from Google Sheets, real-time tracking, follow-ups and personalized attachments, and a Try for free button](/blog/shots/yamm-homepage.webp)
Screenshot of yamm.com, taken 1 December 2026.

## What is YAMM?

YAMM is a mail merge tool for Gmail and Google Sheets. A mail merge takes one message and a list of people, then sends each person a separate copy with their own details filled in. "Dear Ana" goes to Ana. "Dear Ben" goes to Ben. Nobody sees the other addresses.

YAMM's full name in Google's store is "Yet Another Mail Merge: Mail Merge for Gmail". People search for it as "yamm", "yamm for gmail" and "yet another mail merge". All three mean the same product at yamm.com.

### Who makes YAMM

A company called Talarian makes YAMM. The footer of YAMM's help center reads "Copyright © 2026 Talarian Sàrl". Talarian also makes other Google Workspace tools, such as Awesome Table and Form Publisher.

YAMM's [About page](https://yamm.com/about) tells its history:

- In 2011, a large company was moving to Google Apps and needed a way to run mail merges. A script was written to send personal emails from Google Sheets through Gmail.
- The script was shared for free online and spread by word of mouth.
- YAMM launched in Google's add-on store in March 2014. YAMM says that was the first day the store opened to add-ons for Docs and Sheets.
- Paid plans followed in August 2014.
- Talarian was created in 2015.

YAMM says it "has been installed more than 16 million times". Its Marketplace listing shows 16M+ installs.

### What does YAMM mean?

The letters stand for Yet Another Mail Merge. The tool is also called "YAMM for Gmail" because it sends through Gmail.

## How YAMM works: a Google Sheet plus a Gmail draft

YAMM joins two things you already have in a Google account:

1. **A Google Sheet with your list.** Each row is one person. Each column holds one detail, such as an email address, a first name or a company.
2. **A Gmail draft with your message.** You write it in Gmail like any email. Where a detail should go, you type a marker such as `{{First name}}`.

When you start the merge, YAMM reads each row and replaces every marker with the value from that row. It then sends the finished email from your Gmail account. The emails go out under your name and your address, not a shared sending server.

After sending, YAMM writes a status into a new column called **Merge status**. That column shows whether each email was sent, opened, clicked, answered or bounced. A bounce is an email that came back because it could not be delivered.

![Five steps of a YAMM mail merge: build the sheet, write a Gmail draft with markers, send a test, start the merge from the Extensions menu, read the Merge status column](/blog/fig-yamm-steps.webp)

## How to install YAMM

YAMM is installed from the Google Workspace Marketplace. This is Google's store for apps that add features to Gmail, Sheets, Docs and other Google apps. Our guide to the [Google Workspace Marketplace](/blog/google-workspace-marketplace) explains how installs and permissions work in general.

### Install YAMM on your own account

These steps come from YAMM's [Install YAMM](https://yamm.com/help/usage/setup/install-yamm/) help page. They work for a personal @gmail.com account and for a single Google Workspace account.

1. Open the YAMM listing in the Google Workspace Marketplace.
2. Click **Install**. If you are a Google Workspace admin, click **Individual install** instead.
3. Choose the Google account that should get YAMM, then click **Continue**.
4. Click **Select all** to grant the permissions, then click **Continue**.
5. Open a Google Sheet. Go to **Extensions** > **Yet Another Mail Merge: Mail Merge for Gmail** > **Start Mail Merge**.

### Install YAMM for a whole Google Workspace domain

A Google Workspace admin can install YAMM for everyone at once. YAMM's help page says you need the Super Admin role. Without it, the **Admin install** button does not appear.

1. Open the YAMM listing in the Marketplace and click **Admin install**.
2. In the **Admin install** window, click **Continue**.
3. Choose who gets YAMM: everyone in the organization, or certain groups or organizational units.
4. Agree to the Terms of Service and Privacy Policy, then click **Finish**.

YAMM says to "allow up to 24 hours for YAMM to reach every user in the domain". Users do not need to install or approve anything themselves.

### What YAMM asks permission to do

The Marketplace listing shows 13 Google permissions. These five give YAMM the most access:

- See, edit, create, and delete all your Google Sheets spreadsheets
- Read, compose, and send emails from your Gmail account
- Send email as you
- See and download your contacts
- Allow this application to run when you are not present

YAMM's pricing FAQ says it "only asks for the Google permissions it needs" and links to a guide that explains each one. The same page says YAMM "never stores your Gmail drafts or the content of your spreadsheet". It says the only recipient addresses it keeps are those of people who unsubscribed or bounced, so it can skip them later.

## How to send your first mail merge with YAMM

This walk-through follows YAMM's [Quickstart](https://yamm.com/help/usage/quickstart/) and its help pages on markers and test emails.

### Step 1: Build the contact list in Google Sheets

Create a new sheet. Put the column names in row 1, and one person per row from row 2. Here is an example list. The addresses use example.com, a domain reserved for examples.

| Email | First name | Company |
| --- | --- | --- |
| ana@example.com | Ana | Northwind Bakery |
| ben@example.com | Ben | Lakeside Dental |
| chloe@example.com | Chloe | Bright Steps Tutoring |

### Step 2: Write the template as a Gmail draft

Open Gmail and click **Compose**. Leave the To field empty, because YAMM fills it from the Email column. Write the subject and body with markers. A marker is a column name inside double curly braces.

```
Subject: {{First name}}, your free trial at {{Company}} ends Friday

Hi {{First name}},

Your trial for {{Company}} ends this Friday.
Reply to this email if you want more time.

Thanks,
Sam
```

YAMM's rules for markers, from its [Personalize content](https://yamm.com/help/usage/create-campaign/personalize-content/) page:

- `{{Column name}}` is the recommended format. YAMM also accepts `<<Column name>>` and `$%Column name%`.
- The marker must match a column name in row 1 of the sheet.
- Case does not matter. `{{first name}}` matches a column called "First Name".
- The marker `{{email address}}` always matches the email column, whatever its title.
- Markers work in the subject line and anywhere in the body.

### Step 3: Send yourself a test

In the sheet, go to **Extensions** > **Yet Another Mail Merge: Mail Merge for Gmail** > **Start Mail Merge**. Pick your draft and click **Send test email**. YAMM fills the markers with data from the first visible row, which is row 2 unless you have applied a filter.

YAMM's help page says "each test email counts against your daily quota". The test arrives in your Gmail inbox within a few seconds to a minute.

### Step 4: Start the merge

Open **Start Mail Merge** again. In the window:

1. Check the column that holds the email addresses.
2. Optionally type a **Sender Name**, which is the name recipients see.
3. Choose your draft in the **Email Template** list. Starred drafts appear first. Click **Refresh** if the draft is missing.
4. Tick **Track emails opened, clicked or bounced** if you want tracking.
5. Click **Send emails**.

YAMM sends one email per row and writes `EMAIL_SENT` in the Merge status column. The tracking report then opens in the sidebar of the sheet.

## YAMM daily quota: how many emails you can send

YAMM limits how many recipients you can email in a rolling 24 hours. The limit depends on your YAMM plan and on the type of Google account you send from.

![YAMM help page titled Your daily quota, with a table of recipients per 24 hours by YAMM plan and Google account type](/blog/shots/yamm-daily-quota.webp)
Screenshot of yamm.com/help, taken 1 December 2026.

| YAMM plan | Google account | Recipients per 24 hours | With personal attachments |
| --- | --- | --- | --- |
| Free | @gmail.com or Google Workspace | 20 | 20 |
| Pro | @gmail.com, or Workspace in a trial or warm-up period | 400 | 100 |
| Pro | Google Workspace, confirmed | 1,500 | 1,500 |

Four rules from YAMM's [daily quota](https://yamm.com/help/resources/daily-quota/) page explain how the count works:

- **It counts recipients, not emails.** One email to one person with two people in Cc counts as three.
- **It resets on a rolling basis.** There is no fixed reset time each day.
- **Tests and aliases count.** Test emails, personal attachments and emails sent from an alias all use quota.
- **New Workspace accounts start lower.** A new Google Workspace account gets a 14-day free trial and then a warm-up period. During both, YAMM caps it at 400 recipients a day.

YAMM's pricing page adds conditions for the 1,500 quota. The Workspace account must have left its trial and started a paid subscription. It must not be a free legacy edition. It must not have sent more than 500 emails in the last 24 hours. And Google must not have rate-limited it.

YAMM's page on [lower quotas](https://yamm.com/help/usage/troubleshooting/quota-issues/) explains when the warm-up ends. Google lifts it at least 60 days after the domain has paid Google USD 100 in total. YAMM says this can take up to 75 days, and only Google can lift the limit. The same page says your quota is shared with other add-ons and scripts on the account.

For a brand new Google account, YAMM's pricing FAQ suggests starting with no more than 100 emails a day.

### Gmail's own limits still apply

YAMM sends through your Gmail account, so Google's limits apply on top of YAMM's. Gmail Help gives a limit of 500 emails a day, and no more than 500 recipients in one email. Google Workspace Admin Help gives a daily limit of 2,000 messages per user for paid Workspace accounts, and 500 for trial accounts.

If you hit Google's limit, Gmail shows "You have reached a limit for sending mail". Google says sending should resume within 1 to 24 hours.

### How to send to more than 1,500 people

YAMM's FAQ gives two options:

1. **Spread the merge over several days.** On a Pro plan, YAMM schedules the remaining emails and sends them when your quota resets.
2. **Use more than one Google account.** Share the sheet with each account and send part of the list from each, one after another. YAMM suggests a reply-to address so all replies reach one inbox.

## YAMM pricing as of 1 December 2026

YAMM has a free plan and paid plans billed once a year. The price depends on the country you are billed in. The figures below are the prices for the United States, from [yamm.com/pricing](https://yamm.com/pricing). They exclude tax.

| Plan | Price in the US | Billed |
| --- | --- | --- |
| Pro with @gmail.com | $6 a month | $72 a year |
| Pro with Google Workspace | $12 a month | $144 a year |
| Team | $12 per user a month | $144 per user a year |

The same US prices apply in the UK, Canada, Australia, Japan and the other countries YAMM lists in that group. YAMM lists different prices for European Union countries and for other regions. Check the pricing page for the price in your billing country.

![YAMM plans and daily quotas as of 1 December 2026: Free 20 recipients a day, Pro gmail.com 400, Pro Google Workspace 1,500, Team 1,500 per user, Unlimited by quote](/blog/fig-yamm-plans.webp)

What each plan includes:

- **Free.** Up to 20 recipients a day for one user. It includes open, click and reply tracking, unsubscribe and bounce tracking, personal attachments and follow-ups. It does not include scheduling.
- **Pro gmail.com.** Up to 400 recipients a day from a personal Gmail account. Adds scheduling.
- **Pro Google Workspace.** Up to 1,500 recipients a day from a Workspace account. Adds scheduling.
- **Team.** For a Google Workspace domain, 1,500 recipients a day per user. YAMM's FAQ says the Team plan covers up to 2,000 users.
- **Unlimited.** For more than 2,000 users. The price is a custom quote.

Billing rules from the same page:

- A user is one Google account. Aliases of your account do not count as extra users.
- Quotes, invoices and custom legal terms need at least 20 users.
- YAMM accepts a purchase order for orders of $2,000 or more.
- Schools, universities and non-profits with 25 or more users can ask sales for a discount.
- Plans renew automatically. YAMM sends a reminder first, and you can turn renewal off.
- You can cancel at any time. The license stays active until the end of the paid period. YAMM does not give prorated refunds. It refunds only in exceptional cases, such as an upgrade from an individual plan to a Team plan. It never refunds subscriptions older than 90 days.

## Tracking: what each YAMM Merge status means

When tracking is on, YAMM updates the Merge status column as results come in. You can reopen the report from **Extensions** > **Yet Another Mail Merge: Mail Merge for Gmail** > **Open tracking report**.

![YAMM Merge status values: SCHEDULED, EMAIL_SENT, EMAIL_OPENED, EMAIL_CLICKED, RESPONDED, BOUNCED, UNSUBSCRIBED and EMAIL_NOT_SENT, each with YAMM's meaning](/blog/fig-yamm-merge-status.webp)

YAMM's [About tracking](https://yamm.com/help/usage/track-campaign/about-tracking/) page is open about the limits of tracking:

- **Opens are estimates.** YAMM uses web beacons, which are tiny images that load when the email is opened. If a reader blocks images, the open is not recorded.
- **Some replies are missed.** A person who replied may still show as `EMAIL_SENT`.
- **Some bounces are missed.** YAMM finds bounces by checking your Gmail inbox, so some domains may not be caught.
- **Shared rows lose detail.** If several people share a row, or are in Cc or Bcc, YAMM sends one email. You can see that it was opened, but not by whom.
- **Only the latest campaign is tracked.** A follow-up or second campaign on the same sheet replaces the earlier tracking.
- **Receipts are kept for about a year** after the last recorded action.
- **Closing the sidebar pauses live updates** to the column until you reopen it.

## Scheduling and follow-ups in YAMM

### Schedule a mail merge

Scheduling needs a Pro plan. In **Start Mail Merge**, click **Schedule**, pick a date and time, then click **Schedule merge**. The rows show `SCHEDULED` until they send. YAMM's [scheduling page](https://yamm.com/help/usage/launch-campaign/schedule-mail-merge/) lists these limits:

- You can schedule up to 2 weeks ahead.
- YAMM checks your sheet every 30 minutes, so a send can be up to 30 minutes late.
- The time uses your browser's time zone, not the sheet's time zone.
- Only one scheduled merge can wait at a time.
- Do not delete the draft or the sheet before all emails go out.

To cancel, sign in at app.yamm.com, click **Mail merges**, open the **Scheduled** tab, click the sheet name and click **Cancel mail merge**. Deleting the status column alone does not cancel it.

### Send a follow-up

Open the tracking report and click the **+** button. Choose who gets the follow-up:

- people who opened the first email
- people who did not open it
- people who did not reply
- everyone

Then pick a follow-up draft and click **Send emails**. You can send it as a new email or as a reply in the same Gmail thread. For the same thread, the subject must match the first email, and you must send from the same account or one of its aliases. YAMM says recipients who bounced or unsubscribed never get a follow-up.

## Bounces and unsubscribes in YAMM

### How YAMM handles bounces

With tracking on, YAMM marks each bounced row as `BOUNCED` and adds the reason as a note in the cell. Bounced emails also get the Gmail label "YAMM - delivery issues". Before your next merge on that sheet, YAMM finds addresses that bounced before and offers to skip them. Its help page calls skipping "recommended, to prevent additional delivery issues".

YAMM's Marketplace listing also says it "stops a mail merge automatically after too many bounces in a row". It does not give the number.

YAMM's [bounce rate](https://yamm.com/help/usage/track-campaign/bounce-rate/) page names three causes of a high bounce rate: an old contact list, emailing people without consent, and going over your quota. It warns that ignoring the rules can lead Google to block your account. For new addresses, it suggests [double opt-in](/glossary/double-opt-in), where a person confirms their address by clicking a link.

### How unsubscribes work

YAMM does not add an unsubscribe link for you. You insert one in your draft, and tracking must be on. When someone clicks it, they see a page that says "Unsubscription was successful", and their row changes to `UNSUBSCRIBED`.

Each unsubscribed address goes onto your unsubscribe list. You can see and edit it on the **Unsubscriptions** page of the YAMM web app. When you start a new merge, YAMM finds those addresses in your sheet and offers to skip them.

## YAMM vs Gmail's built-in mail merge

Gmail has its own mail merge feature, which Google used to call [Gmail multi-send](/glossary/gmail-multi-send). It is built into Gmail on the web, with no add-on. These facts come from YAMM's pages and Google's Gmail Help page on mail merge.

| | YAMM | Gmail mail merge |
| --- | --- | --- |
| Personal @gmail.com accounts | Yes | No, only some paid Workspace plans |
| Daily limit | 20, 400 or 1,500 recipients, by plan | 1,500 recipients |
| Markers in the subject line | Yes | No, Google says merge tags do not work in subjects |
| Your own column names as markers | Yes | Yes, with a linked Google Sheet |
| Open and click tracking in the sheet | Yes | Not described in Google's help page |
| Scheduling | Yes, on Pro plans | No, Google says it cannot be used with scheduled send |
| Unsubscribe link | You add it to the draft | Gmail adds it to every email |

## How to uninstall YAMM and remove its access

YAMM's [Uninstall](https://yamm.com/help/usage/setup/uninstall/) page gives these steps for your own account:

1. Open any Google Sheet.
2. Go to **Extensions** > **Add-ons** > **Manage add-ons**.
3. Find **Yet Another Mail Merge**, open its options menu and choose **Uninstall**.
4. Click **Uninstall app** to confirm.

YAMM says this "removes its app access permissions from your Google account". If an admin installed YAMM for the domain, only an admin can remove it. The admin needs the Google Workspace Marketplace administrator privilege, and the change can take up to 24 hours to reach all users.

## YAMM and email verification

YAMM sends from your own Gmail account, so every bounce counts against that account. Gmail Help lists "Messages you sent couldn't be delivered" as an error that appears when many emails have invalid addresses. YAMM itself warns that a high bounce rate can get the account blocked. A [hard bounce](/glossary/hard-bounce) happens when the address does not exist, so removing bad addresses before you send is the simplest fix.

YAMM only flags an address after it bounces once. It does not check addresses before the first send. To check a list first, export the Email column as a CSV file and run it through a [bulk email verifier](/bulk-email-verifier). Then keep only the rows marked deliverable in your sheet.

Giggal.ai is one such tool. It checks syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists, without sending an email. It returns a deliverable or undeliverable result on catch-all addresses, for 1 credit each. It costs $9.90 per 10,000 emails, pay as you go, and credits never expire. New accounts get 1,000 free credits with no card.

## Questions people ask about YAMM

### Is YAMM free?

Yes, there is a free plan. It sends to up to 20 recipients a day and includes tracking and follow-ups. Scheduling and higher quotas need a paid Pro plan.

### Does YAMM work with a personal Gmail account?

Yes. YAMM works with personal @gmail.com accounts and Google Workspace accounts. On a paid plan, a personal Gmail account can send to up to 400 recipients a day. A confirmed Workspace account can send to up to 1,500.

### Is there a YAMM AI feature?

YAMM has an MCP server. MCP is a standard that lets AI assistants such as Claude or ChatGPT use outside tools. YAMM's [MCP page](https://yamm.com/help/mcp/) says an assistant can use it to send a test, run a mail merge from a Gmail draft and a sheet, and check its progress. It uses the same plan and quota as the add-on. YAMM warns that "once started, a mail merge can't be stopped".

### Can YAMM send attachments?

Yes. YAMM can attach a different file to each person. On a Pro plan, personal attachments lower the quota to 100 recipients a day for a personal Gmail account, or for a Workspace account in a trial or warm-up period. That comes from YAMM's quota page.

### Does YAMM send from my own email address?

Yes. The emails go out from your Gmail account, and YAMM puts them under automatic Gmail labels. You can also send from a Gmail alias and set a separate reply-to address.
