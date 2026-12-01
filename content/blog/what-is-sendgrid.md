---
title: "What Is SendGrid? Email API, Marketing Campaigns, Login and Pricing"
seoTitle: "What Is SendGrid? Email API, Login and Pricing"
description: "What SendGrid is, who owns it, how its email API and SMTP relay work, how to log in and create API keys, and what each plan costs as of 1 December 2026."
slug: what-is-sendgrid
date: 2026-12-01
updated: 2026-12-01
keyword: what is sendgrid
image: /blog/covers/what-is-sendgrid.webp
imageAlt: "What is SendGrid guide cover: Twilio bought SendGrid in 2019, the free trial sends 100 emails a day, and Email API Essentials starts at $19.95 a month"
---

SendGrid is a cloud service that sends email for websites, apps and marketing teams. A developer connects an app to SendGrid, and SendGrid delivers the app's emails, such as password resets and receipts. Marketers can also use it to design and send newsletters. Its full name today is Twilio SendGrid, because the communications company Twilio owns it.

This guide explains what SendGrid does, how its email API works, how to log in, how API keys work and what each plan costs. Every fact comes from Twilio's own website and SendGrid documentation, checked on 1 December 2026. Giggal.ai is not affiliated with SendGrid or Twilio, and we have not used the product ourselves. Volume and uptime figures are Twilio's own claims.

Looking for the SendGrid login? The official sign-in pages are `login.sendgrid.com` and `www.twilio.com/login`. Both are explained in the login section below.

![Twilio SendGrid homepage with the headline SendGrid loves Twilio, We moved in together on Twilio.com, and buttons to Start for free and View Pricing](/blog/shots/what-is-sendgrid-homepage.webp)
Screenshot of twilio.com/en-us/sendgrid, the SendGrid homepage, taken 1 December 2026.

## What is SendGrid?

SendGrid is an email delivery platform. It runs the mail servers, so you do not have to. Your software hands each message to SendGrid, and SendGrid passes it on to Gmail, Outlook, Yahoo and every other mailbox provider.

SendGrid handles two kinds of email:

- **Transactional email.** A message one person triggers by doing something, such as signing up, buying or resetting a password. Order confirmations are the most common example.
- **Marketing email.** A message you send to many people at once, such as a newsletter or a sale announcement.

Twilio says the platform delivers more than 200 billion emails every month. On 1 December 2026, sendgrid.com redirected to twilio.com/en-us/sendgrid, which shows a notice that the SendGrid website has moved to twilio.com. The notice says the same products, documentation and resources remain available and supported there.

## Who owns SendGrid?

