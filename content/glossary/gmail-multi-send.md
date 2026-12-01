---
title: Gmail multi-send
seoTitle: "Gmail Multi-Send: Now Mail Merge, Limits and Setup"
description: "Gmail multi-send mode is now called mail merge. Who has it, how to turn it on, the 1,500 a day limit, and how it differs from Bcc and from mail merge add-ons."
slug: gmail-multi-send
date: 2026-12-01
updated: 2026-12-01
keyword: gmail multi-send
short: Gmail multi-send was a Gmail mode that sends a separate copy of one email to each person on the To line. Google has since renamed it mail merge, and it is part of some paid Google Workspace plans.
related: mass-email, undisclosed-recipients, promotional-email, double-opt-in, hard-bounce
cta: Check your list before you send a Gmail mail merge
---

## What is Gmail multi-send?

Gmail multi-send was a mode in Gmail that sends a separate copy of one email to each person on the To line. Google has since renamed it mail merge, and it is part of some paid Google Workspace plans.

Google's Gmail Help now says: "Mail merge replaces multi-send mode in Gmail." Google's admin help says the same thing in other words: "Mail merge was previously called multi-send." So if you are looking for multi-send mode in Gmail today, look for **Use mail merge** instead.

![Gmail Help page titled Send personalized emails with mail merge, with the note: Mail merge replaces multi-send mode in Gmail](/blog/shots/gmail-multi-send-mail-merge-help.webp)
Screenshot of support.google.com, taken 1 December 2026.

## A simple example

Say you run a yoga studio and want to tell 80 members about a new class time. You type their addresses into the To line and turn on mail merge. Then you start the message with "Hi @firstname".

Gmail sends 80 separate emails. Ana's copy says "Hi Ana". Ben's copy says "Hi Ben". Ana cannot see Ben's address. If Ana replies, her reply starts its own thread in your inbox, apart from everyone else's.

Without multi-send, you would put all 80 addresses in To or Bcc. With To, every member sees every other member's address. With Bcc, nobody sees the list, but nobody gets their own name either. Our page on [undisclosed recipients](/glossary/undisclosed-recipients) explains what people see when you use Bcc.

## How Gmail multi-send became mail merge

Google's Workspace Updates blog shows how the feature changed:

1. **July 2022.** Google announced new mass email tools for Gmail on the web: layouts and this sending mode. Each email got a unique unsubscribe link by default.
2. **October 2022.** Google added merge tags to "multi-send emails". These were @firstname, @lastname, @fullname and @email. At that time you turned on "multi-send mode" with a button in the bottom Compose toolbar.
3. **June 2023.** Google let mail merge read data from a Google Sheet. Its post said mail merge "will fully replace multi-send". The button moved from the bottom toolbar to the top right of the compose window.
4. **Today.** Gmail Help and Google's admin help use only the name mail merge.

![Timeline of Gmail multi-send: July 2022 launch, October 2022 merge tags, June 2023 Sheets support and rename, today called mail merge](/blog/fig-gmail-multi-send-history.webp)

## Who has Gmail multi-send (mail merge)?

Google's [mail merge help page](https://support.google.com/mail/answer/12921167?hl=en) lists these plans:

- Google Workspace Individual
- Business Standard and Business Plus
- Enterprise Standard and Enterprise Plus
- Education Standard and Education Plus

Personal @gmail.com accounts are not on the list. Google's October 2022 post also said the feature was "not available to users with personal Google Accounts". Business Starter is not on the list either.

The feature works in Gmail on the web. Google's 2022 posts said it was only for Gmail on the web, not the mobile apps.

### When an admin has turned it off

On a work or school account, the admin controls the feature. Google's admin help gives the setting:

- **Where:** Admin console, **Apps** > **Google Workspace** > **Gmail** > **User settings**.
- **Setting:** **Mail merge**, with a checkbox called **Allow for external recipients**.
- **Default:** On. Sending to external recipients, meaning people outside your organization, is off by default in Enterprise and Education editions. It is on by default in the other editions that have the feature.

Google says setting changes can take up to 24 hours to reach users.

## How to turn on multi-send mode in Gmail today

These are Google's steps for mail merge, from Gmail Help.

**To type the recipients yourself:**

1. Open Gmail and click **Compose**.
2. Add the recipients in the To line.
3. To the right of the To line, click **Use mail merge**.
4. Turn on **Mail Merge**.
5. In the message, type **@** and pick a merge tag, such as @firstname. Press **Enter**.

The built-in tags are @firstname, @lastname, @fullname and @email. Gmail takes the name from Google Contacts. If the person is not in your contacts, Gmail uses the name you typed in the To line. For example, "Lisa Rodriguez <lisa@example.com>" gives Lisa as @firstname and Rodriguez as @lastname.

**To use a Google Sheet:**

1. Click **Compose**, then **Use mail merge**, and turn on **Mail Merge**.
2. Click **Add from a spreadsheet**. Pick the sheet and click **Insert**.
3. Choose the columns for Email, First name and, if you want, Last name.
4. Click **Finish**. The sheet appears in the To line.
5. Type **@** in the message to insert any column as a merge tag.

Google's rules for the sheet: the contact data must be on the first tab, and it must contain only text. If a column header has special characters, use its position instead, such as @A for the first column.

After you send, the message is in your **Sent** folder with a "Sent with mail merge" banner.

### Where is multi-send mode in Gmail?

If you cannot find **Use mail merge** next to the To line, check these points from Google's pages:

