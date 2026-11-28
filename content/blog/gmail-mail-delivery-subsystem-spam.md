---
title: "Mail Delivery Subsystem in Gmail: Real Bounce, Spam or a Hacked Account?"
seoTitle: "Gmail Mail Delivery Subsystem Spam: How to Stop It"
description: "Mail Delivery Subsystem is Gmail's bounce sender. Tell a real bounce from spoofing, a hacked account or phishing, and stop the flood of bounces."
slug: gmail-mail-delivery-subsystem-spam
date: 2026-11-29
updated: 2026-11-29
keyword: mail delivery subsystem
image: /blog/covers/gmail-mail-delivery-subsystem-spam.webp
imageAlt: "Mail Delivery Subsystem emails in Gmail: four causes (real bounce, spoofing, hacked account, phishing), the googlemail.com sender domain, and the Show original view"
---

Mail Delivery Subsystem is the name on Gmail's bounce messages. A bounce message is an automatic email that says another email could not be delivered. Gmail sends these from the address mailer-daemon@googlemail.com, usually with the subject "Delivery Status Notification (Failure)".

One of these after you sent something is normal. A flood of them for emails you never wrote usually means a spammer used your address on their spam. Less often, someone is sending spam from your account. And some emails only pretend to be bounces, to make you click a link.

![Which Mail Delivery Subsystem case do you have: a real bounce comes from mailer-daemon@googlemail.com and is in your Sent folder; spoofing bounces come from other servers and are not in Sent; a hacked account shows mail in Sent or deleted from it; a phishing copy comes from a fake domain](/blog/fig-gmail-mail-delivery-subsystem-spam-cases.webp)

## What is Mail Delivery Subsystem in Gmail?

When you send an email, your mail provider hands it to the recipient's mail server. A mail server is a computer that receives and stores email for a domain. The domain is the part of an address after the @, such as gmail.com.

If the other server refuses the email, Gmail tells you. It writes you an automatic email that explains what went wrong. Google's help page [Fix bounced or rejected emails](https://support.google.com/mail/answer/6596) says to look for an email from "Mail Delivery Subsystem (mailer-daemon@googlemail.com)" in your Inbox or Spam.

![Gmail Help page Fix bounced or rejected emails, step 1 tells you to check for an email from Mail Delivery Subsystem (mailer-daemon@googlemail.com) with the subject Delivery Status Notification (Failure)](/blog/shots/gmail-mail-delivery-subsystem-google-help.webp)
Screenshot of support.google.com, taken 29 November 2026.

### Why the sender is called Mail Delivery Subsystem

A mailer-daemon is the program on a mail server that sends these automatic notices. Our [mailer-daemon glossary entry](/glossary/mailer-daemon) explains the term in more detail.

The name is older than Gmail. Sendmail, an older open-source mail server program, uses it too. Its source code sets "Mail Delivery Subsystem" as the sender name on the bounces it creates.

