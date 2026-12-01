---
title: "Email Marketing Tools: The 7 Categories and What Each One Does"
seoTitle: "Email Marketing Tools: 7 Categories Explained"
description: "The 7 categories of email marketing tools, from sending platforms and list verification to testing, automation and cold outreach, and when a team needs each."
slug: email-marketing-tools
date: 2026-12-01
updated: 2026-12-01
keyword: email marketing tools
image: /blog/covers/email-marketing-tools.webp
imageAlt: "Email marketing tools guide cover: 7 categories from sending to cold outreach, a Gmail spam rate of 0.3% to stay under, and Gmail's bulk sender threshold of about 5,000 a day"
---

Email marketing tools are the software a team uses to collect contacts, build emails, send them and measure the results. No single tool does all of it well for every team. Most teams use one sending platform and add other tools as their needs grow.

This guide sorts email marketing tools into seven categories. For each one, it explains what the tools do, when a team needs one, and gives neutral examples. Facts about each product come from the vendor's own website, checked on 1 December 2026. This page does not rank tools or name a best one. Giggal.ai makes one of the tools in the list verification category, and we say so where it appears.

![The 7 categories of email marketing tools: sending platform, list verification, deliverability and testing, templates and design, automation, analytics and cold outreach, with what each does and when a team needs it](/blog/fig-email-marketing-tools-categories.webp)

## What counts as an email marketing tool?

An email marketing tool is any software that helps you send commercial email to a list of people. Commercial email promotes a product, a service or a business. A newsletter, a sale announcement and a sales follow-up are all commercial email.

The seven categories are:

1. **Sending platforms**, which store your contacts and send your campaigns.
2. **List verification tools**, which check that addresses can receive mail.
3. **Deliverability and testing tools**, which show whether email reaches the inbox and displays correctly.
4. **Template and design tools**, which build the email itself.
5. **Automation tools**, which send emails when a person does something.
6. **Analytics tools**, which measure what happens after the email arrives.
7. **Cold outreach tools**, which send one-to-one sales emails from your own mailbox.

Many sending platforms include some of the other six. A separate tool makes sense only when the built-in version does not do what you need.

## 1. Sending platforms

A sending platform is the core tool. It stores your contact list, gives you sign-up forms, builds and sends campaigns, and handles unsubscribes for you. People also call it an email service provider, or ESP. Our glossary entry on the [email platform](/glossary/email-platform) explains the terms in more detail.

### Marketing platforms and transactional services

Sending platforms come in two main types.

**Marketing platforms** send campaigns to a list of subscribers. You design an email, pick a list and press send. Examples include Mailchimp, Brevo, MailerLite and Kit.

**Transactional email services** send one email at a time, triggered by your own software. A password reset or an order receipt is a transactional email. Developers connect to these services through an API, which is a way for one program to send requests to another. Examples include Amazon SES and Twilio SendGrid.

### What the free plans include

Several marketing platforms have free plans. Their limits differ a lot, so read them before you build a list on one.

| Platform | Free plan, as the vendor's pricing page states it |
| --- | --- |
| Mailchimp | Up to 250 contacts, and up to 500 sends a month or 250 a day. 1 seat |
| Brevo | Up to 300 emails a day, once Brevo approves your account for sending |
| MailerLite | Up to 250 subscribers and 2,500 emails a month. 2 user seats |

These limits are as of 1 December 2026. Mailchimp and MailerLite both say sending pauses when you go over a limit.

Paid plans are priced in two main ways. Some charge by the number of contacts you store. Others charge by the number of emails you send. Transactional services usually charge per email. For example, Amazon SES lists outbound email at $0.10 per 1,000 emails on its à la carte pricing. New accounts start on its Essentials plan at $0.16 per 1,000 and can switch.

### When a team needs a sending platform

A team needs one from its first newsletter. Sending a marketing email to many people from a personal Gmail or Outlook account runs into daily sending limits and gives you no unsubscribe handling. A platform also keeps a record of who opted in, which you may need to show later.

Check the platform's rules before you import a list. Mailchimp's acceptable use policy, for example, does not allow sending to "purchased, rented, third-party" lists. It also says you must be able to point to an opt-in form or other evidence of consent.

## 2. List verification tools

A list verification tool checks whether each email address on a list can receive mail. It does this without sending an email. The result tells you which addresses to keep and which to remove.

### What a verification tool checks

Most verification tools run the same basic checks in order:

