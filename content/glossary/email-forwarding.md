---
title: Email forwarding
seoTitle: "Email Forwarding: How It Works and How to Set It Up"
description: What email forwarding is, whether the sender sees a forward, how to set up automatic forwarding in Gmail, Outlook and Yahoo, and why it can break SPF and DMARC.
slug: email-forwarding
date: 2026-12-01
updated: 2026-12-01
keyword: email forwarding
short: Email forwarding means sending an email you received on to another address. You can forward one email by hand, or set up automatic forwarding so every new email, or only some, goes to another inbox.
related: email-loop, email-alias, spf, dmarc, dkim, email-spoofing
cta: Check the address before you forward mail to it
---

## What is email forwarding?

Email forwarding means sending an email you received on to another address. You can forward one email by hand with the Forward button. You can also set up automatic forwarding, so new emails go to another inbox without you doing anything.

A forwarded email usually has a short prefix such as "Fwd:" at the start of the subject line. Fwd is short for forwarded. The exact prefix depends on the email app. That is why people search for "fwd mail" or "fwd meaning".

Forwarding is different from replying. A reply goes back to the person who wrote to you. A forward goes to someone new, who was not on the email before.

## A simple example

1. **Ana gets an invoice.** A supplier emails an invoice to ana@shop.example.
2. **Ana forwards it.** She clicks Forward, types the address of her accountant, ben@accounts.example, and adds a short note.
3. **Ben gets a new email from Ana.** The subject reads "Fwd: Invoice 2041". The supplier's email is quoted inside, below Ana's note.
4. **The supplier hears nothing.** No message goes back to the supplier. Their copy of the email does not change.
5. **Ana sets up a rule.** She wants every future invoice to go to Ben. She creates a rule that forwards emails from the supplier automatically.

## When you forward an email, does the sender see it?

No. Forwarding an email does not notify the person who sent it. Their copy of the email stays the same, and nothing is added to it.

The standards explain why. [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322), section 3.6.6, describes a forwarded message as "an entirely new message from the forwarder". RFC 5322 is the technical document that sets the format of every email. When you forward, you create and send a new email. The original sender is not a recipient of it.

The original sender can still find out in a few ways:

- **You add them.** If you put their address in To or Cc, they get a copy of the forward.
- **The new recipient tells them.** Ben could reply to the supplier, or forward the email back.
- **A tracking pixel loads.** Some marketing emails contain a tiny invisible image. It reports to the sender's system when the email is opened. If the new recipient opens the forward and their app loads images, that system may record another open. It does not say who opened it.
- **A redirect, not a forward.** With a redirect, the new recipient sees the original sender as the sender. If they reply, the reply goes to the original sender.

The new recipient sees more than people expect. A forward usually includes the original sender's name and address, the date, the subject, and anyone in To and Cc. If the email was part of a long thread, the older replies come along too. Delete anything the new recipient should not read before you click Send.

## The kinds of email forwarding

"Forwarding" covers several different actions. They differ in who does the forwarding and in what the new recipient sees.

### Manual forward

You open an email and click Forward. Your email app creates a new email from you. The old email is quoted in the body. You can add a note and edit the text before sending.

### Forward as attachment

The old email is attached as a file instead of quoted in the body. The file keeps the original header, which is the block of technical details at the top of every email. Support teams and IT staff ask for this when they need to check where an email really came from.

### Automatic forwarding

Your mailbox forwards new emails for you. You turn it on once in your settings, or with a rule. It can forward everything, or only emails that match conditions such as a sender or a subject.

### Server-level forwarding

The mail server forwards the email before it reaches any inbox. This is how many domain forwarding services and "forward-only" addresses work. For example, a business can set info@shop.example to deliver straight to ana@gmail.com. There may be no mailbox at shop.example at all.

### Redirect

A redirect sends the email on without making you the sender. Microsoft's page on [forwarding rules in Outlook](https://support.microsoft.com/en-us/office/use-rules-to-automatically-forward-messages-45aa9664-4911-4f96-9663-ece42816d746) explains the difference. Forwarded messages "appear to be forwarded from you". Redirected messages "appear to come from the original sender". Replies to a redirected email go to the original sender.

