---
title: Email OTP
seoTitle: "Email OTP: How One-Time Codes by Email Work"
description: What an email OTP is, how the one-time code flow works, how long codes last, how safe they are, and why OTP emails do not arrive and how to fix it.
slug: email-otp
date: 2026-11-29
updated: 2026-11-29
keyword: email otp
short: An email OTP is a one-time password that a website sends to your email address. You type the code into the website to prove you can read that inbox, and the code stops working after one use or a short time.
related: greylisting, spam-filter, double-opt-in, email-spoofing, valid-email, spf
cta: Make sure sign-up addresses are real before you send them a code
---

## What is an email OTP?

An email OTP is a one-time password that a website sends to your email address. You type the code into the website to prove that you can read that inbox.

OTP stands for one-time password. It is usually a short number, such as 482913. It works once, and only for a few minutes. After that, it is useless, even if someone else sees it.

People also call it an OTP email, an email one-time password, an email verification code or an email passcode. All of these mean the same thing.

Websites use email OTPs for several jobs:

- signing in without a password
- a second step after the password, often called two-factor authentication
- confirming a new email address at sign-up
- resetting a forgotten password
- confirming a risky action, such as changing the account's email address

## A simple example

Here is a typical email OTP sign-in.

1. **Ali opens a shopping site.** He types his email address, ali@example.net, and clicks Continue.
2. **The site creates a code.** Its server picks a random six-digit number, 482913, and saves it with a time limit.
3. **The site sends an email.** The subject line says "Your sign-in code". The email shows the code in large print.
4. **Ali opens his inbox.** The email arrived a few seconds later. He reads the code.
5. **Ali types the code.** He enters 482913 on the website.
6. **The site checks it.** The code matches, it has not expired and it was not used before. Ali is signed in.
7. **The code no longer works.** If anyone tries 482913 again, the site rejects it.

These names and values are examples.

## How an email OTP flow works, step by step

![Six steps of an email OTP flow: the user enters an email, the server creates a code, the email is sent, the user reads it, enters it, and the server checks it and marks it used](/blog/fig-email-otp-flow.webp)

Behind the scenes, the website's server does four things:

1. **It creates a random code.** It uses a random number generator, so the code cannot be guessed from earlier codes.
2. **It stores the code with a deadline.** The deadline is the time after which the code stops working.
3. **It sends the email.** The email goes out through the site's mail server or an email sending service.
4. **It checks the code you type.** It compares your code, checks the deadline, and checks that the code was not used before. Then it marks the code as used.

Most systems also count wrong guesses. Auth0, a sign-in service, allows three failed attempts. After that, the user must request a new code. The lifetime table below links to its documentation.

## What an OTP email looks like

A clear OTP email is short. This is an example:

```email
From: Example Shop <no-reply@shop.example>
To: ali@example.net
Subject: Your sign-in code: 482913

Your sign-in code is 482913.

It expires in 10 minutes. Do not share it with anyone.
Example Shop staff will never ask you for this code.

If you did not try to sign in, you can ignore this email.
```

If the code is in the subject line, it shows in a phone notification. That is quicker to read. It also means the code can be seen on a locked screen.

## Email OTP codes vs magic links

Some websites send a link instead of a code. You click it and you are signed in. This is called a magic link.

| | One-time code | Magic link |
|---|---|---|
| What you get | A number to type | A link to click |
| Device | Read on your phone, type on your laptop | Usually works only in the same browser that asked for it |
| Phishing risk | Lower than links, according to MDN | Teaches users to click links in emails |
| Link scanners | Not affected | A security scanner may open the link first and use it up |

MDN, Mozilla's developer documentation, says a code "is considered more secure than using links in emails". It also says a magic link "requires the user to complete the process on the same device and in the same browser" ([MDN](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/OTP)).

