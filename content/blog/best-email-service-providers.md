---
title: "Best Email Service Providers: How to Choose One by Use Case"
seoTitle: "Best Email Service Providers by Use Case"
description: "How to choose an email service provider for newsletters, e-commerce, transactional email or cold outreach, with free plans and prices from 10 vendors' pages."
slug: best-email-service-providers
date: 2026-12-01
updated: 2026-12-01
keyword: best email service providers
image: /blog/covers/best-email-service-providers.webp
imageAlt: "Cover: how to choose an email service provider by use case, covering 4 use cases and 10 vendors, with prices checked on 1 December 2026"
---

An email service provider sends email for you. Which one fits depends on the kind of email you send. A newsletter, an order receipt and a sales email to a stranger each need a different kind of tool.

This guide sorts email service providers by use case. For each one, it explains what to look for and gives facts from vendors' own pricing pages. Every price was checked on 1 December 2026. This page does not rank vendors. Giggal.ai is not affiliated with any of them, and we have not used these products ourselves.

## What "ESP email" means

ESP stands for email service provider. An ESP is a company whose servers send email on your behalf, often to many people at once. Mailchimp, Brevo and Amazon SES are examples. Our [ESP glossary page](/glossary/esp) explains the term in full.

People also use "email provider" for services like Gmail or Outlook.com. Those are mailbox providers. They give one person an inbox to read and send their own email. If you are looking for a personal inbox, our page on [web-based email](/glossary/web-based-email) compares free storage at Gmail, Outlook.com, Yahoo and others.

This guide is about the first meaning: services that send email for a business.

## Start with the kind of email you send

A tool built for one job is often a poor fit for another. A newsletter tool is a poor fit for password resets. A transactional email API has no editor for a weekly newsletter.

![Table matching four use cases to the kind of tool, the usual pricing basis and example vendors: newsletters, e-commerce, transactional and cold outreach](/blog/fig-best-esp-use-cases.webp)

There are four common jobs:

- **Newsletters and announcements** go to people who signed up for them.
- **E-commerce email** uses store data, such as what a customer bought or left in the cart.
- **Transactional email** is sent by your app or website after an action, such as a receipt or a login code.
- **Cold outreach** is a sales email to someone who has not signed up to hear from you.

Our page on [email platforms](/glossary/email-platform) describes each kind of platform and the features to compare. The sections below focus on choosing a provider and on current prices.

## Email service providers for newsletters

### What to look for

A newsletter tool needs a sign-up form, a list of subscribers, an editor and reports. It should handle unsubscribes for you and support double opt-in. Double opt-in means the subscriber confirms their address by clicking a link before they get your emails.

The pricing basis matters most here. Some tools charge by the number of contacts. Others charge by the number of emails you send.

Here is a worked example. You have 2,000 subscribers and send 4 newsletters a month. That is 8,000 emails a month. A per-contact plan bills you for 2,000 contacts. A per-email plan bills you for 8,000 sends. If you send often to a small list, per-email pricing grows faster. If you send rarely to a big list, per-contact pricing grows faster.

Check how a tool counts contacts. Mailchimp, for example, counts unsubscribed contacts toward your contact limit. Our post on [what Cleaned means in Mailchimp](/blog/what-does-cleaned-mean-in-mailchimp) shows which statuses count and which do not.

### Facts from newsletter tools

**Mailchimp.** Mailchimp's [pricing page](https://mailchimp.com/pricing/marketing/) lists a Free plan with up to 250 contacts. Free sends are limited to 500 a month, with a maximum of 250 a day. Mailchimp says sending is paused if you go over either limit. The Standard plan starts at $20 a month for up to 500 contacts and up to 6,000 emails a month.

![Mailchimp pricing page showing the Standard plan at 10 dollars a month for 12 months, then starting at 20 dollars a month, for up to 6,000 emails each month](/blog/shots/best-esp-mailchimp-pricing.webp)
Screenshot of mailchimp.com, taken 1 December 2026.

**Brevo.** Brevo's [pricing page](https://www.brevo.com/pricing/) says the Free plan lets you send up to 300 emails a day once Brevo approves your account for sending. The Starter plan is $9 a month, or $97 a year, from 5,000 emails a month. Brevo was called Sendinblue until it renamed itself.

**Kit.** Kit was called ConvertKit until its rename in 2024. Kit's [pricing page](https://kit.com/pricing) lists a Free plan for up to 10,000 subscribers, with unlimited email broadcasts. The Creator plan is $39 a month, billed monthly, for 1,000 subscribers. Creator adds automations and email sequences.

## Email service providers for e-commerce

### What to look for

An online store needs email that knows about orders and products. Look for a direct connection to your store platform, such as Shopify or WooCommerce. With it, the tool can send an email when someone leaves items in their cart. It can also recommend products based on past orders.

Check what happens to your data if you change store platforms later. A tool built into one store platform only works with that platform.

### Facts from e-commerce tools

