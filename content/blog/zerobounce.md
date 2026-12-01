---
title: "ZeroBounce: What It Is, Its Products, Statuses and Pricing"
seoTitle: "ZeroBounce Guide: Products, Statuses, Prices and API"
description: "What ZeroBounce is, every product it sells, how its statuses work, pricing and free credits as of 1 December 2026, the API, and how long it keeps your data."
slug: zerobounce
date: 2026-12-01
updated: 2026-12-01
keyword: zerobounce
image: /blog/covers/zerobounce.webp
imageAlt: "ZeroBounce guide cover: 7 result statuses, 100 free monthly credits with a business domain, and a $39 minimum pay-as-you-go pack of 2,000 credits"
---

ZeroBounce is an email verification and deliverability platform. Its main product checks whether email addresses can receive mail, so you can remove bad addresses before you send. It also sells tools for warming up a domain, testing where your emails land, and monitoring blacklists and DMARC.

This guide explains each part of ZeroBounce for someone who just searched the name. Every fact comes from ZeroBounce's own website and documentation, checked on 1 December 2026. Giggal.ai is not affiliated with ZeroBounce, and we have not used the product ourselves. Numbers such as accuracy and customer counts are ZeroBounce's own claims.

![ZeroBounce homepage hero: Email Verification and Deliverability Platform, with claims of 99.6% accuracy, catch-all validation included and pay-as-you-go or subscription pricing, and a Create a free account button](/blog/shots/zerobounce-homepage.webp)
Screenshot of zerobounce.net, taken 1 December 2026.

## What is ZeroBounce?

ZeroBounce is a company that checks email lists. You upload a list or send addresses through its API, and it tells you which ones are safe to email. An email that cannot be delivered comes back as a bounce. Too many bounces can hurt your sender reputation, which is the trust mail providers such as Gmail give to your domain. ZeroBounce's name comes from this goal of sending with no bounces.

People write the name two ways. The company writes it as one word, "ZeroBounce". Many people search "zero bounce" as two words. Both mean the same company at zerobounce.net.

ZeroBounce's [About page](https://www.zerobounce.net/about) gives these company facts:

- It was founded in 2017 by Liviu Tanase.
- It is based in Santa Barbara, California.
- It says it has more than 650,000 customers and has verified over 60 billion emails.
- It says it owns its servers, which sit in data centers in Frankfurt, Germany and New York, USA.

The sign-in page for an existing account is `https://www.zerobounce.net/members/signin`. This is where the Log In button on zerobounce.net points.

## Every product ZeroBounce sells today

The Services menu on zerobounce.net groups the products under three headings. The table lists each one with ZeroBounce's own short description.

| Group | Product | What it does |
| --- | --- | --- |
| Clean your email list | Email Validation | Checks addresses and removes invalid, risky and duplicate ones |
| Clean your email list | Email Scoring | Gives each address an AI score from 1 to 10 |
| Clean your email list | Email Finder | Finds a business email from a name and company domain |
| Clean your email list | Email Activity Data | Shows when an address was last active |
| Build sending reputation | Email Warmup | Sends and engages with your mail to build trust with mail providers |
| Build sending reputation | Inbox Placement Test | Shows whether a test email lands in the inbox or spam |
| Build sending reputation | Email Server Testing | Checks your SPF, DKIM, DMARC and DNS setup |
| Monitor inbox health | Blacklist Monitoring | Watches 200+ blacklists for your domain or IP address |
| Monitor inbox health | DMARC Monitor | Reports who sends email using your domain |
| Monitor inbox health | Deliverability Dashboard | Shows inbox placement, spam rates and authentication status in one place |
| Service | Email Deliverability Consulting | Expert help to fix deliverability problems |
| Bundle | ZeroBounce ONE | A monthly subscription that combines credits and most tools above |

ZeroBounce also lists free tools: a Free Email Verifier, a Free List Evaluator, a Blacklist Checker and a Free DMARC Checker.

### Email Validation

