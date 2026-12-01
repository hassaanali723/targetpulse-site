---
title: "Mailchimp vs SendGrid: Marketing and Transactional Email Compared"
seoTitle: "Mailchimp vs SendGrid: Products, Prices, Use Cases"
description: "Mailchimp vs SendGrid on facts: four products, what each sends, prices on 1 December 2026, SMTP and API settings, and which fits which use case."
slug: mailchimp-vs-sendgrid
date: 2026-12-01
updated: 2026-12-01
keyword: mailchimp vs sendgrid
image: /blog/covers/mailchimp-vs-sendgrid.webp
imageAlt: "Mailchimp vs SendGrid cover: four products, two from each company, Mailchimp Transactional at $20 per 25,000 emails and SendGrid Email API Essentials from $19.95"
---

Mailchimp and SendGrid both send email for businesses. People search for Mailchimp vs SendGrid because each company sells two products that overlap with the other's. Mailchimp's marketing plans send email to a list of subscribers. SendGrid's Email API lets apps send messages such as password resets.

This page compares the two on published facts. It does not name a winner, because they are often bought for different jobs. Every fact comes from the official pricing pages, help centers and developer docs of Mailchimp and Twilio, checked on 1 December 2026. Giggal.ai is not affiliated with Mailchimp or Twilio, and we have not used either product for this page.

## Who makes Mailchimp and SendGrid

Mailchimp was founded in Atlanta in 2001 and bought by Intuit in 2021. On 19 November 2026, Intuit agreed to sell Mailchimp to Bending Spoons, with the close expected in early 2027. Our guide to [what Mailchimp is](/blog/what-is-mailchimp) explains its plans and features in detail.

SendGrid is owned by Twilio, a cloud communications company. Twilio's [press release](https://www.twilio.com/en-us/press/releases/twilio-completes-acquisition-sendgrid) dated 1 February 2019 announced that it had completed the acquisition. SendGrid's product pages, pricing and docs now live on twilio.com. For a full explanation of SendGrid itself, see [what is SendGrid](/blog/what-is-sendgrid).

## Marketing email and transactional email

The comparison makes sense once you know the two kinds of email these tools send.

**Marketing email** goes to many people at once. You write it once and send it to a list. Newsletters, sale announcements and product launches are marketing email. It counts as [promotional email](/glossary/promotional-email), and anti-spam laws such as the US CAN-SPAM Act require a way to unsubscribe.

**Transactional email** goes to one person because of something they did. Your app or website sends it automatically. A password reset, a sign-in code, a shipping notice and an [order confirmation email](/glossary/order-confirmation-email) are transactional.

The difference changes what you need from a tool. Marketing email needs a list, an editor, segments and reports. Transactional email needs an API or SMTP connection that your code can call. An API is a way for one program to send instructions to another over the internet. SMTP is the standard protocol mail servers use to pass email along.

Mailchimp's help article [About Transactional Email](https://mailchimp.com/help/about-transactional-email/) puts the difference this way. Mailchimp Marketing is an audience-based system. Mailchimp Transactional is a recipient-based system that sends to one person at a time.

## Mailchimp vs SendGrid: the four products side by side

Each company sells one product for each kind of email.

![Table of four products: Mailchimp Marketing priced by contacts, Mailchimp Transactional priced by blocks of 25,000 emails, SendGrid Email API priced by emails per month, and SendGrid Marketing Campaigns priced by contacts and emails](/blog/fig-mailchimp-vs-sendgrid-products.webp)

| | Mailchimp Marketing | Mailchimp Transactional | SendGrid Email API | SendGrid Marketing Campaigns |
| --- | --- | --- | --- | --- |
| Kind of email | Marketing | Transactional | Transactional | Marketing |
| Who uses it | Marketers, through a web app | Developers, through API or SMTP | Developers, through API or SMTP | Marketers, through a web app |
| Priced by | Number of contacts | Blocks of 25,000 emails | Emails sent per month | Contacts stored and emails sent |
| Free option | Free plan, 250 contacts | No free plan. New users can send up to 500 free emails to their verified domain | 60-day free trial, 100 emails a day | 60-day free trial, 100 contacts and 100 emails a day |
| Entry paid price | Essentials, $13 a month for 500 contacts | $20 per block, plus a Standard or Premium plan | Essentials, from $19.95 a month | Basic, from $15 a month |
| Stores your contact list | Yes, in an audience | No, your system sends recipient details each time | Not needed for sending | Yes |