| Check | What it looks for |
| --- | --- |
| Syntax | The address is written in a valid format, such as name@example.com |
| Domain and DNS | The domain exists and has working DNS records |
| MX records | The domain names a mail server that accepts email |
| Catch-all | The domain accepts mail for any address, real or not |
| Mailbox | The specific mailbox exists on the mail server |
| Role and disposable | The address is a shared inbox like info@, or a temporary address |

A catch-all domain needs extra care. Its server says yes to every address, so a simple check cannot tell a real mailbox from a fake one. Many tools label these addresses "risky" or "accept-all".

### Why a team needs one

A bounce is an email that comes back undelivered. Sending platforms react to bounces. Mailchimp, for example, stops sending to an address after it hard bounces. Mailbox providers such as Gmail also track your sender reputation. Bad addresses cost money too, on platforms that charge by the number of contacts.

A team needs verification before it imports any list it did not collect itself, such as an old CRM export or a list from an event. It also needs it before a large send to a list that has not been mailed for months. Our page on [email list cleaning](/email-list-cleaning) explains the process step by step.

### Examples

Standalone verification tools include ZeroBounce, NeverBounce, Kickbox and Giggal.ai. Some cold outreach tools include a basic check too. Mailshake, for example, includes list cleaning on its paid plans.

Giggal.ai, the company that publishes this page, makes one of these tools. It checks syntax, the domain's DNS and MX records, catch-all status and whether the mailbox exists, without sending an email. It costs $9.90 per 10,000 emails, pay as you go, and credits never expire.

## 3. Deliverability and testing tools

Deliverability means whether your email reaches the inbox, rather than the spam folder or nowhere at all. This category covers two jobs. Monitoring tools show how mailbox providers see your sending. Testing tools check an email before you send it.

### Monitoring: Google Postmaster Tools

Google Postmaster Tools is Google's own dashboard for senders. Google's help page says it shows "spam rate, reputation, message authentication, and delivery errors" for mail you send to personal Gmail accounts. It covers only mail sent to @gmail.com and @googlemail.com addresses. Google notes that data may be missing on days when you send too few messages.

### The rules mailbox providers set

