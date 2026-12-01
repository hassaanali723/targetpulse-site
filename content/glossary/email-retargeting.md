---
title: Email retargeting
seoTitle: "Email Retargeting: Both Meanings, Rules, Examples"
description: "What email retargeting is: abandoned cart emails and ads shown to your email list with Google Customer Match and Meta, plus consent, timing and list quality."
slug: email-retargeting
date: 2026-12-01
updated: 2026-12-01
keyword: email retargeting
short: Email retargeting means reaching people again based on what they did, using their email address. It can mean sending emails triggered by their actions, such as an abandoned cart, or showing ads to people on your email list.
related: double-opt-in, email-preference-center, spam-trap, hard-bounce, deliverability, dynamic-email
cta: Verify your list before you send or upload it
---

## What is email retargeting?

Email retargeting means reaching people a second time, based on something they did, using their email address. The term has two meanings, and both are common.

1. **Behavior-based emails.** You send an email because of what a person did on your website or in your emails. An abandoned cart reminder is the best-known example.
2. **Ads from an email list.** You upload a list of your customers' email addresses to an ad platform, such as Google Ads or Meta. The platform shows your ads to the people on the list who have an account with it.

In both meanings, you already have the person's email address. That is the main difference from ordinary ad retargeting, which follows anonymous website visitors with cookies.

Some people call this email remarketing. The words are used for the same ideas.

An older, less common use of the term means putting an ad network's tracking pixel inside an email. A pixel is a tiny image that reports when it loads. People who open the email can then see that company's ads on other websites. This page covers the two common meanings.

## The two meanings side by side

![Table comparing behavior-based retargeting emails with ads shown to an email list: what the person sees, what starts it, who you reach, what data is used, and the main rules](/blog/fig-email-retargeting-two-meanings.webp)

## Meaning 1: emails based on what someone did

In this meaning, your website or online store records what a known person does. When they do something that matches a rule, your email platform sends an email.

### Common types of retargeting email

| Type | What starts it | Example message |
|---|---|---|
| **Abandoned checkout** | The person entered their email at checkout but did not pay. | "You left 2 items in your cart." |
| **Abandoned cart** | The person added an item to the cart, then left. | A reminder with a photo of the item. |
| **Browse abandonment** | The person looked at a product page several times. | "Still thinking about the trail shoes?" |
| **Re-engagement** | The person has not opened or clicked your emails for months. | "Do you still want to hear from us?" |
| **Post-purchase** | The person bought something. | Care tips, then a related product a few weeks later. |
| **Back in stock or price drop** | An item the person viewed is available again or cheaper. | "The jacket you viewed is back in your size." |

The messages are examples only.

### How behavior-based retargeting works

1. **The person is known.** They subscribed, made an account or typed their email at checkout. Without an address, there is nobody to email.
2. **Their browser is linked to that address.** Often, the store sets a cookie when they sign in or click a link in one of your emails. A cookie is a small file a website saves in your browser.
3. **The store records events.** Examples are "viewed product", "added to cart" and "started checkout".
4. **A rule starts an email series.** In email tools, this is often called a flow or an automation.
5. **Filters stop wrong sends.** The most important filter removes anyone who has since placed an order.

### A simple example with timing

Sam enters his email at checkout for a pair of headphones, then closes the page. Here is what a typical abandoned checkout series does next.

![Timeline of an abandoned checkout series: checkout started, a short wait for data, email 1 after 2 to 4 hours, an order check, email 2 twenty to 48 hours later, then stop](/blog/fig-email-retargeting-cart-timeline.webp)

These timings come from Klaviyo's help center. Klaviyo suggests sending the first message 2 to 4 hours after someone starts a checkout, and a second email 20 to 48 hours later. Its pre-built flows wait 4 hours before the first message. It also advises a delay of at least 1 hour and 15 minutes, because different store integrations sync data at different speeds ([Klaviyo Help Center](https://help.klaviyo.com/hc/en-us/articles/115002779411)).