Mailchimp's Transactional docs say contact lists cannot be uploaded or stored in Mailchimp Transactional. Your own system supplies the recipient with each request.

## Prices as of 1 December 2026

All prices are in US dollars and come from the official pricing pages on 1 December 2026. Both companies say prices change with volume, and both may add taxes or overage charges.

### Mailchimp Marketing

Mailchimp's [pricing page](https://mailchimp.com/pricing/marketing/) lists four plans. The regular starting prices are:

- **Free**: $0, up to 250 contacts, 500 sends a month and 250 a day.
- **Essentials**: $13 a month for 500 contacts. Sends up to 10 times your contact limit.
- **Standard**: $20 a month for 500 contacts. Sends up to 12 times your contact limit.
- **Premium**: $350 a month, which Mailchimp's help center says includes 10,000 contacts. Sends up to 15 times your contact limit.

The page also showed a limited-time 50% discount for 12 months on paid plans. Mailchimp counts subscribed, unsubscribed and non-subscribed contacts toward your plan.

### Mailchimp Transactional

Mailchimp's [Transactional pricing page](https://mailchimp.com/pricing/transactional-email/) sells email in blocks. Each block is a credit for 25,000 emails.

| Blocks per month | Emails per month | Price per block |
| --- | --- | --- |
| 1 to 20 | Up to 500,000 | $20 |
| 21 to 40 | 500,000 to 1 million | $18 |
| 41 to 80 | 1 million to 2 million | $16 |
| 81 to 120 | 2 million to 3 million | $14 |
| 121 to 160 | 3 million to 4 million | $12 |
| 161 or more | 4 million or more | $10 |

Transactional is an add-on to the Standard or Premium marketing plans, or the legacy Monthly plan. Essentials is not eligible. The page says new Transactional users can send up to 500 free emails to their verified domain. Unused emails in a block do not roll over to the next month. A dedicated IP address costs $29.95 a month extra. A dedicated IP is a sending address used only by your account.

### SendGrid Email API

Twilio's [Email API pricing page](https://www.twilio.com/en-us/products/email-api/pricing) lists four plans.

![SendGrid Email API pricing page on twilio.com showing Free Trial at $0 a month for 60 days, Essentials starting at $19.95 a month, Pro starting at $89.95 a month and Premier with custom pricing](/blog/shots/sendgrid-email-api-plans.webp)
Screenshot of twilio.com, taken 1 December 2026.

- **Free Trial**: $0 for 60 days, sending 100 emails a day. No credit card.
- **Essentials**: starting at $19.95 a month. Twilio's FAQ suggests it for sending 50,000 to 100,000 emails a month.
- **Pro**: starting at $89.95 a month. The FAQ points senders "scaling into the millions" to Pro.
- **Premier**: custom pricing for higher volumes.

The price inside each plan rises with your monthly volume. Use the slider on the pricing page to see the price for your volume.

Pro and Premier include one dedicated IP. They also include free email validations: 2,500 on Pro and 5,000 on Premier. Email activity history is searchable for 3 days on the trial and Essentials, and 7 days on Pro and Premier.

### SendGrid Marketing Campaigns

Twilio's [Marketing Campaigns pricing page](https://www.twilio.com/en-us/products/marketing-campaigns/pricing) lists a Free Trial, Basic, Advanced and Custom.

![SendGrid Marketing Campaigns pricing page on twilio.com showing Free Trial at $0 a month for 60 days, Basic starting at $15 a month, Advanced starting at $60 a month and Custom pricing](/blog/shots/sendgrid-marketing-campaigns-plans.webp)
Screenshot of twilio.com, taken 1 December 2026.

- **Free Trial**: $0 for 60 days. Stores 100 contacts and sends 100 emails a day.
- **Basic**: starting at $15 a month. Stores up to 100,000 contacts and sends up to 300,000 emails a month at its top tier.
- **Advanced**: starting at $60 a month. Stores up to 200,000 contacts and sends up to 1,000,000 emails a month at its top tier. Adds automation and dedicated IP access.
- **Custom**: custom pricing for higher volumes.

The page lists overage rates per extra email or contact. For example, Basic 5K includes 5,000 contacts and 15,000 emails a month, with an overage of $0.004 per extra email or contact.