Twilio owns SendGrid. Twilio is a US company that sells APIs for SMS, voice calls, WhatsApp and email. According to [Twilio's press release](https://www.twilio.com/en-us/press/releases/twilio-completes-acquisition-sendgrid), it completed its purchase of SendGrid on 1 February 2019. The deal was valued at about $3 billion. The release says SendGrid would operate as a wholly owned subsidiary of Twilio. Twilio now sells the product as Twilio SendGrid.

For users, the main effect today is the login. Twilio's documentation says all Twilio SendGrid sign-ups and teammates use Twilio Login, the same account system as the rest of Twilio.

## SendGrid's two products: Email API and Marketing Campaigns

SendGrid sells two products with separate price lists. Many people mix them up, so here is how they differ.

| | Email API | Marketing Campaigns |
| --- | --- | --- |
| Who uses it | Developers | Marketers |
| How you send | Code calls the API, or an app connects over SMTP | A web editor and a send button |
| Typical email | Password resets, receipts, alerts | Newsletters, promotions |
| What you pay for | Emails per month and features | Stored contacts, emails per month and features |
| Templates | Dynamic templates filled with data from your code | Drag and drop editor, code editor and templates |

Twilio's pricing FAQ says you buy the two plans separately, then use one account for both. A shop might send receipts through the Email API and its weekly newsletter through Marketing Campaigns. Emails sent through each product are counted separately.

## How the SendGrid email API works

An API is a set of web addresses that one program calls to ask another program to do something. SendGrid's email API lets your code send an email by making one web request. SMTP is the older standard that mail servers use to pass messages to each other. SendGrid accepts mail both ways.

![Four steps of an email through the SendGrid Email API: your app makes a request, SendGrid accepts it with 202 Accepted, SendGrid delivers it to the recipient's provider, and delivery, bounce and engagement events come back](/blog/fig-what-is-sendgrid-how-it-works.webp)

### Step 1: Authenticate your sending domain

Before you send for real, you prove to mailbox providers that SendGrid may send for your domain. In the SendGrid console this lives under **Settings**, then **Sender Authentication**. With the default "automated security" setting, SendGrid generates four DNS records for you to add at your DNS provider. Three are CNAME records, DNS entries that point one name to another. They let SendGrid manage your SPF and [DKIM](/glossary/dkim) records for you. The fourth is a TXT record for DMARC. Twilio's [domain authentication guide](https://www.twilio.com/docs/sendgrid/ui/account-and-settings/how-to-set-up-domain-authentication) says DNS changes can take up to 48 hours.

### Step 2: Create an API key

An API key is a long secret string that proves a request comes from your account. Twilio's [API key documentation](https://www.twilio.com/docs/sendgrid/ui/account-and-settings/api-keys) gives these steps:

1. Go to **Settings**, then **API Keys**.
2. Click **Create API Key**.
3. Type a name in the **API Key Name** box.
4. Choose the permissions.
5. Click **Create & View**, then copy the key.

The console shows the key only once. If you lose it, you cannot view it again. You delete it and create a new one. Twilio limits each account to 100 API keys.

The permission levels are:

| Permission | What the key can do |
| --- | --- |
| Full Access | Use every API endpoint with full access |
| Custom Access | Use only the endpoints and access levels you choose |
| Billing Access | Use the billing endpoints only |
| Email Address Validation Access | Use the validation API and read the reporting console |

A key for sending mail only needs mail permissions. Giving it less access limits the damage if the key leaks. Twilio suggests storing the key in an environment variable, such as `SENDGRID_API_KEY`, instead of in your code.

### Step 3: Send an email with the v3 Mail Send endpoint

Every request goes to `https://api.sendgrid.com/v3/`. The key goes in the `Authorization` header as a bearer token. This example is adapted from Twilio's [getting started guide](https://www.twilio.com/docs/sendgrid/for-developers/sending-email/api-getting-started). The addresses use reserved example domains:

```bash
curl --request POST \
  --url https://api.sendgrid.com/v3/mail/send \
  --header "Authorization: Bearer $SENDGRID_API_KEY" \
  --header 'Content-Type: application/json' \
  --data '{
    "personalizations": [{"to": [{"email": "customer@example.net"}]}],
    "from": {"email": "orders@example.com", "name": "Example Shop"},
    "subject": "Your order is confirmed",
    "content": [{"type": "text/plain", "value": "Thanks. Your order is on its way."}]
  }'
```

Twilio's API key guide says a working request returns `202 Accepted`. That means SendGrid received the message. It does not yet mean the message reached the inbox. Twilio also publishes official libraries for C#, Go, Java, Node.js, PHP, Python and Ruby, so most developers do not write raw requests.

### Step 4: Watch what happens next

After sending, SendGrid records events for each message, such as delivered, bounced or clicked. You can search them in Email Activity in the console. The pricing page says this history covers 3 days on the Free Trial and Essentials, and 7 days on Pro and Premier. You can also receive events in your own system through the Event Webhook. A webhook is a web address on your server that SendGrid calls each time something happens.

## Sending through SendGrid's SMTP relay

Some software cannot call an API but can send through an SMTP server. WordPress plugins, CRMs and older apps often work this way. Twilio's [SMTP guide](https://www.twilio.com/docs/sendgrid/for-developers/sending-email/integrating-with-the-smtp-api) gives these settings:

| Setting | Value |
| --- | --- |
| Host | `smtp.sendgrid.net` |
| Username | `apikey` (this exact word, not your key) |
| Password | Your API key, with at least Mail permissions |
| Ports for unencrypted or TLS connections | 25, 2525 or 587 (587 with TLS is recommended) |
| Port for SSL connections | 465 |

The guide also sets two limits: 5,000 messages per SMTP connection, and 10,000 connections at once from a single server. It advises against hardcoding SendGrid's IP addresses.

## SendGrid login: how to sign in

There are two official ways to sign in to SendGrid. Both are on Twilio's own domains.

**login.sendgrid.com.** The "Login" link on the SendGrid homepage leads here. The first screen asks for your username, with the note "this may be your email address". It has a **Forgot your username?** link and a **Continue** button.

**www.twilio.com/login.** This page asks for your email address first, then your password. Twilio's documentation says Twilio Login lets you use one email, password and set of security settings across the Twilio Console, Twilio Segment and Twilio SendGrid. After you sign in, click the Product Switcher and choose **Twilio SendGrid**. The SendGrid dashboard opens in a new tab.

### Linking an old SendGrid account to Twilio Login

If you had a SendGrid account before the move, SendGrid may prompt you to link it to a Twilio login. Twilio's [Twilio Login overview](https://www.twilio.com/docs/sendgrid/ui/account-and-settings/twilio-login-overview) sets these rules:

- You link using the same email address as your SendGrid account.
- One SendGrid account can link to one Twilio account.
- Linking deactivates your old SendGrid login details. After that, only your Twilio login works.
- The email address becomes your unique ID, and you cannot create more SendGrid accounts with it.

### Two-factor authentication

Two-factor authentication asks for a second code after your password. For accounts that have not moved to Twilio Login, Twilio's [two-factor authentication guide](https://www.twilio.com/docs/sendgrid/ui/account-and-settings/two-factor-authentication) gives this path: **Settings**, then **Two-Factor Authentication**, then **Add Two-Factor Authentication**. You can get a 7-digit code by text message or from an authentication app. Accounts on Twilio Login manage this in the Twilio Console instead.

Turning it on also affects your code. Once a user enables two-factor authentication, SendGrid no longer accepts basic authentication, a username and password, for API calls. Twilio's getting started guide goes further and says basic authentication is no longer accepted at all. Your integrations must use API keys. If you lose access to your second factor, Twilio says to contact SendGrid Support.

### Signing in safely

Fake login pages copy well-known brands to steal passwords. Before you type your password, check the address bar. It should show `login.sendgrid.com` or `www.twilio.com`. A link in an email that leads to any other domain is a warning sign. When in doubt, type the address yourself instead of clicking.

## SendGrid pricing as of 1 December 2026

Both products have a 60-day free trial with no credit card. Paid prices depend on the volume you choose with the slider on each pricing page. The prices below are the starting prices for each plan.

![Table of SendGrid plans: Email API Free Trial, Essentials from $19.95, Pro from $89.95 and Premier custom; Marketing Campaigns Free Trial, Basic from $15, Advanced from $60 and Custom](/blog/fig-what-is-sendgrid-plans.webp)

### Email API plans

![Twilio SendGrid Email API pricing cards: Free Trial $0 a month for 60 days with 100 emails a day, Essentials starting $19.95 a month, Pro starting at $89.95 a month and Premier custom pricing](/blog/shots/what-is-sendgrid-email-api-pricing.webp)
Screenshot of twilio.com/en-us/products/email-api/pricing, taken 1 December 2026.

| Plan | Starting price | Emails | Notable extras |
| --- | --- | --- | --- |
| Free Trial | $0 for 60 days | 100 a day | 1 additional teammate, 1 Event Webhook |
| Essentials | $19.95 a month | 50,000 to 100,000 a month | 1 additional teammate, 2 Event Webhooks |
| Pro | $89.95 a month | 100,000 to 2.5 million a month | 1 dedicated IP, subusers, SSO, 1,000 additional teammates, 5 Event Webhooks, 2,500 email validations |
| Premier | Custom | Custom | Everything in Pro, 5,000 email validations |

A dedicated IP is a sending address used only by your account. Subusers are separate sending accounts under one parent account, often one per brand or client.

### Marketing Campaigns plans

![Twilio SendGrid Marketing Campaigns pricing cards: Free Trial with 100 contacts and 100 emails a day, Basic starting at $15 a month, Advanced starting at $60 a month and Custom pricing](/blog/shots/what-is-sendgrid-marketing-campaigns-pricing.webp)
Screenshot of twilio.com/en-us/products/marketing-campaigns/pricing, taken 1 December 2026.

| Plan | Starting price | Limits | Notable extras |
| --- | --- | --- | --- |
| Free Trial | $0 for 60 days | 100 contacts, 100 emails a day | Automation, 1 signup form |
| Basic | $15 a month | Up to 100,000 contacts and 300,000 emails a month | 5 signup forms, ticket, chat and phone support |
| Advanced | $60 a month | Up to 200,000 contacts and 1 million emails a month | Automation, dedicated IPs, 15 signup forms |
| Custom | Custom | Custom | Contact sales |

Note one detail in Twilio's own plan cards. Automation appears under the Free Trial and Advanced plans but not under Basic.

The same page has one conflict. Its FAQ still describes a "Free Marketing Campaigns Plan" with 2,000 contacts and 6,000 emails a month. The plan cards describe only the 60-day Free Trial. Check with Twilio before you plan around the free allowance.

Both pricing pages say taxes and overages may apply. Twilio's FAQ says each email to one recipient counts as one email, even if it is deferred or lands in spam. Sending past your plan's limit adds a per-email overage fee to the next invoice. On Marketing Campaigns, the fee is between $0.0023 and $0.0075 per extra email or contact, depending on the plan and tier. Twilio suggests moving up a tier if you hit the limit often.

## SendGrid security and privacy features

Twilio's Email API pricing page lists these security and privacy features. Some depend on the plan, as the table notes.

| Feature | What it does |
| --- | --- |
| Two-factor authentication | Asks for a second code after the password |
| Single sign-on (SSO) | Lets staff sign in through the company's own login system (Pro and Premier) |
| IP Access Management | Allows account access only from IP addresses you approve |
| API key permissions | Limits each key to the endpoints it needs |
| TLS encryption | Encrypts emails in transit between servers |
| SOC 2 Type II | An outside audit of how Twilio protects customer data |
| EU data residency | Keeps email data in the EU, through a subuser set up for the EU region |
| Event Webhook security | Signs webhook requests, or uses OAuth 2.0, so you can confirm they came from SendGrid |

TLS is the same encryption that protects websites that start with https. By default, SendGrid uses opportunistic TLS, which encrypts when the receiving server supports it. Twilio's API reference also offers enforced TLS, which drops a message when the receiving server cannot use encryption.

One limit matters for health care. Twilio's [HIPAA page](https://www.twilio.com/docs/sendgrid/ui/account-and-settings/hipaa-compliant) says SendGrid is not HIPAA compliant and is not a HIPAA Eligible Service. It says Twilio cannot sign Business Associate Agreements for SendGrid. So it should not be used to send protected health information.

## Bounces and suppressions in SendGrid

A bounce is an email that the receiving server refuses. Some bounces are permanent, such as a mailbox that does not exist. Others are temporary, such as a full inbox. Our guide to [hard bounces and soft bounces](/blog/hard-bounce-vs-soft-bounce) explains both.

SendGrid keeps a bounce list for your account. Once an address is on that list, SendGrid suppresses later messages to it, because it has recorded the address as invalid. Suppressed means SendGrid does not send it. You can see the list under **Suppressions**, then **Bounces**. To send to an address again, you delete it from that list.

SendGrid's pricing page also lists Bounce and Block Classifications. According to Twilio's [classification guide](https://www.twilio.com/docs/sendgrid/ui/analytics-and-reporting/bounce-and-block-classifications), this feature sorts every bounce reply into 7 groups. They are Invalid Address, Technical, Content, Reputation, Frequency/Volume, Mailbox Unavailable and Unclassified.

### Why emails show "via sendgrid.net"

Some mail apps show "via sendgrid.net" after the sender's address. It appears on mail sent through SendGrid from a domain that has not been authenticated. Twilio's domain authentication guide says setting up domain authentication removes this text. You will also see sendgrid.net in the DNS records SendGrid asks you to add.

## SendGrid and email verification

A suppression list only works after an address has bounced at least once. The first bounce still counts against your sender reputation. Sender reputation is the trust mailbox providers give your domain and IP address, based on how your past emails behaved.

Verifying addresses before you send stops that first bounce. SendGrid offers its own Email Address Validation API, with 2,500 validations included on the Email API Pro plan and 5,000 on Premier. You can also use a separate verification tool before importing contacts or sending.

Giggal.ai is an email verification tool. It checks syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists, without sending an email. On catch-all addresses, it returns a deliverable or undeliverable result for 1 credit each. It also verifies addresses behind 15 secure email gateways, such as Proofpoint and Mimecast.

Developers can call it from a signup form through the [email validation API](/email-validation-api). Marketers can clean a whole list with the [bulk email verifier](/bulk-email-verifier) before uploading it to Marketing Campaigns. It costs $9.90 per 10,000 emails, pay as you go, and credits never expire. New accounts get 1,000 free credits with no card. To check one address with no sign-up, use the free [email checker](/email-checker).

## Questions people ask about SendGrid

### Is SendGrid free?

SendGrid has a 60-day free trial with no credit card. On the Email API, the trial sends 100 emails a day. On Marketing Campaigns, it stores 100 contacts and sends 100 emails a day. Twilio's plan cards describe a trial, not a lasting free plan, so plan for a paid tier after 60 days.

### Is SendGrid the same as Twilio?

SendGrid is part of Twilio. Twilio completed its purchase of SendGrid on 1 February 2019, and the product is now called Twilio SendGrid. The SendGrid website has moved to twilio.com, and new users sign in with Twilio Login.

### What is the SendGrid API used for?

Developers use it to send email from their own software. Common examples are signup confirmations, password resets, receipts and alerts. The main endpoint is `POST https://api.sendgrid.com/v3/mail/send`.

### Where do I find my SendGrid API key?

Go to **Settings**, then **API Keys** in the SendGrid console. You can create, edit and delete keys there. The full key is shown only once, when you create it. If you lost it, create a new key and update your code.

### What is smtp.sendgrid.net?

It is SendGrid's SMTP server. Apps that send through SMTP use it as the host name, with `apikey` as the username and an API key as the password. Port 587 with TLS is the setting Twilio recommends.

### Can SendGrid receive email?

Yes. SendGrid's Inbound Parse Webhook reads incoming emails and their attachments and posts them to your app. Our glossary entry on [inbound email](/glossary/inbound-email) explains how this kind of setup works.

### Is SendGrid HIPAA compliant?

No. Twilio's documentation says SendGrid is not HIPAA compliant and is not a HIPAA Eligible Service. Twilio does not sign Business Associate Agreements for it.

### Why can't I log in to SendGrid?

One documented reason is that the account was linked to Twilio Login. Twilio's documentation says linking turns off the old SendGrid login details. Try signing in at www.twilio.com/login with the same email, then switch to Twilio SendGrid. If two-factor authentication blocks you, Twilio says to contact SendGrid Support.