The link scanner problem is real. Some mail providers open every link in an incoming email to check it for danger. Supabase, a developer platform, warns that this scan can use up the one-time link. The user then sees a "Token has expired or is invalid" error. Its suggested fix is to send a code instead ([Supabase](https://supabase.com/docs/guides/auth/auth-email-templates)).

## How long does an email OTP stay valid?

There is no single rule. Each service picks its own time limit. Here are the defaults from official documentation:

| Service | Default code lifetime | Other limits |
|---|---|---|
| Auth0 email OTP | 3 minutes | 3 wrong attempts, then a new code is needed. Only the last code sent works |
| Microsoft Entra External ID (guest users) | 30 minutes | Sessions expire after 24 hours |
| Supabase email OTP | 1 hour | Six-digit code. One new code every 60 seconds. More than one day is "strongly discouraged" |

Sources: [Auth0](https://auth0.com/docs/authenticate/passwordless/authentication-methods/email-otp), [Microsoft Learn](https://learn.microsoft.com/en-us/entra/external-id/one-time-passcode), [Supabase](https://supabase.com/docs/guides/auth/passwordless-login/auth-email-otp).

What about NIST? NIST is the US standards body that writes the main digital identity guidelines, SP 800-63B. Its rules for codes sent to a phone say the sign-in must be completed within 10 minutes, and the code must be at least six digits. But NIST does not allow email for that kind of sign-in at all, as the next section explains. So NIST sets no lifetime for email sign-in codes.

Auth0 also gives a rule for longer lifetimes. If codes last longer, they should also have more digits. Otherwise an attacker has more time to guess a short code.

## Is email OTP secure?

Email OTP is better than a password alone. It is weaker than authenticator apps and passkeys. Here is why.

### What NIST says about email

NIST SP 800-63B states: "Email SHALL NOT be used for out-of-band authentication". "Out-of-band" means a code sent through a second channel, such as a text message to your phone. NIST gives three reasons email is not safe enough for this ([NIST SP 800-63B, section 3.1.3.1](https://pages.nist.gov/800-63-4/sp800-63b.html)):

- An email account can often be opened with only a password.
- Email can be read in transit or on mail servers along the way.
- Email can be sent to the wrong place by attacks on DNS. DNS is the internet's address book for domain names.

The same section says that codes sent to confirm an email address, and recovery codes, are not sign-in steps. So the ban does not apply to them. Confirming an address at sign-up with a code is fine under these rules.

### Email account takeover

An email OTP proves only one thing: the person can read that inbox. If an attacker gets into the inbox, they get every code too. They can then reset passwords on other sites that send codes to the same address.

So email OTP is only as safe as the email account. The inbox itself needs strong protection, such as a passkey or an authenticator app.

### Phishing

A phishing page is a fake copy of a real sign-in page. The user types the code into the fake page. The attacker passes it to the real site within seconds and signs in.

Email codes cannot stop this. NIST says any code that a person types in by hand "SHALL NOT be considered phishing-resistant" (section 3.2.5 of the same document). The same is true for text message codes and authenticator app codes.

### Email spoofing

Attackers also send fake OTP emails that pretend to come from a real company. The fake email asks the user to "confirm" the code by replying or by visiting a link. A real service never needs you to send a code back to it. Faking the sender is called [email spoofing](/glossary/email-spoofing).

## Email OTP vs authenticator apps and passkeys

| Method | How it works | Phishing-resistant? | Main weakness |
|---|---|---|---|
| Email OTP | A code is sent to your inbox | No | Anyone who controls the inbox gets the code |
| SMS OTP | A code is sent by text message | No | NIST lists SIM change and number porting as risks |
| Authenticator app | An app makes a new code every 30 seconds | No | The code can still be typed into a fake page |
| Passkey | Your device signs in with a key pair tied to the real website | Yes | Not every site and device supports it yet |

The 30-second interval is the default that RFC 6238 recommends for authenticator apps ([RFC 6238](https://www.rfc-editor.org/rfc/rfc6238)). An RFC is a public technical document that sets an internet standard. The FIDO Alliance, the group behind passkeys, describes them as "always strong and phishing-resistant" ([FIDO Alliance](https://fidoalliance.org/passkeys/)). A passkey only works on the site where it was created, so a fake site cannot use it. MDN also recommends passkeys over OTPs for general sign-in.

### When email OTP is a good choice

- Confirming that a new user owns the address they typed at sign-up.
- Signing in to low-risk accounts, such as a newsletter or a shop with no saved card.
- A backup method, when the user has lost their phone or passkey.
- Guest access, where the user has no account with you. Microsoft uses it this way for guests.

### When email OTP is a poor choice

- Banking, payments, health records and admin accounts. Use passkeys or an authenticator app.
- Accounts where the email inbox is the main thing to protect. Sending the code to the same inbox does not add a second factor.
- Users whose email arrives slowly, such as company servers that use greylisting. A code that arrives late may already have expired.

## How to send email OTP codes: rules for website owners

If your website sends the codes, these rules come from the sources on this page.

- **Use each code once.** NIST says a verifier must accept a code as valid only once (NIST SP 800-63B, section 3.1.3.2). Mark it as used straight away.
- **Accept only the newest code.** When the user asks for a new code, cancel the older ones. Auth0 works this way.
- **Limit wrong guesses.** Lock the code after a few failed tries. Auth0 allows three.
- **Limit how often codes can be requested.** Supabase allows one new code every 60 seconds by default. This stops one person from flooding an inbox.
- **Keep the lifetime short.** If you make it longer, make the code longer too.
- **Help the browser fill in the code.** Add `autocomplete="one-time-code"` to the input box. MDN lists this value for one-time codes sent by SMS, email or an app ([MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete)).
- **Say what the code is for.** Name the action in the email, such as "sign in" or "change your email address". Tell the user to ignore the email if they did not ask for it.
- **Send a code, not only a link.** Link scanners cannot use up a code, as Supabase explains above.

## Why OTP emails do not arrive, and how to fix it

This is the most common complaint about email OTP. Here are the causes in the order to check them.

### 1. The email went to spam or junk

A [spam filter](/glossary/spam-filter) may move the code to the spam folder. Check there first.

**In Gmail on a computer:** in the left-side menu, click More, then Spam. Tick the email and click Not spam at the top ([Google](https://support.google.com/mail/answer/1366858)). Adding the sender to your Google Contacts also keeps their mail out of Spam.

**In Outlook.com:** open the Junk Email folder, select the email and choose "It's not junk" ([Microsoft](https://support.microsoft.com/en-us/outlook/mail-goes-to-the-junk-folder-by-mistake)). To trust the sender in future, open your Safe senders settings, and under "Safe senders and domains" select "Add safe sender" ([Microsoft](https://support.microsoft.com/en-US/office/safe-senders-in-outlook-com-470d4ee6-e3b6-402b-8cd9-a6f00eda7339)).

### 2. The address has a typo

If you typed ali@gmial.com, the code went to a domain that is not yours. Nothing will ever arrive. Go back, check the address letter by letter and request a new code.

### 3. The receiving server delayed it (greylisting)

Some mail servers turn away the first email from an unknown sender and accept it when the sender tries again. This is called [greylisting](/glossary/greylisting). RFC 6647, the standard that describes it, notes that some mail servers "do not retry failed delivery attempts for an hour or more" ([RFC 6647](https://www.rfc-editor.org/rfc/rfc6647)). A code that lasts 3 minutes will have expired before it arrives.

**Fix for users:** wait a few minutes, then request a new code. **Fix for senders:** send OTP emails from a mail server that retries quickly.

### 4. You requested several codes

Many services accept only the newest code. Auth0's documentation says "Only the last OTP (or link) issued will be accepted". If you click Resend twice and then type the code from the first email, it fails. Use the code from the most recent email.

Some services also limit how often you can ask. Supabase allows one new code every 60 seconds by default.

### 5. The sender's domain is not set up correctly

Gmail requires every sender to set up SPF or DKIM for their sending domain ([Google](https://support.google.com/a/answer/81126)). These are DNS records that prove an email really comes from that domain. Without them, OTP emails are more likely to be rejected or filtered. This one can only be fixed by the company that sends the code.

### 6. A filter or forwarding rule moved it

A rule in your inbox may move the email to another folder or forward it away. Check your filters and rules, and search your whole mailbox, including Trash, for the sender's name.

## Why verifying the address at sign-up matters for OTP delivery

An OTP can only be as reliable as the address it is sent to. If a user mistypes their address at sign-up, every future code goes to the wrong place. The user is locked out and contacts support.

Bad addresses also hurt the sender. Each code sent to an address that does not exist bounces back. A bounce is a notice from the receiving server that the email could not be delivered. Codes sent to typo domains or temporary inboxes fill the logs with failed deliveries. This makes it harder to see real delivery problems.

Two checks at sign-up prevent most of this:

1. **Check the address before the account is created.** A verification check finds typos, domains that accept no mail, and mailboxes that do not exist. The [email validation API](/email-validation-api) on Giggal.ai runs this check from a sign-up form. It checks syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists, without sending an email. An MX record names the server that receives a domain's email. A catch-all domain accepts mail for any address, even ones that do not exist.
2. **Then send a confirmation code.** This proves the person owns the inbox. A [valid email address](/glossary/valid-email) can still belong to someone else.

The first check tells you the address can receive mail. The second check tells you the user can read it. You need both.

## Questions people ask

### What does OTP mean in email?

OTP means one-time password. In email, it is a short code a website sends to your inbox. You type it into the website to prove you own the address.

### How many digits is an email OTP?

Most services use six digits. NIST's rules for codes sent through a second channel require at least six digits. Some services let the owner choose the length.

### Why did my OTP expire before I used it?

The code has a short time limit, set by the service. It may be as short as 3 minutes. If the email arrived late, or you used an older code, request a new one and use it right away.

### Is email OTP safer than SMS OTP?

Neither one is phishing-resistant. Each has its own extra risk. Text message codes can be stolen through a SIM change or a number transfer, which NIST lists as risks to check. Email codes can be stolen by anyone who gets into the inbox. NIST does not allow email as a second-channel sign-in method. It allows text messages, but lists them as a "restricted" method with extra conditions. For important accounts, use an authenticator app or a passkey instead.

### Can I sign in with an email OTP if I lost access to my email?

No. The code only goes to that inbox. Recover the email account first with your provider, or use another method the website offers, such as a recovery code.