- Your account is on one of the plans listed above.
- You are using Gmail in a web browser, not the phone app.
- Your admin has not turned the feature off.
- The message uses rich text. Google says mail merge does not work in plain text mode.
- The message is new. Mail merge cannot be used for replies or forwards.

## Gmail multi-send limits

Google publishes these limits in Gmail Help and in its [Workspace sending limits](https://knowledge.workspace.google.com/admin/gmail/gmail-sending-limits-in-google-workspace?hl=en) page:

| Limit | Number |
| --- | --- |
| Recipients in the To line of one message | 1,500 |
| Recipients a day with mail merge | 1,500 |
| Total sending limit a day for Workspace accounts | 2,000 messages |
| Trial Workspace accounts | 500 messages a day |
| Unique recipients a month | No limit |

The 1,500 mail merge recipients count toward your total daily limit. Google's example: you can send one message to 1,000 people and another to 500. Gmail counts your regular emails and your mail merge emails together. Once that total reaches 1,500 in a day, you cannot send more mail merge emails until the quota resets. The remaining 500 of the 2,000 are kept for regular email.

A mail merge message can have only one address in Cc or Bcc. That address gets a copy of every email, and each copy counts. Google says 500 recipients plus one Bcc address uses 1,000 sends.

### How many emails can I send at once with Gmail?

Without mail merge, a personal Gmail account can send one email to no more than 500 recipients, and 500 emails a day, according to Gmail Help. Google's Workspace limits page allows 2,000 recipients per message, with no more than 500 outside your domain. With mail merge, one message can go to 1,500 people, each as a separate copy.

## What Gmail multi-send cannot do

Gmail Help lists these restrictions:

- **No merge tags in the subject line.** Tags also do not work in linked text or plain text emails.
- **No scheduled send.** Mail merge cannot be used with scheduled send or confidential mode.
- **No other sending domain.** You cannot send a mail merge from a secondary domain or an alias domain.
- **No Cc or Bcc with a sheet.** When the recipients come from a spreadsheet, you cannot add Cc or Bcc. Without a sheet, you can add one Cc or Bcc address.
- **Attachments use a lot of storage.** Each recipient gets a copy of the file. Google's example: a 10 MB file sent to 500 people uses about 5 GB. Google suggests a Google Drive link instead.
- **Missing data stops the send.** If a person has no value for a tag, Gmail shows an error. You can type a default value, such as "friend", or fix the list.

## The unsubscribe link in Gmail multi-send

When mail merge is on, Gmail adds a unique unsubscribe link to the bottom of every email. Gmail Help explains what happens next:

- You get an email notification when someone unsubscribes or subscribes again.
- You cannot download a full list of people who unsubscribed.
- The box you see after sending shows how many recipients have unsubscribed.
- A person who unsubscribed can still get normal emails from you.
- On work or school accounts, people cannot unsubscribe from senders in their own organization.

Our page on [mass email](/glossary/mass-email) covers the bulk sender rules that Gmail, Yahoo and Outlook apply.

## Gmail multi-send vs Bcc vs To

The table shows what each method does for the reader and for you.

![Comparison of Gmail mail merge (multi-send), To or Cc, and Bcc: copies sent, visible addresses, name in greeting, unsubscribe link, replies, and who can use it](/blog/fig-gmail-multi-send-vs-bcc.webp)

## Gmail multi-send vs mail merge add-ons

Before Google built this feature, people used add-ons from the Google Workspace Marketplace to run a mail merge from Gmail. These still exist. One example is [YAMM](/blog/yamm), a Google Sheets add-on. The main differences, from Google's and YAMM's own pages:

- **Personal Gmail.** Gmail's mail merge needs a paid Workspace plan. YAMM also works with personal @gmail.com accounts.
- **Subject line.** Gmail does not allow merge tags in the subject. YAMM does.
- **Scheduling.** Gmail's mail merge cannot be scheduled. YAMM can schedule on a paid plan.
- **Unsubscribe link.** Gmail adds one automatically. In YAMM, you add the link yourself.

### Not the same as GMass MultiSend

GMass, a Chrome extension for Gmail, has a feature called MultiSend. It is a different thing. GMass's MultiSend spreads one campaign across several sending accounts, so each account sends fewer emails. Gmail multi-send sends from one account only.

## Gmail multi-send and bounced emails

Mail merge sends from your own Gmail account, so every bad address on the list bounces back to you. A bounce is an email returned because it could not be delivered. A [hard bounce](/glossary/hard-bounce) means the address does not exist.

Gmail Help lists an error called "Messages you sent couldn't be delivered". It appears when many of your emails have invalid addresses or bounce. Google says you may be able to send again after 24 hours. Checking a sheet before you link it to mail merge helps avoid this. A [bulk email verifier](/bulk-email-verifier) checks each address and marks it deliverable or undeliverable without sending anything.

## Questions people ask

### What is multi-send mode in Gmail?

It was the old name for a Gmail mode that sends a separate copy of one email to each recipient. Google renamed it mail merge in 2023. It is in Gmail on the web for some paid Google Workspace plans.

### How do I enable multi-send mode in Gmail?

Click **Compose**, then click **Use mail merge** to the right of the To line, and turn on **Mail Merge**. If you do not see the button, check that your plan includes it and that your admin has not turned it off.

### Is Gmail multi-send free?

It is included in some paid Google Workspace plans, such as Business Standard. Personal Gmail accounts do not have it.

### Is multi-send the same as Bcc?

No. Bcc sends one message and hides the list. Multi-send sends a separate copy to each person, can add their name, adds an unsubscribe link, and keeps replies in separate threads.