Email validation is ZeroBounce's core product. You upload a file or use the API, and each address gets a status. ZeroBounce's FAQ on [what happens during verification](https://www.zerobounce.net/docs/frequently-asked-questions/understanding-email-verification/what-happens-during-the-email-verification-process) lists 9 steps:

1. **Syntax check.** Confirms the address is written in a valid format and tries to fix typos.
2. **DNS record check.** Confirms the domain has MX or A records. An MX record names the server that receives mail for a domain.
3. **Spam trap check.** Looks for known signs of spam traps. A spam trap is an address used to catch senders with poor lists.
4. **SMTP check.** Connects to the mail server. SMTP is the protocol mail servers use to pass email to each other.
5. **Proprietary check.** Runs ZeroBounce's own tests, which it does not describe in detail.
6. **Validity check.** Marks addresses that failed as invalid.
7. **Further qualifying.** Looks for abuse, global suppression, toxic, catch-all and disposable addresses.
8. **Retesting.** Tries uncertain results again from new IP addresses in other locations, to get around measures such as greylisting.
9. **Data append.** Adds data such as name, IP location, gender, SMTP provider, domain age and free or paid account.

ZeroBounce says it can clean 100,000 addresses in about 45 minutes.

### How to check a list with ZeroBounce

ZeroBounce's [upload guide](https://www.zerobounce.net/docs/products/uploading-files) describes these steps:

1. **Prepare the file.** The bulk validator accepts .txt, .xls, .xlsx and .csv files.
2. **Upload it.** ZeroBounce scans each file and rejects it if something looks unusual.
3. **Match the columns.** For spreadsheet files, it shows the first few columns and guesses what each one holds. You can correct its guess before validation starts.
4. **Choose the options.** The final pop-up lets you keep or turn off Catch-all Email Validation, described below.
5. **Download the results.** Each address comes back with a status. The results are deleted after 30 days.

### Verify+ and Catch-all Email Validation

Verify+ is an optional, free add-on. An account Owner or Admin turns it on in the account settings. Unlike the standard check, it sends an email to the address and reads the bounce response. ZeroBounce's [Verify+ page](https://www.zerobounce.net/docs/products/verify-plus) says it mainly helps with disabled Yahoo, AOL and Verizon addresses and with catch-all addresses. ZeroBounce says it raises accuracy on those addresses to 99.9%, which is its own claim.

When Verify+ is on and a bulk validation finds at least 5 catch-all addresses, ZeroBounce runs a second phase called [Catch-all Email Validation](https://www.zerobounce.net/docs/products/catch-all-email-validation). ZeroBounce says this phase applies deeper models and additional signals to those addresses. It can take up to 12 hours. Some catch-all addresses then become valid or invalid, and the rest stay catch-all. You can turn this phase off when you upload a file. ZeroBounce's own documentation warns that addresses marked valid after this step should still be sent to with caution.

### Email Scoring

Email Scoring uses AI to rate how likely an address is to engage with your email. ZeroBounce recommends it mainly for catch-all addresses. Each address gets a score from 1 to 10. A score of 1 means low engagement and a likely invalid or abandoned address. A score of 10 means an active address. ZeroBounce says a score of 0 means no score could be given. Scoring costs 1 credit per address, on top of the validation credit.

### Email Finder and Domain Search

Email Finder looks up a business email from a person's name and a company domain. A domain is the part of an address after the @, such as example.com. A successful search uses 20 credits, or one query on a ZeroBounce ONE plan. A search with no result is marked "Undetermined" and costs nothing. You can also upload a file of names and domains for a bulk search. ZeroBounce says the finder also identifies the email patterns a company uses. Domain Search is listed as a separate tool that uses the same credits.

### Email Activity Data

Activity Data shows whether an address has been active recently. ZeroBounce says it checks for activity in the last 30, 60, 90, 180, 365 or 365+ days. It can show the type of activity, such as opens, clicks or sends, and how many times it happened.

### Deliverability tools

ZeroBounce's deliverability tools are the Inbox Placement Tester, Email Server Tester, Blacklist Monitoring, DMARC Monitor and Email Warmup. Deliverability means whether your emails reach the inbox. SPF, DKIM and DMARC are DNS records that prove an email really came from your domain. The Email Server Test checks that these are set up correctly.

## How ZeroBounce result statuses work

Every address ZeroBounce checks gets one main status. Many also get a sub-status that gives the reason. ZeroBounce lists them on its [Status Codes (V2)](https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-status-codes) page. The status names below are exactly as ZeroBounce writes them.

![ZeroBounce result statuses: valid, invalid, catch-all, spamtrap, abuse, do_not_mail and unknown, with what each means and ZeroBounce's advice for each](/blog/fig-zerobounce-statuses.webp)

![ZeroBounce documentation page Status Codes (V2), with the Deliverability Status Explanation and the list of statuses valid, invalid, catch-all, spamtrap, abuse, do_not_mail and unknown](/blog/shots/zerobounce-status-codes.webp)
Screenshot of zerobounce.net/docs, taken 1 December 2026.

### valid

ZeroBounce says valid addresses are safe to email and have a bounce rate under 2%. Its sub-statuses include:

- `alias_address`: a forwarding address that sends mail on to a real inbox.
- `leading_period_removed`: a gmail.com address that started with a dot, which ZeroBounce removed.
- `alternate`: a valid secondary address, which ZeroBounce says gets less engagement.
- `gold`: ZeroBounce's label for the most active recipients.
- `accept_all`: explained in the catch-all section below.
- `role_based_accept_all`: a role address, such as info@, on a domain in the same accept_all list. ZeroBounce marks this one "Review" rather than "Safe to email".
- `ai_agent_mailbox`: a mailbox run by an AI agent rather than a person.

### invalid

Invalid addresses will bounce, and ZeroBounce says to delete them. Sub-statuses include `mailbox_not_found`, `failed_syntax_check`, `possible_typo`, `no_dns_entries`, `does_not_accept_mail`, `unroutable_ip_address` and `mailbox_quota_exceeded`. A full mailbox is temporary, so ZeroBounce marks that one "Review" instead of "Delete".

### catch-all and accept_all

A catch-all domain is a domain whose mail server accepts mail for any address, whether or not the mailbox exists. ZeroBounce's status for these addresses is `catch-all`. Its documentation says they are "impossible to validate without sending a real email". It describes them as riskier than valid addresses. It advises putting them in their own segment, sending at low volume first, and watching bounce and engagement rates. Other tools often label the same addresses "risky" or "accept-all".

ZeroBounce has two tools for these addresses. With Verify+ turned on, Catch-all Email Validation can move some of them to valid or invalid, as described above. Email Scoring gives each one an engagement score from 1 to 10. A catch-all result can also carry the sub-status `ai_agent_mailbox`, which means the mailbox, if active, is likely run by an AI agent.

ZeroBounce has a second label that is easy to confuse with this one. `accept_all` is a sub-status of valid, not a separate status. ZeroBounce uses it for domains on its own accept_all list. These are domains it has checked and that have historically delivered, such as amazon.com. So the same kind of domain can come back in two ways:

| What ZeroBounce returns | When | ZeroBounce's advice |
| --- | --- | --- |
| Status `valid`, sub-status `accept_all` | Catch-all domain that is on ZeroBounce's accept_all list | Safe to email |
| Status `catch-all` | Catch-all domain that is not on that list | Review, segment and send at low volume |

The results also include a `catchall_domain` field set to true or false. Our guide to [catch-all email addresses](/blog/what-is-a-catch-all-email-address) explains why these domains are hard to check.

### spamtrap and abuse

`spamtrap` means ZeroBounce believes the address is a spam trap. Its documentation says it detects many of these, but not all. `abuse` means the address belongs to someone known to report email as spam or click links in spam. ZeroBounce advises not to email either group. Our [spam trap glossary entry](/glossary/spam-trap) explains how traps work.

### do_not_mail

This status covers addresses that may exist but carry a risk. ZeroBounce lists 7 sub-statuses:

| Sub-status | What it means |
| --- | --- |
| `role_based` | A group address such as sales@, info@ or contact@ |
| `role_based_catch_all` | A role address on a catch-all domain |
| `disposable` | A temporary address that will expire |
| `toxic` | Known for abuse, spam or bot-created mailboxes |
| `global_suppression` | Found on global suppression lists, such as known complainers |
| `mx_forward` | The domain forwards its mail to one other domain |
| `possible_trap` | Contains words that suggest a spam trap, such as spam@ |

### unknown

`unknown` means ZeroBounce could not check the address. Its examples are a mail server that is offline or an anti-spam system that blocks the check. Sub-statuses include `greylisted`, `timeout_exceeded`, `failed_smtp_connection` and `antispam_system`. ZeroBounce does not charge credits for this result and suggests submitting these addresses again.

### Other fields in each result

Besides the status, each result can include `free_email` (true if the address is on a free provider), `mx_found`, `mx_record` and `smtp_provider`. Bulk files can also include the extra data from step 9 of the validation process.

## ZeroBounce pricing as of 1 December 2026

ZeroBounce sells credits in two ways: pay-as-you-go packs and a ZeroBounce ONE subscription. All figures below come from the [ZeroBounce pricing page](https://www.zerobounce.net/pricing/) on 1 December 2026.

### How ZeroBounce credits are used

| Action | Credits used |
| --- | --- |
| Validate one address | 1 |
| Score one address | 1 (on top of validation) |
| Find one email with Email Finder | 20 for a found email, 0 if not found |
| An `unknown` result | 0 |
| Removing a duplicate address | 0 |

### Pay-as-you-go prices

![ZeroBounce pay-as-you-go credit prices from 2,000 credits for $39 to 1,000,000 credits for $3,199](/blog/fig-zerobounce-payg-prices.webp)

The smallest pack is 2,000 credits for $39. The price per credit falls as the pack gets larger:

| Credits | Price | Per credit |
| --- | --- | --- |
| 2,000 (minimum) | $39 | $0.0195 |
| 5,000 | $69 | $0.0138 |
| 10,000 | $129 | $0.0129 |
| 25,000 | $274 | $0.01096 |
| 50,000 | $499 | $0.00998 |
| 100,000 | $649 | $0.00649 |
| 250,000 | $1,299 | $0.005196 |
| 500,000 | $2,199 | $0.004398 |
| 1,000,000 | $3,199 | $0.003199 |

For more than 1 million credits, the page asks you to contact ZeroBounce for enterprise pricing.

### ZeroBounce ONE subscription prices

ZeroBounce ONE is a monthly subscription. It includes validation and scoring credits plus the deliverability tools. The pricing page has a "Monthly" and an "Annually (Save 20%)" switch. Annual prices are shown per month.

| Credits per month | Monthly billing | Annual billing |
| --- | --- | --- |
| 10,000 (minimum) | $99 a month | $79 a month |
| 25,000 | $199 a month | $159 a month |
| 50,000 | $379 a month | $303 a month |
| 100,000 | $449 a month | $359 a month |
| 250,000 | $999 a month | $799 a month |
| 500,000 | $1,699 a month | $1,359 a month |
| 1,000,000 | $2,499 a month | $1,999 a month |

![ZeroBounce pricing page with the ZeroBounce ONE plan at $99 a month for 10,000 credits, and the included 250 warmup seeds a day, 100 inbox placement tests, 10,000 email finder or domain searches, 10 blacklist monitors, 1 DMARC monitor domain and 100 email server tests](/blog/shots/zerobounce-pricing.webp)
Screenshot of zerobounce.net/pricing, taken 1 December 2026.

At the 10,000 credit level, the calculator includes a set of tools by default. They are 250 warmup seeds a day, 100 inbox placement tests, 10,000 email finder or domain searches, 10 blacklist monitors, 1 DMARC monitor domain and 100 email server tests. Each of these amounts has its own up and down buttons on the page. On ONE, blacklist monitors are scanned every 8 hours. The page also lists these extras for ONE subscribers:

- Activity Data and Gold Recipients
- Deep deliverability insights
- Higher API rate limits
- Faster file processing
- 15% off pay-as-you-go credits and autopay
- VIP 24/7 support

The pricing FAQ says a ONE subscription can be cancelled at any time and that unused credits roll over each month.

### Do ZeroBounce credits expire?

The answer depends on your account, and ZeroBounce's own pages word it differently:

- **Pricing page:** credits never expire while you have an active ZeroBounce ONE subscription. Without ONE, "expiration rules may apply". They depend on when the account was created and how the credits were bought or received.
- **About page:** for accounts created on or before 1 June 2026, purchased credits never expire. For newer accounts, credits expire two years after the last purchase, unless you have an active ONE subscription.
- **Facts page:** its FAQ says pay-as-you-go credits never expire.

The pricing FAQ adds that promotional credits can follow other rules. ZeroBounce suggests reading its terms or asking your account manager. If expiry matters to you, confirm it with ZeroBounce before you buy.

### Payment options

ZeroBounce takes payment through PayPal and Stripe, and through Link. Its billing FAQ says pay-as-you-go checkout supports 135 currencies, chosen by your location. You can also set up Autopay, which buys new credits when your balance drops below a level you choose.

### The ZeroBounce accuracy guarantee

ZeroBounce says it guarantees 99.6% accuracy in writing. Its [guarantee page](https://www.zerobounce.net/docs/products/the-zb-guarantee) sets the threshold at 96% for AOL, Yahoo and Office 365 addresses, and 99.6% for everything else. If accuracy falls below the threshold, ZeroBounce refunds 5% of the validation cost for each 1% shortfall.

The 96% figure does not cover disabled accounts. The guarantee also has conditions. You must email only the valid file and remove toxic and disposable addresses. You must send within 72 hours of cleaning, to a list of at least 1,000 opt-in addresses that you did not buy. Only hard bounces count, which are bounces from addresses that do not exist. You must also send ZeroBounce the actual SMTP bounce codes and messages. Bounces caused by spam content, blacklisted IP addresses or throttling do not count.

## The ZeroBounce free plan: 100 credits a month

ZeroBounce has a free plan it calls Freemium. The pricing page says the free credits require a business or premium domain when you sign up. A business domain is your company's own domain, not a free one such as gmail.com.

| Freemium includes | Amount |
| --- | --- |
| Validation credits | 100 a month, refilled every month |
| Inbox placement test | 1 |
| Email server test | 1 |
| Blacklist monitor | 1, scanned every 24 hours |
| Email Finder searches | 10 |

The free plan does not include Activity Data, Email Warmup or DMARC monitoring. ZeroBounce also has a free single-address verifier on its website, which it says allows a few checks before you need to sign up.

## The ZeroBounce API

An API lets your own software send addresses to ZeroBounce and get results back automatically. The details below come from ZeroBounce's [API documentation](https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-validate-emails).

### Main endpoints

| Endpoint | What it does |
| --- | --- |
| `GET` or `POST /v2/validate` | Checks one address in real time |
| `POST /v2/validatebatch` | Checks up to 200 addresses in one request, with results in up to 70 seconds |
| `/v2/sendfile`, `/v2/filestatus`, `/v2/getfile`, `/v2/deletefile` | Uploads and manages bulk files on `bulkapi.zerobounce.net` |
| `/v2/getcredits` | Returns your credit balance |

The default address is `https://api.zerobounce.net`. There are also a US address, `api-us.zerobounce.net`, and an EU address, `api-eu.zerobounce.net`. ZeroBounce says the US address processes your data on servers in the United States. The single check takes a `timeout` setting from 3 to 60 seconds, with 30 seconds as the default. ZeroBounce says 96 to 98% of domains return in 1 to 5 seconds.

### An example validation request

This example uses placeholder values:

```
https://api.zerobounce.net/v2/validate?api_key=YOUR_API_KEY&email=jane.doe@example.com&ip_address=
```

The response includes `status`, `sub_status` and the other fields described above. ZeroBounce also offers a Sandbox Mode with test addresses, so you can try the API without using credits.

### Rate limits

ZeroBounce allows up to 80,000 validation requests in 10 seconds, or 100,000 for ZeroBounce ONE customers. Going over that limit blocks you for 1 minute. Sending a bad API key 200 times in 1 hour blocks you for 1 hour.

### SDKs and external use

ZeroBounce says its API has SDKs in 16 programming languages. An SDK is a ready-made code library that makes the API easier to call. It also lists an MCP server, which lets AI assistants call ZeroBounce.

ZeroBounce's documentation sets one limit on the API. You may not use it inside a third-party product, platform or service under the standard terms. That kind of use needs prior approval and a separate agreement with a minimum commitment.

## ZeroBounce integrations

An integration connects ZeroBounce to another app, so you can check a list without exporting it first. ZeroBounce's Email Scoring page says you can import lists through more than 60 integrations. Its integration documentation includes these, among others:

- Email marketing: Mailchimp, ActiveCampaign, Klaviyo, AWeber, Constant Contact, MailerLite, Drip, Moosend, Iterable, Customer.io
- CRM and sales: HubSpot, Salesforce, Pipedrive, Zoho, Microsoft Dynamics, Outreach, Zendesk Sell, monday.com
- Forms and websites: Gravity Forms, Contact Form 7, HubSpot Forms, Klaviyo Forms, Unbounce, Wix, WordPress and WooCommerce, a JS widget
- Files and automation: Google Sheets, Amazon S3, SFTP or FTP, Zapier, Clay, Cloudflare Workers
- Other: a browser extension, LinkedIn, ChatGPT, Claude

## How long ZeroBounce keeps your data

ZeroBounce describes its data rules in its documentation on [deleting your data](https://www.zerobounce.net/docs/products/deleting-your-data):

- **Results files are kept for 30 days.** ZeroBounce then deletes them automatically.
- **You get two reminders.** By default, ZeroBounce emails you 7 days and 2 days before deletion. You can turn these off under Profile, then Notification Settings.
- **You can delete files sooner.** You can remove your own files at any time.
- **Files are encrypted.** ZeroBounce says it encrypts uploaded and downloaded files, and does not store your addresses in its database.
- **Summary data goes too.** The summary you see in the Validate section is deleted when the file is deleted.

ZeroBounce lists these certifications and compliance claims: SOC 2 Type 2, ISO/IEC 27001:2022, GDPR, CCPA, PCI DSS and HIPAA-ready. Its [Facts page](https://www.zerobounce.net/facts) says customers can choose optional regional storage with Amazon Web Services, also for up to 30 days.

## ZeroBounce and Giggal.ai

Giggal.ai is also an email verification tool, so it does the same core job as ZeroBounce's Email Validation. It does not sell warmup, inbox placement or monitoring tools. If you want a side-by-side comparison of the two, see our [ZeroBounce alternative](/zerobounce-alternative) page.

Giggal.ai checks syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists, without sending an email. On catch-all addresses, it returns a deliverable or undeliverable result for 1 credit each. It verifies addresses behind 15 secure email gateways, such as Proofpoint and Mimecast. It costs $9.90 per 10,000 emails, pay as you go, and its credits never expire. New accounts get 1,000 free credits with no card. You can also check one address without signing up on the free [email checker](/email-checker).

## Questions people ask about ZeroBounce

### Is ZeroBounce free?

ZeroBounce has a free plan with 100 validation credits a month, refilled monthly. You need to sign up with a business or premium domain to get them. Larger volumes need a pay-as-you-go pack, from $39 for 2,000 credits, or a ZeroBounce ONE plan, from $99 a month.

### What does catch-all mean in ZeroBounce?

It means the address is on a domain whose server accepts mail for any address. ZeroBounce's status page says the standard check cannot confirm these mailboxes. It advises segmenting these addresses and sending to them at low volume first. With Verify+ on, its Catch-all Email Validation step can move some of them to valid or invalid. Domains on ZeroBounce's own vetted list come back as valid with the sub-status accept_all instead.

### Is ZeroBounce legit?

ZeroBounce is a company founded in 2017 by Liviu Tanase. It is based in Santa Barbara, California. It publishes its security certifications, including SOC 2 Type 2 and ISO/IEC 27001:2022, on its About and Facts pages. Its documentation says it deletes uploaded results after 30 days. Its accuracy guarantee is written down, with the conditions listed above.

### Does ZeroBounce charge for unknown results?

No. ZeroBounce says it never charges credits for unknown results or for removing duplicate addresses.

### How long does ZeroBounce take to clean a list?

ZeroBounce says it cleans 100,000 addresses in about 45 minutes. A single address through the API usually returns in 1 to 5 seconds, by ZeroBounce's figures. Catch-all Email Validation under Verify+ can take up to 12 hours.