The same page gives two different descriptions of free use. The plan cards and the overage section describe a Free Trial with 100 contacts and 100 emails a day for 60 days. The page's FAQ still describes a "Free Marketing Campaigns Plan" with 2,000 contacts and 6,000 emails a month. Both statements are Twilio's own. Confirm the current terms with Twilio before you plan around either one.

## Sending one email from code

Developers usually decide between the transactional products by how they connect. Both offer an HTTP API and SMTP.

### SMTP settings

Many website plugins and apps send through SMTP. You enter a host, a port, a username and a password.

![Table of SMTP settings: Mailchimp Transactional uses smtp.mandrillapp.com on port 587 with any username and an API key as the password; SendGrid uses smtp.sendgrid.net on port 587 with the username apikey and an API key as the password](/blog/fig-mailchimp-vs-sendgrid-smtp.webp)

| Setting | Mailchimp Transactional | SendGrid |
| --- | --- | --- |
| Host | `smtp.mandrillapp.com` | `smtp.sendgrid.net` |
| Port | `587`, also 25 or 2525, with STARTTLS available. `465` for SSL | `587`, also 25 or 2525, with STARTTLS. `465` for SSL |
| Username | Any text. Mailchimp suggests your account's primary contact email | The word `apikey` |
| Password | Any active API key | Your API key |

