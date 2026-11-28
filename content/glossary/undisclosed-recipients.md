---
title: Undisclosed recipients
seoTitle: "Undisclosed Recipients: What It Means in Email"
description: What undisclosed recipients means in an email, why the To line shows it, whether it is spam, and how to send one in Gmail, Outlook and Apple Mail.
slug: undisclosed-recipients
date: 2026-11-29
updated: 2026-11-29
keyword: undisclosed recipients
short: Undisclosed recipients is a label in the To line of an email that was sent with every address in the Bcc field. It means the sender hid the list of people who got the email, so you cannot see who else received it.
related: email-sender, email-spoofing, spam-filter, esp, deliverability
cta: Check your list before you send to many people
---

## What is undisclosed recipients?

Undisclosed recipients is a label that appears in the To line of an email when the sender hid all the addresses. The sender put every address in the Bcc field, so nobody can see who else got the email.

"Undisclosed" means not made public. A recipient is a person who receives the email. So the label simply says: this email went to people whose addresses are not shown.

You may also see it written as `undisclosed-recipients:;` with a colon and a semicolon. This is the same thing. It is the raw form of the label, and the next sections explain the two symbols.

The label is not an error, a virus or a sign of hacking on its own. It tells you how the email was addressed, nothing more.

## A simple example

Here is how an email ends up showing undisclosed recipients.

1. **Maria runs a parents' group.** She needs to tell 40 parents that the school trip moved to Friday.
2. **She protects their privacy.** Some parents do not know each other. Maria does not want to share 40 private addresses with the whole group.
3. **She uses Bcc.** She puts all 40 addresses in the Bcc field. She leaves the To field empty.
4. **Her email app fills the To line.** It writes `undisclosed-recipients:;` in the To line, so the line is not empty.
5. **Each parent gets a copy.** Each copy arrives without the Bcc list.
6. **A parent opens it.** The To line shows "undisclosed-recipients". The parent sees Maria's address, but no other parent's address.

![Four steps: the sender fills Bcc, the email app writes undisclosed-recipients in the To line, the Bcc line is removed, and each recipient sees undisclosed recipients](/blog/fig-undisclosed-recipients-steps.webp)

## To, Cc and Bcc: the three address fields

Every email has three fields for addresses. Here is what each one does.

- **To** is for the main people you are writing to.
- **Cc** means carbon copy. It is for people who should see the email but do not need to act.
- **Bcc** means blind carbon copy. It sends a copy to people without showing their address to anyone else.