The filter Klaviyo uses to exclude buyers is "Placed Order zero times since starting this flow". It also mentions a "Hasn't been in flow in the last X days" filter, so the same person does not get the series again and again.

## Meaning 2: ads shown to people on your email list

In this meaning, the email address is used for advertising, not for sending email. You upload a customer list to an ad platform. The platform matches the addresses to its own users and lets you show ads to them, or exclude them.

### Google Ads Customer Match

Google calls this feature Customer Match. Google says it "lets you use your online and offline data to reach and re-engage with your customers" across Search, the Shopping tab, Gmail, YouTube and Display ([About Customer Match](https://support.google.com/google-ads/answer/6379332?hl=en)).

![Google Ads Help page titled About Customer Match, describing where Customer Match ads can show](/blog/shots/email-retargeting-google-customer-match.webp)
Screenshot of support.google.com, taken 1 December 2026.

Facts from Google's help pages, checked on 1 December 2026:

- **What you upload.** A file with columns such as Email, Phone, First Name, Last Name, Country and Zip. Mailing address matching needs the name, country and zip together.
- **Hashing.** If you upload plain text, Google Ads hashes the email, phone and name columns with SHA-256 before sending them to Google's servers. Hashing turns an address into a fixed string of characters that cannot be read back. You can also upload data you hashed yourself.
- **How long people stay on a list.** You set a membership duration, up to 540 days.
- **Who can use it.** Google's [Customer Match policy](https://support.google.com/adspolicy/answer/6299717?hl=en) requires a good history of policy compliance and a good payment history. To use it for targeting, an account needs 90 days of Google Ads history and more than USD $50,000 total lifetime spend. Other accounts that follow the policy can use it only for observation and exclusions.
- **Where the data comes from.** You may only upload customer information that you collected in the first-party context. That means people who gave their details to you, not a bought list.
- **Privacy duties.** Your privacy policy must say that you share customer data with third parties. You must get consent for that sharing where the law requires it.
- **Europe.** Google says that from early March 2024, Customer Match lists activated on Google Partner Inventory or third-party exchange websites in the EEA, UK and Switzerland are no longer available for web and app.

Not every address on your list will match. After an upload, Google Ads shows a match rate, which tells you how much of the list it matched to Google users.

### Meta customer list Custom Audiences

Meta, which owns Facebook and Instagram, calls this a customer list Custom Audience. Meta's [developer documentation](https://developers.facebook.com/docs/marketing-api/audiences/guides/custom-audiences/) says:

- Identifiers can include email addresses, phone numbers, names, dates of birth, gender and locations.
- Data must be hashed with SHA-256. Before hashing, email addresses must be trimmed of spaces and changed to lowercase.
- Meta compares your hashed data with its own hashed data. Records that do not match are not added to the audience.
- You must accept Meta's Custom Audience Terms before you can use the feature.
- Audiences that are not used in active ad sets for over two years are flagged for deletion.

### Common uses of list-based retargeting

- **Exclude current customers** from ads meant for new customers.
- **Reach subscribers who stopped opening emails** with an ad instead of another email.
- **Show a related product** to people who bought from you before.

## Consent and the law, in plain words

This section is a plain summary, not legal advice. The rules depend on where the person lives, not where your business is.

**United States: CAN-SPAM.** The FTC's [compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) says the law covers all commercial messages. Each one must include your valid physical postal address and a way to opt out. You must honor an opt-out within 10 business days. Each email that breaks the law can bring a penalty of up to $53,088. Messages with only transactional or relationship content are treated differently. A cart reminder that promotes products or offers a discount is safer to treat as commercial.

**European Union: ePrivacy Directive.** [Article 13](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02002L0058-20091219) says email for direct marketing is allowed only to people who have given prior consent. There is one exception for existing customers. If you got their address "in the context of the sale of a product or a service", you may market your own similar products. They must be able to object free of charge, when you collect the address and in every message.

**Tracking needs consent in the EU too.** Article 5(3) of the same directive allows storing or reading information on a person's device only with their consent, with narrow exceptions. Browse and cart tracking usually relies on cookies, so your cookie banner and consent choices apply.

**United Kingdom: PECR.** [Regulation 22](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22) sets the same idea. Marketing emails to individuals need consent, unless all three conditions apply: you got the details during a sale or negotiations for a sale, you market only similar products and services, and you offered a simple way to refuse at collection and in every message. Whether a checkout that was started but not paid counts as "negotiations for the sale" is a question for a legal adviser.

**Canada: CASL.** Canada requires consent before most commercial electronic messages. Our page on [CASL](/glossary/casl) explains the rules.

**Ad platforms.** Uploading a list to Google or Meta is sharing personal data with another company. Both platforms require you to follow their terms, and Google requires a privacy policy that discloses the sharing.

## Timing and frequency

- **Send the first cart email within hours, not days.** Klaviyo's suggested window is 2 to 4 hours after checkout starts.
- **Wait long enough for order data to sync.** Otherwise a customer who paid can still get a "you forgot something" email.
- **Stop after two or three emails.** Each extra reminder adds a chance of an unsubscribe or a spam complaint.
- **Do not repeat the series for every visit.** Use a rule such as "not in this flow in the last 30 days".
- **Keep a gap between retargeting emails and your other campaigns.** One person can trigger several flows in a week.

## Measuring email retargeting

Open rates are a weak signal now. Apple says Mail Privacy Protection "prevents senders from seeing if you've opened the email message they sent you" ([Apple Support](https://support.apple.com/guide/iphone/use-mail-privacy-protection-iphf084865c7/ios)). Measure clicks, orders and revenue from each email instead. Compare against a small group that did not get the series, if your tool allows it.

## Why list quality matters for email retargeting

Retargeting depends on the email address being right. A typo at checkout means the cart reminder bounces. An address that died two years ago bounces too.

Re-engagement emails carry the biggest risk. They go to people who have not opened your emails for a long time. Some of those addresses may no longer exist. Mailbox providers sometimes turn old, abandoned addresses into [spam traps](/glossary/spam-trap), which are addresses used to catch senders with old lists. Sending to them can harm your sender reputation.

Ad lists need clean data too. An address with a typo cannot match a Google or Meta account, so it only adds noise to your list.

Before a re-engagement campaign or a list upload, run your list through [email list cleaning](/email-list-cleaning). Remove addresses that are undeliverable. Collecting addresses with [double opt-in](/glossary/double-opt-in) also keeps typos off the list from the start.

## Email retargeting and email verification

Giggal.ai checks each address before you send or upload it. It checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists, without sending an email. Catch-all addresses get a deliverable or undeliverable result for 1 credit each. Pricing is $9.90 per 10,000 emails, and credits never expire.

## Questions people ask

### What is the difference between email retargeting and email remarketing?

Most people use the two terms for the same thing. Both can mean behavior-based emails or ads shown to an email list. Some writers use remarketing only for emails and retargeting only for ads, but there is no fixed rule.

### What is a retargeting email?

A retargeting email is an email sent because of something a known person did. Examples are a reminder about items left in a cart, a follow-up after someone viewed a product, or a message to a subscriber who stopped opening your emails.

### Is email retargeting legal under GDPR?

It can be, if you have a lawful basis to email the person and consent for the tracking where it is required. In the EU, marketing emails need prior consent, with a narrow exception for existing customers and similar products. Tracking with cookies usually needs consent under the ePrivacy Directive. Ask a legal adviser about your own case.

### How soon should I send an abandoned cart email?

Klaviyo suggests sending the first email 2 to 4 hours after someone starts a checkout, and a second one 20 to 48 hours later. Wait at least long enough for your order data to reach your email tool.

### Can I upload my email list to Google Ads or Facebook?

Yes, if you meet each platform's rules. Google's Customer Match and Meta's customer list Custom Audiences accept hashed email addresses. Google requires first-party data, a privacy policy that discloses the sharing and consent where the law requires it. Meta requires you to accept its Custom Audience Terms.