Sources: Mailchimp's [SMTP integration docs](https://mailchimp.com/developer/transactional/docs/smtp-integration/) and Twilio's [SMTP guide for SendGrid](https://www.twilio.com/docs/sendgrid/for-developers/sending-email/getting-started-smtp).

### API request examples

These examples follow each vendor's API reference. The addresses use the reserved example.com and example.org domains. Replace the key with your own.

SendGrid's Mail Send endpoint takes the API key in an `Authorization` header:

```bash
curl -X POST https://api.sendgrid.com/v3/mail/send \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "personalizations": [{ "to": [{ "email": "customer@example.org" }] }],
    "from": { "email": "orders@example.com" },
    "subject": "Your order 1042 has shipped",
    "content": [{ "type": "text/plain", "value": "Your order is on its way." }]
  }'
```

Mailchimp Transactional's send endpoint takes the API key inside the JSON body, in a field named `key`:

```bash
curl -X POST https://mandrillapp.com/api/1.4/messages/send \
  -H "Content-Type: application/json" \
  -d '{
    "key": "YOUR_API_KEY",
    "message": {
      "from_email": "orders@example.com",
      "subject": "Your order 1042 has shipped",
      "text": "Your order is on its way.",
      "to": [{ "email": "customer@example.org", "type": "to" }]
    }
  }'
```

Both services require you to prove you own the domain you send from. Mailchimp's [authentication docs](https://mailchimp.com/developer/transactional/docs/authentication-delivery/) say Transactional will not send from unverified domains or domains without a valid DMARC policy. You verify the domain, then add two DKIM CNAME records and a DMARC record. SendGrid's docs describe domain authentication under **Settings**, then **Sender Authentication**. It shows the DNS records to add, including a TXT record for DMARC.

### Tracking what happens after you send

Both transactional products can tell your app what happened to each email. They do this with webhooks. A webhook is a message one service sends to a web address on your server when an event happens.

- **SendGrid Event Webhook.** Twilio's docs list delivery events such as processed, delivered, deferred, dropped and bounce. They also list engagement events such as open, click, spam report and unsubscribe. The Email API pricing page allows 1 Event Webhook on the trial, 2 on Essentials and 5 on Pro and Premier.
- **Mailchimp Transactional webhooks.** Mailchimp's docs say webhooks send events such as sends, bounces, opens, clicks and spam reports to a URL you choose. The events arrive in batches as HTTP POST requests.

Your app can use these events to mark a bad address in your own database. That stops it from sending to the same address again.

## Marketing features compared

If your main job is newsletters and campaigns, compare Mailchimp Marketing with SendGrid Marketing Campaigns.

| Feature | Mailchimp Marketing | SendGrid Marketing Campaigns |
| --- | --- | --- |
| Email editor | Drag-and-drop builder and templates | Design editor and code editor |
| A/B testing | Essentials, Standard, Premium | Free Trial, Basic, Advanced |
| Automation | Essentials: 4 flow steps. Standard and Premium: 200 flows | Listed on Free Trial, Advanced and Custom. Not listed on Basic |
| Signup forms | Included on every plan | Trial 1, Basic 5, Advanced 15 |
| Users | Seats: Free 1, Essentials 3, Standard 5, Premium unlimited | Additional teammates: Trial 1, Basic 1, Advanced 1,000 |
| Support | Free: 30 days email. Paid: 24/7 email and chat, or phone and priority on Premium | Trial: ticket. Basic: ticket, chat, phone. Advanced: guaranteed response times |

The Mailchimp column comes from Mailchimp's plan comparison page. The SendGrid column comes from Twilio's Marketing Campaigns pricing page.

## Which product fits which use case

These cases match common needs to the published facts. None of them makes one company better overall.

**A small shop that sends a monthly newsletter to 400 subscribers.** This is marketing email to a list. Mailchimp's Free plan stops at 250 contacts, so this list needs Essentials or above. SendGrid Marketing Campaigns would need Basic after its 60-day trial.

**A web app that sends password resets and receipts.** This is transactional email from code. SendGrid's Email API and Mailchimp Transactional both fit. Mailchimp Transactional also requires a Standard or Premium marketing plan. SendGrid's Email API is sold on its own.

**A developer who wants to test sending for free.** SendGrid's Email API has a 60-day trial at 100 emails a day. Mailchimp Transactional has no free plan. Its pricing page offers new users up to 500 free emails to their verified domain, but the add-on still needs a Standard or Premium plan.

**A team that wants marketing and transactional email in one company.** Both companies sell both kinds. With Mailchimp, the Transactional add-on sits on a Standard or Premium plan. With SendGrid, the Email API and Marketing Campaigns are priced as separate plans.

**A sender who needs a dedicated IP.** SendGrid includes one on Email API Pro and Premier. Marketing Campaigns Advanced includes dedicated IP access. Mailchimp Transactional sells one for $29.95 a month.

**A marketer who also wants SMS campaigns.** Mailchimp offers SMS as an add-on to paid marketing plans in select countries. Check Twilio's own messaging products if you need SMS alongside SendGrid.

## Using both tools together

Some businesses send newsletters from Mailchimp and app email from SendGrid. This works, but two things need care.

First, unsubscribes do not move between the tools on their own. If someone unsubscribes from your Mailchimp newsletter, SendGrid does not know. Transactional email such as receipts can still go to them. Marketing email sent through SendGrid must respect that unsubscribe too.

Second, bounces are tracked separately. An address that bounces in SendGrid is not cleaned in Mailchimp. Each tool learns about a bad address only when it sends to it.

## Email verification for both

Bounces hurt both kinds of sending. A bounced newsletter raises your bounce rate. A bounced receipt means a customer never got it, often because they mistyped their address at checkout.

Mailchimp says it cannot predict whether an email will bounce before you send it. Checking addresses before they enter your list or your database avoids the bounce. SendGrid Email API Pro and Premier include free validations for this. Another option is a separate verifier.

Giggal.ai checks an address's syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. The [email validation API](/email-validation-api) can check signups as they arrive, and a CSV upload checks a whole list. It costs $9.90 per 10,000 emails, credits never expire, and new accounts get 1,000 free credits with no card.

## Questions people ask

### Is SendGrid the same as Mailchimp?

No. They are separate companies. Twilio owns SendGrid. Intuit owns Mailchimp, and has agreed to sell it to Bending Spoons. Both sell marketing email and transactional email products.

### Can I send newsletters with SendGrid?

Yes. SendGrid Marketing Campaigns is its newsletter product, with an editor, segments, signup forms and A/B testing. Plans start at $15 a month after a 60-day free trial.

### Can I send transactional email with Mailchimp?

Yes, through Mailchimp Transactional, formerly called Mandrill. It is a paid add-on to the Standard or Premium marketing plans. It costs $20 per block of 25,000 emails for the first 20 blocks.

### Does SendGrid have a free plan?

Twilio's plan cards list a 60-day Free Trial, not a lasting free plan. The Email API trial sends 100 emails a day. The Marketing Campaigns trial stores 100 contacts and sends 100 emails a day. Other text on the same pages still says "free plan". The Marketing Campaigns FAQ describes a free plan with 2,000 contacts and 6,000 emails a month. That conflict is on Twilio's own page, so check with Twilio before you rely on either.

### How are the two priced differently?

Mailchimp Marketing charges by the number of contacts in your audience. SendGrid's Email API charges by the number of emails you send each month. Mailchimp Transactional charges by blocks of 25,000 emails. SendGrid Marketing Campaigns charges by contacts stored and emails sent.