Exim, another common mail server, names its bounces "Mail Delivery System" by default, per the [Exim documentation](https://www.exim.org/exim-html-current/doc/html/spec_html/ch-main_configuration.html). So "mail delivery system" emails are the same kind of message from a different server program.

### Why the address ends in googlemail.com

Google's help page [Getting someone else's mail](https://support.google.com/mail/answer/10313) says mail to gmail.com and googlemail.com goes to the same place. Some countries use googlemail.com addresses. Gmail's bounces come from the googlemail.com address even when yours ends in gmail.com.

### Is Mail Delivery Subsystem spam?

A real Mail Delivery Subsystem email is not spam. It is a delivery report from Google. But spoofing, a hacked account and phishing can all fill your inbox with emails that look the same.

## The 4 reasons you get Mail Delivery Subsystem emails

### 1. A real bounce for an email you sent

You sent an email, and the recipient's server refused it. The bounce names the failed address and gives a code, such as `550 5.1.1`. Your original email is in your Sent folder. The fix depends on the code, explained in the table further down.

### 2. A flood of bounces for emails you did not send (spoofing)

A spammer sends thousands of emails and types your address in the From field. This is called spoofing. The sender address on an email can be forged, so spoofing needs no access to your account.

Many of those spam emails go to addresses that do not exist. Some receiving servers accept the email first and check the address later. When the check fails, they send the bounce to the From address, which is yours. These unwanted bounces are called [backscatter](/glossary/backscatter).

Google's help page [Someone is sending emails from a spoofed address](https://support.google.com/mail/answer/50200) covers this case. Spammers create these emails outside Gmail, so Gmail cannot stop them from using your address. Google's advice is to report the bounces as spam.

![Gmail Help page Someone is sending emails from a spoofed address, with the sections I'm getting bounces for emails I didn't send, There are emails in Spam sent from my address, and My friends and family say that I sent them spam](/blog/shots/gmail-mail-delivery-subsystem-spoofing-help.webp)
Screenshot of support.google.com, taken 29 November 2026.

Because the spam did not leave through Gmail, these bounces usually come from other servers. The sender looks like MAILER-DAEMON@ or postmaster@ followed by many different domains. Nothing matching them is in your Sent folder.

### 3. Bounces for spam sent from your hacked account

If someone has your password, they can send spam from your real account. Many of those emails bounce, and Gmail reports each failure to you. These bounces come from mailer-daemon@googlemail.com, because Gmail really did try to deliver them.

Signs of this case:

- emails you did not write appear in your Sent folder
- friends say they got strange emails from you
- a bounce says you reached your daily sending limit
- Google sent you a security alert about a new sign-in

An attacker can delete what they sent, so an empty Sent folder does not fully clear the account.

A related cause is a forwarding rule. If your Gmail forwards mail to an address that no longer works, each forwarded email can bounce back to you. You will see this as bounces for mail you received, not mail you wrote.

### 4. A phishing email that copies a bounce

Phishing is an email that tries to trick you into giving away a password or other private data. Some phishing emails copy the look of a mail system notice. In November 2025, Malwarebytes [described one such campaign](https://www.malwarebytes.com/blog/news/2025/11/phishing-emails-disguised-as-spam-filter-alerts-are-stealing-logins). The emails said messages were pending and offered a button to move them to the inbox. The button led to a fake sign-in page that asked for the password.

A real Gmail bounce never asks you to sign in. Google's page [Avoid & report phishing emails](https://support.google.com/mail/answer/8253) says emails from Google won't ask you to enter the password for your account. Gmail's error texts point to Google help pages on support.google.com, not to sign-in forms.

## How to tell which Mail Delivery Subsystem case you have

Work through these steps on one of the bounces. Do not click any link or button inside it while you check.

![What to do when Mail Delivery Subsystem emails flood your Gmail: step 1 read one bounce, step 2 check Sent, step 3 check the account, step 4 clean up](/blog/fig-gmail-mail-delivery-subsystem-spam-steps.webp)

### Step 1: Read the sender address

Click the sender name at the top of the email to see the full address. Then look at the domain after the @.

- **mailer-daemon@googlemail.com**: Gmail tried to send this email and failed. Either you sent it, an app connected to your account sent it, or someone used your account.
- **MAILER-DAEMON@ or postmaster@ at other domains**: another server is reporting a failure. If you did not send to that server, this points to spoofing.
- **An odd address with a Google-like name**, such as a free mailbox or a random domain: treat it as phishing.

### Step 2: Read the failed address and the code

Every bounce names the address that could not be reached. Do you know this person? A bounce for a client you emailed this morning is real. A bounce for a stranger, for an email you never wrote, points to spoofing or a hacked account.

Then find the code. It looks like `550 5.1.1` or `421 4.7.0`. The table further down explains the common ones.

### Step 3: Open "Show original" in Gmail

"Show original" displays the full header of the email. The header is the hidden part of an email that records where it came from and which servers handled it. Google's page [Trace an email with its full header](https://support.google.com/mail/answer/29436) gives these steps for a computer:

1. From a browser, open Gmail.
2. Open the bounce email.
3. Next to Reply, click More, then **Show original**.
4. The full header opens in a new window.
5. To save it, click **Copy to clipboard**.

What to look for:

- **Authentication results.** SPF, DKIM and DMARC are checks that confirm an email came from the domain it claims. Google's [Troubleshoot DKIM issues](https://support.google.com/a/answer/11612790) page says this view shows whether an email passed DKIM. The Authentication-Results line lists all three. A fake bounce fails them or names an unrelated domain.
- **The Return-Path line.** Real bounces are sent with an empty return address, written `<>`. The mail standard [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321#section-4.5.5) requires this for delivery failure notices. A "bounce" with a normal return address should make you suspicious.
- **The attached original email.** Most bounces include a copy of the email that failed. Its Received lines record each server it passed through. If none of them is a Google server, the email never left through Gmail. That is spoofing.

To read it more easily, paste the header into our [email header analyzer](/email-header-analyzer) or Google's Admin Toolbox Messageheader tool.

On Android, Google's page [Check if your Gmail message is authenticated](https://support.google.com/mail/answer/180707) gives a shorter check. Open the email and tap **View details**, then **View security details**. An authenticated email shows "Mailed by" and "Signed by" lines.

### Step 4: Check your Sent folder

Open **Sent** in the left menu. Or search Gmail for `from:me` and the failed address, for example `from:me to:j.smith@example.net`. Both `from:` and `to:` are standard Gmail search operators, listed on Google's page [Refine searches in Gmail](https://support.google.com/mail/answer/7190).

- The email is in Sent and you wrote it: a real bounce. Go to the code table.
- The email is in Sent and you did not write it: your account was used. Do the account checks below.
- The email is not in Sent, and the bounce came from another server: spoofing. Your account is fine.

### An example of a spoofing bounce

The example below shows the parts that matter in a backscatter bounce. It uses the default sender name and subject of the Exim mail server. Other servers word their bounces differently. All names, domains and IP addresses are made up for this example.

```text
From: Mail Delivery System <MAILER-DAEMON@mx1.example.net>
To: you@gmail.com
Subject: Mail delivery failed: returning message to sender
Return-Path: <>

<j.smith@example.net>: 550 5.1.1 Recipient address rejected: User unknown

------ This is a copy of the message, including all the headers. ------
Received: from unknown (HELO pc7) ([198.51.100.23])
        by mx1.example.net
From: you@gmail.com
To: j.smith@example.net
Subject: Your parcel is waiting
```

The bounce comes from example.net, not googlemail.com. The original went to a stranger with a spam subject. Its Received line starts at an unknown computer, not a Google server. Your account did not send it.

## Check your Gmail account for signs of a hack

Do these checks if the bounces come from mailer-daemon@googlemail.com, or if Sent has emails you did not write. Menu names come from Google's current help pages.

If you find anything you did not set up, change your password first. Then remove the item.

### Recent security events

Google's page [Secure a hacked or compromised Google Account](https://support.google.com/accounts/answer/6294825) gives these steps:

1. Go to your Google Account (myaccount.google.com).
2. Tap **Security & sign-in**.
3. On the "Recent security events" panel, select **Review security events**.
4. If an event was not you, select **No, it wasn't me** and follow the steps on screen.

Google's phishing help page adds one tip. If a security email that looks like it is from Google might be fake, go directly to myaccount.google.com/notifications. Do not click the link in the email.

### Devices signed in to your account

Google's page [See devices with account access](https://support.google.com/accounts/answer/3067630) gives these steps:

1. Go to your Google Account.
2. Tap **Security & sign-in**.
3. On the "Your devices" panel, select **Manage all devices**.
4. Tap a device you do not recognize, then **Sign out**.

### Gmail's own sign-in log

At the bottom right of your Gmail inbox on a computer, click **Details**. This opens the "Activity on this account" page. Google's page [Last account activity](https://support.google.com/mail/answer/45938) says it shows the last 10 IP addresses that accessed your Gmail and the access type. The access type can be a browser, a phone or a mail program using POP or IMAP. If you do not recognize an entry, Google says someone might have access to your account.

### Gmail settings an attacker can change

Google's [Gmail security tips](https://support.google.com/mail/answer/7036019) list the settings to check. In Gmail, click **Settings**, then **See all settings**, and open these tabs:

| Tab | What to check | Why it matters |
|---|---|---|
| Accounts and Import | "Send mail as" and "Grant access to your account" | Extra addresses or delegates can send mail as you |
| Filters and Blocked Addresses | Filters that "Forward to" an unknown address or "Delete it" | A hidden filter can copy or delete your mail |
| Forwarding and POP/IMAP | Forwarding to an unknown account | Forwarding sends a copy of every new email elsewhere |

A delegate is a person you allow to read, send and delete email in your account. Google's page [Delegate & collaborate on email](https://support.google.com/mail/answer/138350) says to change your password right away if you find one you did not add.

### Linked apps with access to your account

Some apps can read or send Gmail for you after you approve them. To review them, use Google's page [Manage links between your Google Account & apps from other developers](https://support.google.com/accounts/answer/13533235):

1. Go to your Google Account's linked apps page (myaccount.google.com/linkedapps).
2. Select **Access to your Google Account**, then the app.
3. Select **See details** and review its access.
4. To remove it, select **Remove access**, then **Confirm**.

An app password is a 16-digit code that lets an older mail program sign in. Google's page [Sign in with app passwords](https://support.google.com/accounts/answer/185833) says changing your Google Account password revokes all of them.

### If you found something

1. Change your password. Google's Gmail security tips say: visit the Account Security page, click **Password** and follow the steps.
2. Turn on 2-Step Verification, so a password alone cannot sign in.
3. Remove the forwarding, filters, delegates and apps you did not set up.
4. Run trusted anti-virus software on your computer. Google's hacked account page recommends this to remove harmful software.
5. Tell your contacts not to open the spam sent in your name.

## How to stop the flood of Mail Delivery Subsystem emails

If you confirmed spoofing, your account is safe. You cannot stop a spammer from using your address, but you can keep the bounces out of your inbox.

### Report the bounces as spam

This is Google's own advice for spoofing bounces. From Google's page [Report spam in Gmail](https://support.google.com/mail/answer/1366858):

1. On your computer, open Gmail.
2. Select one or more of the bounce emails.
3. At the top, click **Report spam**.

If a bounce asks you to sign in or "release" messages, report it as phishing instead. Google's phishing help page gives these steps: open the email, click More next to Reply, then click **Report phishing**.

### Filter the bounces into a label

A filter moves the bounces out of your inbox without deleting them. Steps from Google's page [Create rules to filter your emails](https://support.google.com/mail/answer/6579):

1. In the search box at the top of Gmail, click **Show search options**.
2. In the From field, enter `mailer-daemon OR postmaster`.
3. Click **Search** to check which emails match.
4. At the bottom of the search window, click **Create filter**.
5. Choose what the filter does. Tick **Skip the Inbox (Archive it)**, and tick **Apply the label** to add a label such as "Bounces".
6. Click **Create filter** again.

This filter also catches your real bounces, so look at the label once a day. To catch only other servers, add `-googlemail.com` to the From field. The minus sign excludes matching emails.

Do not block mailer-daemon@googlemail.com, and do not use the "Delete it" filter action. Google's page [Block an email address in Gmail](https://support.google.com/mail/answer/8151) says all future emails from a blocked sender go to Spam. Either way, you would lose the real bounces for your own emails.

### If you use your own domain: set up SPF, DKIM and DMARC

With your own domain, such as you@yourshop.com, you can ask receiving servers to refuse the fake emails. Fewer fake emails get through, so fewer of them bounce back to you. You do this with three DNS records. DNS is the public system that stores each domain's settings.

| Record | What it does | Example value |
|---|---|---|
| SPF | Lists the servers allowed to send email for your domain | `v=spf1 include:_spf.google.com ~all` |
| DKIM | Adds a signature to each email that proves it came from your domain | A key your email provider gives you |
| DMARC | Tells receiving servers what to do with email that fails SPF and DKIM | `v=DMARC1; p=reject; rua=mailto:dmarc@yourshop.com` |

The SPF example is for a domain that sends only through Google Workspace. Use the value your own email provider gives you.

Google's page [Set up DMARC](https://support.google.com/a/answer/2466580) says to set up SPF and DKIM at least 48 hours before DMARC. Google's [DMARC rollout guide](https://support.google.com/a/answer/10032473) then recommends three stages:

1. Start with `p=none` for one week. Nothing is blocked. Read the daily reports to find every service that sends for you.
2. Move to `p=quarantine` for a small share of email, such as 1% or 10%. Failing email goes to the recipient's spam folder. Raise the share over time to 100%.
3. If you want the strictest setting, use `p=reject`. Failing email is refused and never delivered.

You can check your record with our [DMARC checker](/dmarc-checker).

### If your address ends in gmail.com

You cannot add DNS records to gmail.com. Google controls that domain. On 29 November 2026, the public DMARC record for gmail.com set the policy `p=none`. That means receiving servers are not asked to block fake gmail.com senders. Google's [Email sender guidelines](https://support.google.com/a/answer/81126) say Gmail will begin using a DMARC quarantine policy for Gmail From addresses. The page gives no date for this. Until it happens, reporting and filtering are the tools you have.

## Reading the code inside a Mail Delivery Subsystem email

Every bounce has a code with two parts, such as `550 5.1.1`. The first digit tells you the type. Under the mail standard [RFC 3463](https://www.rfc-editor.org/rfc/rfc3463), a 4 means a temporary failure and a 5 means a permanent failure.

The table uses the wording from Google's list of [Gmail SMTP errors and codes](https://support.google.com/a/answer/3726730). You see this wording when the recipient also uses Gmail. Other providers, such as Microsoft, write their own text next to the same codes.

| Code | Gmail's wording (shortened) | What it means | What to do |
|---|---|---|---|
| 550 5.1.1 | The email account that you tried to reach does not exist | The address is wrong or was deleted | Check the spelling. Ask the person for their current address |
| 553 5.1.2 | We weren't able to find the recipient domain | The part after the @ is wrong | Fix the domain, for example gmal.con to gmail.com |
| 550 5.2.1 | The email account that you tried to reach is inactive | The account is no longer in use | Use another way to reach the person |
| 552 5.2.2 | The recipient's inbox is out of storage space and inactive | The inbox is full and unused | Contact the person another way |
| 550 5.4.5 | Daily user sending limit exceeded | You reached your daily sending limit | Wait up to 24 hours. If you did not send that much, check for a hack |
| 550 5.7.1 | This message is likely unsolicited email | Gmail's spam filter blocked it | Remove spam-like content, then send again |
| 550 5.7.26 | This email has been blocked because the sender is unauthenticated | The sending domain failed SPF and DKIM | Fix SPF and DKIM on your domain |
| 421 4.7.0 | Suspicious due to the very low reputation of the sending IP address | A temporary block on the sending server | Send later. Ask your provider if it repeats |
| 501 5.5.4 | HELO/EHLO argument invalid | The sending device named itself wrongly | Common with printers and scanners. Contact your email provider |

For the full list of hard and soft bounce codes, including Microsoft's, see [hard bounce vs soft bounce](/blog/hard-bounce-vs-soft-bounce).

## What to do when your own emails bounce

The code table covers the error itself. Google's page Fix bounced or rejected emails adds these fixes for the common causes:

- **The address does not exist.** Check for typos such as gmal.con, quotation marks, dots at the end or spaces.
- **Your email looked like spam.** Links, attachments or requests for personal information can trigger spam filters. So can one email to a large group. Google suggests sending to a Google Group address instead.
- **You reached the sending limit.** Personal Gmail accounts get this error above 500 emails a day, or one email to more than 500 recipients. Google's [Gmail sending limits](https://support.google.com/mail/answer/22839) page says you can send again within 1 to 24 hours.
- **The recipient's server has a temporary problem.** Send again later.
- **A HELO/EHLO error.** This usually comes from a printer, scanner or fax machine that sends email. Your email provider or admin needs to fix the device.

If you send to many people, such as a newsletter, check your list first. Each address that does not exist comes back as one more Mail Delivery Subsystem email.

## Mail Delivery Subsystem emails and email verification

Email verification cannot stop spoofing bounces. You did not send those emails, so there is nothing to verify.

It can prevent real bounces from addresses that do not exist. Giggal.ai checks an address before you send to it: the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. An MX record names the server that receives email for a domain. No email is sent during the check.

To check one address before you send, use the free [email checker](/email-checker). It needs no sign-up. For whole lists, Giggal.ai costs $9.90 per 10,000 emails, pay as you go, and new accounts get 1,000 free credits with no card.

## Questions people ask about Mail Delivery Subsystem

### Is Mail Delivery Subsystem a virus?

No. It is the name Gmail uses on automatic bounce messages. A real one only reports a failed email. An email can fake the name, though, so do not open attachments or sign-in links in a bounce you do not expect.

### What does "Delivery Status Notification (Delay)" mean?

It means the email has not been delivered yet, but the server is still trying. The standard for these reports, [RFC 3464](https://www.rfc-editor.org/rfc/rfc3464), calls this action "delayed". You do not need to resend yet. If delivery later fails, another notice may follow with "(Failure)" in the subject.

### Will changing my password stop the bounces?

Only if your account was hacked. Spoofing needs no password, so a new password does not stop spoofing bounces. It is still a safe step if you are unsure.

### What is the difference between Mail Delivery Subsystem and Mail Delivery System?

They are the same kind of message, a bounce. Only the server program differs. Gmail and sendmail use "Mail Delivery Subsystem", and Exim uses "Mail Delivery System".