**Klaviyo.** Klaviyo's [pricing page](https://www.klaviyo.com/pricing) lists a Free plan with up to 250 active profiles and 500 emails a month. A profile is Klaviyo's word for a contact. The Email plan starts at $20 a month for 500 active profiles and 5,000 emails a month.

**Shopify Email.** Shopify's [email marketing page](https://www.shopify.com/email-marketing) says every Shopify store can send up to 10,000 emails a month for free. Both campaigns and automated emails count toward this. After that, it costs $1 per 1,000 emails. Shopify says rates drop after the first 300,000 emails in a month. Shopify Email is only for stores on Shopify.

## Email service providers for transactional email

### What to look for

Transactional email is sent one at a time by your software. Examples are receipts, password resets, login codes and shipping updates. Your developers connect to the provider through an API or SMTP. An API is a way for one program to send instructions to another. SMTP is the standard protocol for sending email between servers.

Speed and reliability matter most here, because people wait for these emails. Look for clear logs that show what happened to each message. Look for webhooks, which notify your app when an email bounces or is marked as spam.

Keep transactional email apart from marketing email. Postmark's pricing page says "transactional and marketing emails never mix." A spam complaint about a newsletter should not delay a password reset. Many providers let you use separate streams, separate domains or separate IP addresses for each.

Pricing is almost always per email sent.

### Facts from transactional email services