Google publishes [Email sender guidelines](https://support.google.com/a/answer/81126) for anyone who sends to personal Gmail accounts. Your sending tool can help you meet them, but the rules apply to you as the sender. Google calls a sender a bulk sender when it sends close to 5,000 messages or more to personal Gmail accounts within 24 hours. Messages from the same primary domain count together.

![Gmail sender requirements: all senders need SPF or DKIM and a spam rate below 0.3%, ideally below 0.1%; bulk senders need SPF, DKIM and DMARC, the same spam rate, and one-click unsubscribe for marketing messages](/blog/fig-email-marketing-tools-sender-rules.webp)

| Requirement | All senders | Bulk senders |
| --- | --- | --- |
| Authentication | SPF or DKIM | SPF, DKIM and DMARC |
| Spam rate in Postmaster Tools | Below 0.3% | Below 0.3% |
| One-click unsubscribe | Not required | Required for marketing and subscribed messages |

SPF, DKIM and DMARC are DNS records that prove an email really comes from your domain. Your sending platform gives you the values to add. A spam rate is the share of your emails that recipients mark as spam. Google also asks every sender to keep it below 0.10% and never reach 0.30%.

![Google's Gmail Help page "Email sender guidelines" explaining that senders must meet these requirements to send email to Gmail personal accounts](/blog/shots/email-marketing-tools-google-sender-guidelines.webp)
Screenshot of support.google.com, taken 1 December 2026.

### Testing: previews and inbox placement

Testing tools check an email before it goes to your real list. There are two kinds. Our glossary entry on [email testing](/glossary/email-testing) covers both in more depth.

**Preview and rendering tests** show how your email looks in many email apps. Litmus, for example, says its previews cover "100+ popular email clients", including dark mode. It also says it can scan an email across 25+ spam filters.

**Inbox placement tests** send your email to a set of test addresses at different providers. The tool then reports whether each one landed in the inbox or in spam. GlockApps, for example, says its test shows where your email lands across Gmail, Outlook, Yahoo and other providers. It offers 2 free spam tests with no credit card.

### When a team needs one

A small newsletter can often rely on the sending platform's own preview. A team needs a monitoring tool once it sends to Gmail users in volume. It needs a testing tool when its emails use complex designs, or when open and click rates drop for no clear reason.

## 4. Template and design tools

Template and design tools build the email itself. Email is harder to design than a web page. Each email app displays HTML in its own way, and some support only old layout methods.

### Built-in editors

Sending platforms include their own email editor. Mailchimp, for example, calls its version the email designer. For many teams, the built-in editor is enough.

### Standalone template builders

Standalone builders let you design an email once and export it to your sending platform. Stripo, for example, says it has 1,650+ free HTML email templates and can push emails to 90+ ESPs. Teams use these builders when several people design emails, or when they send through more than one platform.

### Code frameworks

Developers who write email code by hand often use a framework. MJML is one. Its website describes it as "an open-source framework" that turns its own simple tags into responsive email HTML. Responsive means the layout adjusts to the screen size. MJML was created in 2015 by a team of Mailjet developers. Our glossary entry on [MJML](/glossary/mjml) shows an example.

![The MJML homepage describing MJML as the framework that makes responsive email easy, with Download and Documentation buttons](/blog/shots/email-marketing-tools-mjml-homepage.webp)
Screenshot of mjml.io, taken 1 December 2026.

### When a team needs one

A team needs a separate design tool when the built-in editor limits its layouts, or when emails must match a strict brand design. Teams that send from code, such as product teams sending transactional email, usually need a code framework.

## 5. Automation tools

Automation sends an email when a person does something, or when a date arrives. You set the rule once, and the tool sends the email for every person who meets it.

### How automation works

An automation has a trigger and a set of steps. Klaviyo's help center gives a clear definition. It says a flow is "a sequence of automated actions (e.g., sending messages) triggered by a behavior or event." Klaviyo lists these trigger types:

| Trigger | What starts the automation |
| --- | --- |
| List | A person is added to a list |
| Segment | A person joins a group that matches set rules |
| Metric | A person does something, such as placing an order |
| Date property | A date on their profile arrives, such as a birthday |
| Price drop | An item they viewed drops in price |
| Low inventory | An item they viewed is nearly sold out |

Common automations include a welcome series for new subscribers, an abandoned cart reminder for online stores, and a re-engagement email for people who stopped opening.

### Connecting tools together

Some automation happens between tools, not inside one. For example, a new sign-up in a form tool can add a contact to your sending platform. Connector services such as Zapier link apps without code. Our glossary entry on [email integration](/glossary/email-integration) explains how these connections work.

### When a team needs it

Most sending platforms include basic automation. A team needs more when it sends the same kind of email by hand every week, or when it wants emails based on what people buy or view. Online stores usually need it first.

## 6. Analytics tools

Analytics tools measure what happens after an email arrives. Sending platforms report basic numbers, such as delivered, opened, clicked, bounced, unsubscribed and marked as spam.

### Why open rates are less reliable now

Opens are measured with a tiny invisible image in the email. When the image loads, the platform records an open. Apple's Mail Privacy Protection changes this. Apple's help page says the feature "prevents senders from seeing if you've opened the email message they sent you." For this reason, clicks, replies and sales are steadier measures of results than opens.

### Measuring sales with UTM parameters

To see what people do on your website after a click, you add UTM parameters to your links. These are short tags at the end of a web address. Google Analytics reads them and credits the visit to your email. Google's help page lists the main ones:

| Parameter | What it identifies | Example value |
| --- | --- | --- |
| `utm_source` | Where the visit came from | `newsletter` |
| `utm_medium` | The type of channel | `email` |
| `utm_campaign` | The campaign, product or promo | `spring_sale` |
| `utm_content` | Which link or creative was clicked | `top_button` |

Here is an example link with made-up values:

```
https://example.com/sale?utm_source=newsletter&utm_medium=email&utm_campaign=spring_sale&utm_content=top_button
```

### When a team needs more than built-in reports

The platform's own reports are enough for most teams at first. A team needs a separate analytics setup once email has a sales goal. At that point, it needs to know which emails lead to purchases or sign-ups, not only clicks.

## 7. Cold outreach tools

Cold outreach tools send one-to-one emails to people who have not signed up to hear from you. Sales teams use them to contact new prospects. They work differently from marketing platforms.

| Feature | Cold outreach tool | Marketing platform |
| --- | --- | --- |
| Sending server | Your own Gmail, Outlook or SMTP mailbox | The platform's own servers |
| Email style | Plain, personal, one-to-one | Designed campaign or newsletter |
| Follow-ups | Automatic, and by default they stop when the person replies | Set up as a separate automation |
| Volume limit | Your mailbox provider's daily limit | The plan's monthly send limit |

### Examples

Mailshake and Yesware are two examples. Mailshake's help center says it caps sending from Microsoft and SMTP accounts at 1,000 emails a day. Yesware says it sets no daily limit of its own and leaves it to your email provider. By default, both stop follow-ups for a person who replies.

### When a team needs one

A team needs a cold outreach tool when salespeople email new prospects at a steady pace and want follow-ups to run on their own. Because the email comes from a real mailbox, a bad list hurts that mailbox's reputation directly. Verify any prospect list before it goes into the tool. Our guide to [cold email subject lines](/blog/cold-email-subject-lines) covers the first line the prospect sees.

## Rules that apply to every email marketing tool

No tool removes your legal duties. In the United States, the CAN-SPAM Act covers commercial email. The Federal Trade Commission's [compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) says "the law makes no exception for business-to-business email." Its main rules are:

- Do not use false or misleading header information, such as the From name.
- Do not use a deceptive subject line.
- Identify the message as an ad.
- Include your valid physical postal address.
- Tell recipients how to opt out, and honor opt-outs within 10 business days.
- Monitor what others do on your behalf. Hiring a company to send your email does not remove your responsibility.

The FTC says each separate email in violation can bring penalties of up to $53,088. Other countries have their own laws. Canada has CASL, and the European Union has the GDPR.

## Which categories of email marketing tools a team needs

The right set depends on what kind of email you send. This table shows a typical starting point. It names categories, not products.

| Type of team | Categories most teams start with | Categories to add later |
| --- | --- | --- |
| Small business sending a newsletter | Sending platform | List verification before importing old lists |
| Online store | Sending platform with automation, analytics | Testing, design tools |
| Software company | Sending platform, transactional service | Code framework, deliverability monitoring |
| B2B sales team | Cold outreach tool, list verification | Analytics in the CRM |
| Agency sending for clients | Sending platform, testing, list verification | Design tools, deliverability monitoring |

Two questions help you choose inside each category. First, does the tool connect to the ones you already use? Second, how is it priced, by contacts, by emails sent, or by user? The answer changes your cost as your list grows.

## Email marketing tools and email verification

List verification sits before every other category. A sending platform, a testing tool and a cold outreach tool all work better with a clean list. Addresses that bounce count against your sender reputation, and on many platforms you pay to store them.

Giggal.ai verifies email addresses. It checks syntax, the domain's DNS and MX records, catch-all status and whether the mailbox exists, without sending an email. On catch-all addresses, it returns a deliverable or undeliverable result for 1 credit each. It also verifies addresses behind 15 secure email gateways, such as Proofpoint and Mimecast. A secure email gateway is a security filter that sits in front of a company's mail server.

Pricing is $9.90 per 10,000 emails, pay as you go, and credits never expire. You get 1,000 free credits with no card when you sign up. You can test a single address with the free email checker, which needs no sign-up.

## Questions people ask about email marketing tools

### What is the difference between an ESP and an email marketing tool?

An ESP, or email service provider, is the sending platform. It is one type of email marketing tool. The term "email marketing tools" also covers verification, testing, design, automation, analytics and cold outreach tools.

### Are there free email marketing tools?

Yes. Several sending platforms have free plans with limits. Mailchimp's free plan allows 250 contacts and 500 sends a month. MailerLite's allows 250 subscribers and 2,500 emails a month. Brevo's allows 300 emails a day. Testing tools such as GlockApps offer a small number of free tests.

### How much do email marketing tools cost?

It depends on the category and the pricing model. Many sending platforms have a free plan for small lists. Paid sending platforms charge by contacts stored or by emails sent. Transactional services charge per email, such as Amazon SES at $0.10 to $0.16 per 1,000 emails, depending on the plan. Cold outreach tools usually charge per user each month. For example, Mailshake's Starter plan is $29 a user a month on monthly billing, and Yesware's Pro plan is $19 a seat. Verification tools usually charge per address checked. All prices are as of 1 December 2026.

### Do I need a verification tool if my sending platform removes bounces?

A sending platform removes an address after it bounces. By then, the bounce has already counted against your sending. A verification tool checks addresses before you send, so the bounce never happens.

### Can I use a marketing platform for cold email?

Check the platform's rules first. Mailchimp's acceptable use policy, for example, requires evidence of consent for commercial email. It does not allow purchased or third-party lists. Cold outreach tools that send from your own mailbox are built for one-to-one sales email instead.

### How many email marketing tools does a team need?

Most teams start with one sending platform. They add a second tool when the platform's built-in version of a feature falls short. A common second tool is list verification, because it protects every send that follows.