![Table of four kinds of email forwarding: manual forward, automatic forward, redirect and server forwarding, with who does each and which sender the new recipient sees](/blog/fig-email-forwarding-types.webp)

A forward is also different from an [email alias](/glossary/email-alias). An alias is an extra address for the same inbox. Forwarding moves a copy to a different inbox.

## What a forwarded email looks like

Email apps add a short block above the old email. The exact words differ by app. Here is an example of the body of a manual forward. All names and addresses are examples.

```
From: Ana Silva <ana@shop.example>
To: Ben Cole <ben@accounts.example>
Subject: Fwd: Invoice 2041

Hi Ben, invoice for November below.

---------- Forwarded message ---------
From: Billing <billing@supplier.example>
Date: Mon, 30 Nov 2026 at 09:12
Subject: Invoice 2041
To: <ana@shop.example>

Please find invoice 2041 attached.
```

The From line at the top is Ana, not the supplier. That is what makes it a forward.

## How to set up automatic email forwarding

These steps come from each provider's help pages, checked on 1 December 2026.

### Gmail

From [Gmail Help](https://support.google.com/mail/answer/10957?hl=en), on a computer:

1. Open Gmail and sign in to the account you want to forward from.
2. In the top right, click **Settings**, then **See all settings**.
3. Click the **Forwarding and POP/IMAP** tab. On some accounts it is called **Forwarding**.
4. In the "Forwarding" section, click **Add a forwarding address**.
5. Type the address you want to forward to. Click **Next**, then **Proceed**, then **OK**.
6. Gmail sends a verification link to that address. Open it in the other account and click the link.
7. Go back to Gmail settings and refresh the page.
8. In the "Forwarding" section, select **Forward a copy of incoming mail to**.
9. Choose what happens to Gmail's copy. Google recommends **Keep Gmail's copy in the Inbox**.
10. At the bottom, click **Save Changes**.

Gmail forwards all new emails except spam. To forward only some emails, turn off automatic forwarding first. Then click **Show search options** in the search box, enter your conditions, click **Create filter**, choose **Forward it** and the address, and click **Create filter** again. To stop forwarding, select **Disable forwarding** and click **Save Changes**.

![Gmail Help page titled Automatically forward Gmail messages to another account, with a list of how automatic forwarding works](/blog/shots/email-forwarding-gmail-help.webp)
Screenshot of support.google.com, taken 1 December 2026.

### Outlook.com

From Microsoft's page on [automatic forwarding in Outlook](https://support.microsoft.com/en-us/office/turn-on-automatic-forwarding-in-outlook-7f2670a1-7fff-4475-8a3c-5822d63b0c8e):

1. Select **Settings** at the top of the page.
2. Select **Mail**, then **Forwarding and IMAP**.
3. Select **Enable forwarding**.
4. Type the forwarding address and select **Save**.

You may be asked to sign in again before the forwarding settings appear.

### New Outlook for Windows and Outlook on the web

1. Select **Settings** at the top of the window.
2. Select **Mail**, then **Forwarding**.
3. Turn on **Enable forwarding** and type the forwarding address.
4. To keep the original in your mailbox, turn on **Keep a copy of forwarded messages**.
5. Select **Save**.

### Classic Outlook for Windows

Classic Outlook uses a rule. From Microsoft's page on forwarding rules:

1. Select **Move**, then **Rules**, then **Manage Rules & Alerts**.
2. Select **New Rule**. Under a blank rule, choose **Apply rule on messages I receive**, then **Next**.
3. Leave all conditions unchecked to forward everything. Select **Next**, then **Yes** to confirm.
4. Check **forward it to people or public group**. To redirect instead, check **redirect it to people or public group**.
5. Edit the rule description to add the address you want to forward to.
6. Select **Next**, add any exceptions, name the rule, and select **Finish**.

### Yahoo Mail

From [Yahoo Help](https://help.yahoo.com/kb/SLN36684.html). Yahoo says you need Yahoo Mail Plus to use forwarding, and it is not available in all regions.

1. Open Yahoo Mail in a desktop browser.
2. Click the **More options** icon, then **Settings**.
3. Click **Mailboxes**.
4. Under "Mailbox list", click your primary mailbox.
5. Under "Auto-forwarding", type the forwarding address.
6. Click **Verify**.
7. Sign in to the other account and follow the instructions sent there.

## Why forwarding can break SPF and DMARC

Forwarding can make email authentication checks fail. A forwarded email can then land in spam, or be rejected, even though the original was fine.

First, three terms:

- **[SPF](/glossary/spf)** is a DNS record where a domain lists the servers allowed to send its email. DNS is the internet's public directory of domain settings.
- **DKIM** is a digital signature added to an email. It proves the email was not changed after it was signed.
- **[DMARC](/glossary/dmarc)** is a DNS record that tells receiving servers what to do when an email fails SPF and DKIM for the domain in the From line.

### What goes wrong

When a server forwards an email, it sends it from its own IP address. An IP address is the number that identifies a server on the internet. The forwarding server is not on the original sender's SPF list. So the next server checks SPF and gets a fail.

![Four steps: a shop sends an email that passes SPF, a school server forwards it from its own IP address, Gmail checks SPF and it fails, and DKIM and ARC can still show the email is genuine](/blog/fig-email-forwarding-spf-fail.webp)

DKIM usually survives forwarding, as long as nothing in the signed part of the email changes. If the forwarder edits the subject or adds a footer, DKIM fails too. When both fail, DMARC fails. If the sender's DMARC policy is set to quarantine or reject, the email can be sent to spam or rejected.

### How forwarders reduce the problem

The SPF standard, [RFC 7208](https://www.rfc-editor.org/rfc/rfc7208), lists fixes in Appendix D. One fix is for the forwarder to rewrite the envelope sender to its own domain. The envelope sender is the hidden return address that servers use for bounces. SPF then checks the forwarder's domain, which passes.

Google's [best practices for forwarding email to Gmail](https://support.google.com/mail/answer/175365?hl=en) give similar advice to forwarding services:

- Change the envelope sender to reference your forwarding domain.
- Avoid changing the body and headers protected by DKIM.
- Do not forward spam. Filter it first.
- Consider a separate domain or IP address for forwarding.

### What ARC does

ARC stands for Authenticated Received Chain. It is defined in [RFC 8617](https://www.rfc-editor.org/rfc/rfc8617), published in July 2019 as an experimental RFC.

In plain words, ARC lets each forwarding server write down what it saw, and sign that note. The forwarder records "SPF, DKIM and DMARC passed when this email reached me". The next server can read that note and check the signature. If it trusts the forwarder, it can accept the email even though SPF now fails.

ARC adds three header lines to the email, as a set:

- **ARC-Authentication-Results** records the checks the forwarder saw.
- **ARC-Message-Signature** is a signature over the email, similar to DKIM.
- **ARC-Seal** signs the ARC headers themselves, so nobody can change them later.

Here is a shortened example. The values are examples, and the signatures are cut.

```
ARC-Seal: i=1; a=rsa-sha256; d=school.example; s=arc; cv=none; b=Kx9...
ARC-Message-Signature: i=1; a=rsa-sha256; d=school.example; s=arc; h=from:to:subject:date; b=Pq2...
ARC-Authentication-Results: i=1; mx.school.example; spf=pass smtp.mailfrom=shop.example; dkim=pass header.d=shop.example; dmarc=pass header.from=shop.example
```

The `i=1` means this is the first forwarder in the chain. A second forwarder would add a set with `i=2`. ARC does not force any receiver to accept an email. Each receiver decides whether to trust the forwarders it sees.

## Forwarding loops

A forwarding loop happens when forwarding rules send an email in a circle. For example, account A forwards to account B, and account B forwards back to account A. Mail servers detect this and stop it, usually with a bounce message. Our page on the [email loop](/glossary/email-loop) explains the errors and how to fix them.

Before you turn on forwarding, check that the destination does not forward back to you.

## Security risks of email forwarding

Forwarding rules are a known target for attackers. MITRE ATT&CK, a public list of attack methods, describes it as technique [T1114.003, Email Forwarding Rule](https://attack.mitre.org/techniques/T1114/003/).

The pattern is simple. An attacker gets into a mailbox, often with a stolen password. They add a rule that forwards every email, or only emails about payments, to an address they control. MITRE notes that the rule can keep sending mail "even after compromised credentials are reset". In Microsoft environments, attackers can also hide the rule from Outlook and most admin tools.

### How to check your account for forwarding you did not set up

- **Gmail.** Google shows a notice saying "You are forwarding your email to" an address for the first week after forwarding is turned on. If you see it and did not set it up, Google says to change your password right away and turn off forwarding. Also check **Settings**, then **See all settings**, then [Filters and Blocked Addresses](https://support.google.com/mail/answer/6579?hl=en), for filters that forward.
- **Outlook.com and Outlook on the web.** Check **Settings**, then **Mail**, then **Forwarding**. Also check **Mail**, then **Rules**, for rules that forward or redirect.
- **After any break-in.** Change the password, sign out other sessions, then check forwarding and rules. A password change alone does not remove a rule.

### What companies do about it

Companies can block automatic forwarding to outside addresses. In Microsoft 365, the outbound spam policy controls this. The default setting is called "Automatic - System-controlled". Microsoft says that in 2021 it changed to mean "Off - Forwarding is disabled" for new organizations. For organizations that already used it before then, it can still allow forwarding. When forwarding is blocked, the sender gets this error, according to [Microsoft's documentation](https://learn.microsoft.com/en-us/defender-office-365/outbound-spam-policies-external-email-forwarding):

```
5.7.520 Access denied, Your organization does not allow external forwarding. Please contact your administrator for further assistance. AS(7555)
```

The same Microsoft page says admins can see who forwards mail to outside addresses. They use the Auto forwarded messages report.

Microsoft 365 also limits an inbox rule that redirects mail to 10 recipients. Microsoft's [Exchange Online limits](https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits) page says a rule with more than 10 cannot be applied.

## Email forwarding and email verification

A forwarding address has to work, or every forwarded email bounces. Gmail and Yahoo send a verification email to the new address first, so a typo is caught. Some server-level and domain forwarding tools may not have this step.

Before you point a forward at an address, check it. Our free [email checker](/email-checker) checks one address for syntax, the domain's DNS and MX records, catch-all status, and whether the mailbox exists. It does not send an email.

"Redirect mail" can also mean a postal service that sends your letters to a new home address. That is a different service from email forwarding.

## Questions people ask

### What does Fwd mean in an email?

Fwd means forwarded. The email was sent on to you by someone who received it first. Some email apps write it as "FW:".

### If I forward an email, will the sender know?

No. Forwarding sends a new email from you. The original sender gets no message and their copy does not change. They only find out if you or the new recipient tell them.

### Can I forward an email without the original sender's address showing?

Yes. In a manual forward, delete the quoted header block before sending. The new recipient then only sees the text you leave in.

### What is the difference between forwarding and redirecting?

A forward comes from you. A redirect keeps the original sender as the sender, and replies go to them. Outlook rules offer both.

### Why do my forwarded emails go to spam?

The forwarding server is not on the original sender's SPF list, so SPF fails. If DKIM also fails, DMARC fails. DKIM keeps passing only if the forwarder does not change the signed parts of the email.

### Can my company see that I forward my email?

In Microsoft 365, admins can see automatic forwarding to outside addresses in the Auto forwarded messages report. Your company may also block that kind of forwarding.

### Does Gmail forward spam?

No. Gmail Help says automatic forwarding sends all new messages except spam.