**Amazon SES.** The [Amazon SES pricing page](https://aws.amazon.com/ses/pricing/) lists à la carte pricing of $0.10 per 1,000 emails. Attachments cost $0.12 per GB of data sent. AWS also sells three plans: Essentials, Pro and Enterprise. AWS says new accounts with no recent SES use start on Essentials from 21 July 2026, at $0.16 per 1,000 emails for the first 10 million a month. It says you can switch to à la carte pricing at any time.

![Amazon SES pricing page with the heading Amazon SES pricing and the start of the pricing plans table for Essentials, Pro and Enterprise](/blog/shots/best-esp-ses-pricing.webp)
Screenshot of aws.amazon.com, taken 1 December 2026.

**Postmark.** Postmark's [pricing page](https://postmarkapp.com/pricing) lists a Free plan with 100 emails a month, with no extra emails allowed. The Basic plan is $15 a month for 10,000 emails. Extra emails on Basic cost $1.80 per 1,000.

![Postmark pricing page with Free at 0 dollars for 100 emails a month, Basic at 15 dollars, Pro at 16.50 dollars and Platform at 18 dollars a month for 10,000 emails](/blog/shots/best-esp-postmark-pricing.webp)
Screenshot of postmarkapp.com, taken 1 December 2026.

**Mailgun.** Mailgun's [pricing page](https://www.mailgun.com/pricing/) lists a Free plan with 100 emails a day. The Basic plan starts at $15 a month for 10,000 emails. The Foundation plan is $35 a month for 50,000 emails.

**SendGrid.** Twilio's [SendGrid pricing page](https://www.twilio.com/en-us/products/email-api/pricing) lists a free trial for 60 days, with 100 emails a day. The Essentials plan starts at $19.95 a month and the Pro plan at $89.95 a month. Twilio says the price depends on your monthly email volume.

## Tools for cold outreach

### Why marketing ESPs are the wrong tool

Cold email goes to people who never signed up to hear from you. Most marketing ESPs do not allow it. Mailchimp's [acceptable use policy](https://mailchimp.com/legal/acceptable_use/) bans sending to "purchased, rented, third-party, co-reg, publicly available data". It also says "You must be able to point to an opt-in form or show other evidence of consent."

Breaking these rules can get an account suspended. Read the acceptable use policy of any ESP before you upload a list you did not collect yourself.

### How cold outreach tools work

Cold outreach tools usually do not send from their own servers. They connect to mailboxes you own, such as Google Workspace or Microsoft 365 accounts. Each email goes out from a real mailbox, one at a time, often with follow-ups if there is no reply.

This means the mailbox provider's limits apply. Google's [Workspace sending limits page](https://knowledge.workspace.google.com/admin/gmail/gmail-sending-limits-in-google-workspace?hl=en) sets a limit of 2,000 messages a day per user. It also allows 3,000 external recipients a day per user. Trial accounts can send only 500 messages a day.

### Facts from a cold outreach tool

**Instantly.** Instantly's [pricing page](https://instantly.ai/pricing) lists the Growth plan at $47 a month billed monthly, or $37.60 a month billed yearly. It includes 5,000 emails a month and 1,000 uploaded contacts. The plan lists unlimited email accounts and unlimited email warmup. Warmup is a slow increase in sending volume on a new mailbox.

Cold email law depends on the recipient's country. Some countries require consent before any marketing email. Check the rules that apply to the people you write to.

Bounces matter a lot in cold outreach, because the mailbox that sends is your own. Our post on a [good bounce rate for cold email](/blog/good-bounce-rate-for-cold-email) gives the numbers to aim for.

## Facts table: 10 email service providers compared

Prices are in US dollars and come from each vendor's own pricing page on 1 December 2026. Vendors change plans often. Check the current page before you buy.

| Vendor | Main use | Free option | Entry paid plan | What the entry plan includes |
|---|---|---|---|---|
| Mailchimp | Newsletters | Up to 250 contacts, 500 emails a month, 250 a day | Standard from $20 a month | Up to 500 contacts and 6,000 emails a month |
| Brevo | Newsletters | Up to 300 emails a day | Starter $9 a month or $97 a year | From 5,000 emails a month |
| Kit | Newsletters | Up to 10,000 subscribers | Creator $39 a month, billed monthly | 1,000 subscribers, automations and sequences |
| Klaviyo | E-commerce | 250 active profiles, 500 emails a month | Email from $20 a month | 500 active profiles, 5,000 emails a month |
| Shopify Email | E-commerce | 10,000 emails a month for Shopify stores | $1 per 1,000 extra emails | Campaigns and automated emails |
| Amazon SES | Transactional | AWS Free Tier credits for new customers | New accounts start on Essentials at $0.16 per 1,000 emails. À la carte is $0.10 per 1,000. | Plus $0.12 per GB of attachments |
| Postmark | Transactional | 100 emails a month | Basic $15 a month | 10,000 emails, then $1.80 per 1,000 |
| Mailgun | Transactional | 100 emails a day | Basic from $15 a month | 10,000 emails a month |
| SendGrid | Transactional | 60-day trial, 100 emails a day | Essentials from $19.95 a month | Twilio suggests it for about 50,000 to 100,000 emails a month |
| Instantly | Cold outreach | Not stated in the plan table | Growth $47 a month, or $37.60 billed yearly | 5,000 emails and 1,000 contacts a month |

Amazon's free tier: AWS says new customers get up to $200 in Free Tier credits, used within 12 months of creating the account.

## How to pick the best email service provider for you

These questions narrow the list in order. Each one rules out tools that cannot do the job.

### 1. Did the people on your list ask for your email?

If they signed up, you can use a newsletter or e-commerce ESP. If they did not, those ESPs will not allow the send. Use a cold outreach tool on your own mailboxes and follow the law in each recipient's country.

### 2. Who triggers the email: you or your software?

If you write and schedule each email, you need a marketing ESP with an editor. If your app sends an email after a user action, you need a transactional service with an API. Many businesses need both.

### 3. Do the free plan limits fit your real sending?

Check daily limits as well as monthly ones. Here is an example. You have 400 subscribers and send one newsletter a week.

- On Mailchimp's Free plan, 400 contacts is over the 250-contact limit, so you would need a paid plan.
- On Brevo's Free plan, one send to 400 people is over the 300-a-day limit. You would have to split each newsletter over two days.

### 4. Can you send from your own domain?

Your emails should come from your own domain, such as news@yourcompany.com. You prove you own it with DNS records called SPF, DKIM and DMARC. Google requires all three from bulk senders to Gmail. Make sure the ESP walks you through this setup.

### 5. Can you leave easily?

Check that you can export your contacts, including unsubscribes and bounces. If you move without your unsubscribe list, people who opted out may get your email again.

## Before you import your list into a new ESP

Every ESP watches bounces. A bounce is an email that comes back because it could not be delivered. Bounces hurt the reputation of the ESP's sending servers, so many ESPs review or pause accounts with high bounce rates.

The risk is highest with an old list. People change jobs, abandon inboxes and mistype addresses on forms. Clean the list before you upload it.

A [bulk email verifier](/bulk-email-verifier) checks a whole file before you import it. Giggal.ai checks each address's syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. On catch-all addresses, it still returns a deliverable or undeliverable result, for 1 credit each. It costs $9.90 per 10,000 emails, pay as you go, and credits never expire. You get 1,000 free credits on sign-up, with no card.

## Questions people ask

### What is an ESP email?

An ESP email is an email sent through an email service provider, not from a personal inbox. Newsletters, receipts and password resets are usually ESP emails. The ESP's servers send the message for the business.

### What is the difference between an ESP and an email provider like Gmail?

An ESP sends email for a business, often to many people. A mailbox provider such as Gmail or Outlook.com gives a person an inbox. Many businesses use both: a mailbox provider for staff and an ESP for newsletters.

### Which email service providers have a free plan?

On 1 December 2026, Mailchimp, Brevo, Kit, Klaviyo, Postmark and Mailgun listed free plans on their pricing pages. Shopify Email includes 10,000 free emails a month for Shopify stores. SendGrid lists a 60-day free trial. Each free plan has different limits, shown in the table above.

### Can I send a newsletter from Gmail?

You can, but it is built for personal email. Google Workspace limits each user to 2,000 messages a day. Gmail also has no subscriber list, unsubscribe page or campaign reports. A newsletter ESP handles those for you.

### Do I need more than one email service provider?

Often, yes. A common setup is one ESP for marketing and another for transactional email. This keeps a problem with a campaign from delaying receipts and password resets.

### Should I choose an email service provider on price alone?

Price is only one part of the choice. Compare the pricing basis, daily limits, domain setup and the rules on who you can email. Moving to a new ESP later takes time, so check that the tool fits the job before you compare prices.