[Gmail Help](https://support.google.com/mail/answer/6583?hl=en) explains what each recipient can see. Bcc recipients can see the To and Cc addresses. They cannot see each other. If someone clicks Reply all, people in Bcc do not get that reply.

| Field | Who can see the address | Gets replies when someone clicks Reply all |
|---|---|---|
| To | Everyone who gets the email | Yes |
| Cc | Everyone who gets the email | Yes |
| Bcc | Only the sender | No |

Undisclosed recipients only appears when the To and Cc fields have no real address in them. If the sender puts their own address in To and everyone else in Bcc, you see the sender's address in To instead.

## How undisclosed recipients works in the email header

Every email has a header. The header is a block of text at the top of the email. It records who sent it, who it was sent to, and when. Your email app reads the header and shows you the parts that matter, such as From, To and Subject.

The rules for this header are in a standard called [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322). An RFC is a technical document that sets the rules all email programs follow.

### What happens to the Bcc line

RFC 5322 section 3.6.3 describes the Bcc field and three ways to handle it.

1. **The Bcc line is removed.** Every copy goes out without it. Every person on the Bcc line still gets a copy.
2. **Bcc recipients get a separate copy.** The To and Cc people get a copy without the Bcc line. The Bcc people get a copy that still has one. Some programs send each Bcc person a copy that shows only their own address.
3. **The Bcc line stays but is empty.** Everyone gets a copy with an empty Bcc line. This tells them that blind copies went to someone.

In all three ways, the Bcc addresses never reach the people in To and Cc. They are not hidden in those copies. They are not in them at all. Gmail and Outlook both say Bcc recipients cannot see each other's addresses.

### Why the label has a colon and a semicolon

RFC 5322 section 3.4 defines a "group". A group is a name, then a colon, then a list of addresses, then a semicolon. The list can be empty.

`undisclosed-recipients:;` is a group with the name "undisclosed-recipients" and no addresses inside. The colon starts the list. The semicolon ends it. There is nothing between them.

RFC 5322 itself uses this exact idea in its examples. Appendix A.1.3 shows a message with `Cc: Undisclosed recipients:;` and calls it "an empty group".

Some email apps and mail servers add this group when the To line would otherwise be empty. It keeps the header tidy and tells the reader that the real recipients were hidden.

### A raw header example

Here is what the top of such an email can look like when you open its full header. All names, domains and IDs are examples.

```
From: Maria Lopez <maria@parents-group.example>
To: undisclosed-recipients:;
Subject: School trip moved to Friday
Date: Fri, 27 Nov 2026 09:14:02 +0000
Message-ID: <a81f2c90.4471@parents-group.example>
```

Notice what is missing. There is no Bcc line. There are no other parents' addresses. Each copy looks like this one.

## How undisclosed recipients looks in Gmail, Outlook and Apple Mail

Your email app shows whatever the sender's app wrote in the To line. That is why the label looks slightly different from one email to the next.

| What the sender's app wrote | What you usually see in the To line |
|---|---|
| `undisclosed-recipients:;` | undisclosed-recipients, or undisclosed recipients |
| The sender's own address | The sender's address, as if they wrote to themselves |
| A custom group name, such as `Parents:;` | Parents |
| Nothing at all | An empty To line |

Apple confirms this on its side. The [Mail User Guide for Mac](https://support.apple.com/guide/mail/mlhlp1098/mac) says that when you leave To blank and use Bcc, recipients see "Undisclosed-recipients" in the To field.

To see exactly what is in the header, open the full header. The steps are in the next section.

## Is an undisclosed recipients email spam or a scam?

Not by itself. Schools, clubs, landlords and small businesses use Bcc every day to protect people's privacy. The label only tells you the email went to a hidden list.

But spammers also use Bcc. It lets them send one email to many people without showing the list. So treat an undisclosed recipients email the same way you would treat any email you did not expect. Check who sent it and what it asks you to do.

### How to tell a real email from a scam

1. **Check the sender's address, not only the name.** A display name like "Your Bank" can be typed by anyone. Look at the address after it. Is the domain the one you know? The domain is the part after the @.
2. **Ask whether you expected it.** A note from your child's school about a trip makes sense. A prize you never entered does not.
3. **Hover over links before you click.** On a computer, rest the mouse on a link. The real web address appears at the bottom of the window. If it does not match the sender, do not click.
4. **Watch for requests.** Google lists warning signs in its [phishing help page](https://support.google.com/mail/answer/8253?hl=en). They include requests for personal or financial information, links or downloads, and messages that pretend to come from a company or person you trust.
5. **Open the full header.** The full header shows the servers the email passed through. It also records the results of the sender checks called [SPF](/glossary/spf), DKIM and DMARC. These checks tell the receiving server whether the email really came from the domain it claims.

### How to open the full header

These steps come from Google's [header help page](https://support.google.com/mail/answer/29436?hl=en), which covers all three apps.

- **Gmail on a computer:** open the email. Next to Reply, click More, then **Show original**. The full header opens in a new window.
- **Outlook:** open the email. Go to **File**, then **Properties**. The header is in the **Internet headers** box.
- **Apple Mail:** open the email. From the **View** menu, choose **Message**, then **All Headers**.

If the email is a scam, report it. In Gmail, open the email, click More next to Reply, and choose **Report phishing**.

## How to send an email to undisclosed recipients

You do not type "undisclosed recipients" anywhere. You put the addresses in Bcc. The steps below come from each provider's own help pages.

A good habit in all three apps is to put your own address in To. Then the To line shows your address, every Bcc recipient gets a copy, and you get a copy too.

If you want the To line to read "Undisclosed recipients", give your own address that name. RFC 5322 section 3.4 allows a display name before an address in angle brackets. For example, type this in To:

```
Undisclosed recipients <you@yourdomain.example>
```

Recipients see the name "Undisclosed recipients". Your own address gets a copy, as before.

### In Gmail

From [Gmail Help](https://support.google.com/mail/answer/6583?hl=en):

1. Open Gmail on a computer and click **Compose**.
2. In the To field, type your own address.
3. Click **Bcc**. A Bcc field appears.
4. Type the addresses in the Bcc field. Separate them with commas.
5. Add a subject and write your message.
6. Click **Send**.

Gmail Help adds one detail. If your recipients do not use Gmail, they may not see that they were added in Bcc.

### In Outlook

From Microsoft's [Bcc help page](https://support.microsoft.com/en-us/outlook/mail/show-hide-and-view-the-bcc-blind-carbon-copy-field-in-outlook-for-windows):

**New Outlook for Windows**

1. Open a new message.
2. Go to **Options**, then **Show fields**, and select **Show Bcc**.
3. Type your own address in To.
4. Add everyone else on the Bcc line, then send.

**Classic Outlook**

1. Open a new message.
2. If the message opens in its own window, select **Options**, then **Bcc**. If it opens in the reading pane, select **Bcc** on the ribbon.
3. Type your own address in To, add everyone else in Bcc, then send.

![Microsoft Support page with the steps to show the Bcc field in new Outlook for Windows](/blog/shots/undisclosed-recipients-outlook-bcc-help.webp)
Screenshot of support.microsoft.com, taken 29 November 2026.

Microsoft adds two warnings on the same page. Many junk email filters flag messages that use the Bcc box as junk. And if you put a mailing list in Bcc, people who sort mail with rules may find their rules no longer work.

Only you can see who was in Bcc. In classic Outlook, open the message in Sent Items to check.

### In Apple Mail on a Mac

From the [Mail User Guide](https://support.apple.com/guide/mail/mlhlp1098/mac):

1. Open Mail and start a new message.
2. If you do not see the Bcc field, click the **Header Fields** button in the message toolbar. Choose **Bcc Address Field**.
3. Type the addresses in the Bcc field. You can leave To blank.
4. Send the message. Recipients see "Undisclosed-recipients" in the To field.

## How many Bcc recipients you can send to

Bcc addresses count toward your sending limits, just like To and Cc. Google's Workspace page says its per-email limit counts To, Cc and Bcc together. These are the limits the providers publish.

| Account | Per email | Per day | Source |
|---|---|---|---|
| Personal Gmail | 500 recipients | 500 emails | [Gmail Help](https://support.google.com/mail/answer/22839?hl=en) |
| Google Workspace | 2,000 recipients, up to 500 outside your company | 2,000 messages | [Google Workspace Admin Help](https://knowledge.workspace.google.com/admin/gmail/gmail-sending-limits-in-google-workspace?hl=en) |
| Outlook.com with Microsoft 365 | 500 recipients | 5,000 recipients, of which 1,000 people you have not emailed before | [Microsoft Support](https://support.microsoft.com/en-us/office/sending-limits-in-outlook-com-279ee200-594c-40f0-9ec8-bb6af7735c2e) |

A few notes from the same pages:

- **Gmail:** if you go over a limit, Google says you should be able to send again within 1 to 24 hours.
- **Outlook.com:** Microsoft says the limits are lower for people without a Microsoft 365 subscription. New accounts also start with a lower quota that rises over time.
- **Google Workspace trial accounts:** Google sets the daily limit at 500 messages until the account is paid.
- **Work accounts:** your company's administrator can set different limits.

## Why mass Bcc sending hurts deliverability

Deliverability means how many of your emails reach the inbox instead of the spam folder. Bcc works for a note to a few dozen people. It is a poor way to send a newsletter or a promotion to hundreds.

- **Spam filters notice it.** Microsoft says many junk filters flag messages that use Bcc. A [spam filter](/glossary/spam-filter) is the software that decides whether an email goes to the inbox or to spam.
- **No unsubscribe link per person.** Google's [sender guidelines](https://support.google.com/a/answer/81126?hl=en) cover people who send more than 5,000 emails a day to Gmail. Their marketing messages must support one-click unsubscribe. A plain Bcc email from your mailbox has no such link.
- **Dead addresses bounce.** For example, if 30 of your 400 Bcc addresses no longer exist, you get 30 bounce messages. Mail providers count these. Many bounces tell them the list was not checked.
- **Spam complaints count against your own address.** Everyone gets the same email from your personal address. If people mark it as spam, those reports are about your address.

### What to use instead

An [email service provider](/glossary/esp) (ESP) is a tool built to send to many people. It sends a separate copy to each person, with that person's own address in the To line. So no one sees "undisclosed recipients" at all. It can also send from your own domain, set up with SPF, DKIM and DMARC.

| | Bcc from your mailbox | Email service provider |
|---|---|---|
| What the To line shows | Undisclosed recipients, or your address | Each person's own address |
| Unsubscribe link | No | Yes, one per person |
| Bounce handling | You read each bounce by hand | Bounced addresses are removed |
| Sending limits | Your mailbox limits | Built for large lists |
| Personal greeting | No, everyone gets the same text | Yes, such as the first name |

## Undisclosed recipients and email verification

Bcc hides your list from the people on it. It does not tell you whether the addresses on your list still work.

Before a large Bcc send, check the list. An [email checker](/email-checker) tells you whether one address can receive mail, without sending an email. It checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. For a whole list, a [bulk email verifier](/bulk-email-verifier) runs the same checks on every address. Fewer dead addresses means fewer bounces, whichever way you send.

## Questions people ask

### Can I see who else got an undisclosed recipients email?

No. The Bcc line is removed from your copy, so the other addresses are not in your email at all. Only the sender can see them, in their Sent folder.

### If I click Reply all on an undisclosed recipients email, who gets it?

Only the sender, plus any address that is visible in To or Cc. The undisclosed-recipients group has no addresses in it, so nobody else gets your reply. The other Bcc recipients never see it.

### Can a Bcc recipient give themselves away?

Yes. Gmail Help says Bcc recipients can see the To and Cc addresses. If a Bcc recipient clicks Reply all, the To and Cc people get the reply. They then learn that this person also got the email.

### Why does my own sent email show undisclosed recipients?

You sent it with addresses only in Bcc and nothing in To. Your email app filled the To line with the label. Your Bcc list is usually still visible to you in the sent copy.

### Is it rude to send to undisclosed recipients?

No. It protects people's addresses. For a formal note to a small group who all know each other, To or Cc may feel more personal.
