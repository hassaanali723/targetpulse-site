---
title: "Best Email Verification API in 2026: 11 APIs Compared on Price, Limits and Catch-All"
seoTitle: "Best Email Verification API: 11 APIs Compared (2026)"
description: "Compare 11 email verification APIs on price per 1,000 checks, rate limits, batch size, catch-all handling and unknown billing, from each vendor's own docs."
slug: best-email-verification-api
date: 2026-12-10
updated: 2026-12-10
keyword: best email verification api
image: /blog/covers/best-email-verification-api.webp
imageAlt: "Best email verification API comparison cover: 11 APIs, $0.45 to $3.20 per 1,000 checks at 1 million, facts checked in December 2026"
cta: "Test the Giggal.ai email verification API with 1,000 free credits"
---

The best email verification API depends on what you send through it. A signup form needs fast single checks. A cold email team needs answers on catch-all addresses. A data provider needs high rate limits and a low price at millions of checks. No single API wins on all three.

This guide compares 11 email verification APIs on the facts a developer or buyer can check: price at 10,000, 100,000 and 1 million checks, rate limits, batch size, how bulk results come back, SDKs, catch-all handling and whether unknown results cost a credit. Every fact comes from each vendor's own API documentation and pricing page, read on 9 and 10 December 2026.

Two things to know before you read. First, Giggal.ai makes one of these APIs, so we list it too. We state its weak points as plainly as its strong ones. Second, we did not run an accuracy test, and we do not repeat vendors' accuracy claims. Each vendor measures accuracy its own way, so those numbers cannot be compared. The last section explains how to test accuracy yourself on your own data.

## The best email verification API for each need

These picks come straight from the tables below. Each one names the fact behind it.

- **Lowest price at 10,000 and 100,000 checks:** Giggal.ai, at $9.90 and $76. Reoon is next at $11.90 and $116.40.
- **Lowest price at 1 million checks:** MillionVerifier, at $449. DeBounce is $750 and Giggal.ai is $680.
- **Highest published rate limit:** ZeroBounce, at 80,000 requests every 10 seconds on its validate endpoint.
- **Most official SDKs:** ZeroBounce, with libraries for 13 languages and platforms.
- **Largest single batch:** Kickbox, at up to 1 million addresses per batch request.
- **Valid or invalid on catch-all addresses:** Giggal.ai and BounceBan. BounceBan charges 1 credit. Giggal.ai charges 1 credit on single checks, and 1 more credit per catch-all address in batch jobs. Most other APIs return a catch-all or risky status instead.
- **Bulk results sent to your server by callback:** ZeroBounce, NeverBounce, Kickbox, Emailable, Bouncer and BounceBan. The others make you poll for results.

## What an email verification API does

An email verification API checks whether an email address can receive mail. Your code sends an address, and the API returns a status such as valid, invalid or unknown, plus flags that describe the address.

The check runs in steps. The API checks the syntax first. Then it looks up the domain's MX records to find its mail server. Then it connects to that server and asks whether the mailbox exists. It closes the connection before any email is sent, so the person never receives anything.

Most APIs offer two ways to call them:

- **Single (real-time) checks.** You send one address and get the result in the same response. This suits signup forms, lead capture forms and CRM imports of a few records.
- **Bulk or batch jobs.** You send a list in one request. The API processes it in the background, and you collect the results later. This suits list cleaning and large imports.

## Email verification API vs email validation API

People use the two names for the same thing. Vendors mix them too. ZeroBounce calls its product an "email validation API", while Kickbox calls the same kind of product a "verification API".

When a difference is drawn, it is this. Validation often means checks that need no mail server, such as syntax, domain and disposable domain checks. These are fast, so they suit forms. Verification means the full check, including the connection to the mail server to confirm the mailbox exists. Every API in this guide does the full check. If your main need is checking addresses as users type them, see our [email validation API](/email-validation-api) for form checks.

## How to choose an email verification API: 9 things to compare

### 1. The result statuses

Every API returns a main status. The names differ. Kickbox, Emailable, Bouncer and BounceBan use deliverable, undeliverable, risky and unknown. ZeroBounce uses valid, invalid, catch-all, unknown, spamtrap, abuse and do_not_mail. NeverBounce uses valid, invalid, disposable, catchall and unknown.

Read the docs for every status before you write code. Your code needs a rule for each one: send, remove, or check again later.

### 2. How it handles catch-all addresses

A catch-all domain accepts mail for every address, real or not. So a normal check cannot tell a real mailbox from a typo. Most APIs return a status such as catch-all, accept-all or risky for these addresses and leave the decision to you.

This matters most for B2B lists. Many company domains run as catch-all, so a large part of a sales list can come back without a clear answer. Some APIs go further and check whether the mailbox exists, then return valid or invalid. Check two things in the docs: does the API return a definite answer for catch-all addresses, and does that cost extra? Our guide on [what a catch-all email address is](/blog/what-is-a-catch-all-email-address) explains the mechanics.

### 3. Whether unknown results cost a credit

An unknown result means the mail server did not give a clear answer. Most APIs in this guide do not charge for it, or refund the credit. A few do not say. If your list has many unknown results, this changes your real cost per useful answer.

### 4. The price at your volume

Prices per 1,000 checks fall as you buy more, and they fall at different rates for each vendor. The gap is large. At 1 million checks, the APIs in this guide range from $449 to $3,199. Compare the price at the volume you will really use, not the entry price.

### 5. Rate limits

Rate limits cap how many requests you can send in a time window. A signup form needs only a few requests a second. A platform that verifies millions of records a day needs far more. Check the limit for single checks and for batch jobs separately, because many APIs set them apart. Ask whether the vendor raises limits for high-volume accounts.

### 6. Batch size and how results come back

Published batch sizes in this guide range from 50,000 addresses per request to 1 million, and ZeroBounce's file API states no limit. Results come back in one of two ways. With a callback (also called a webhook), the API sends the results to a URL on your server when the job ends. With polling, your code asks the API for the job status every few seconds until it is done. Callbacks need less code to run. Polling needs no public URL on your side.

### 7. SDKs and authentication

An official SDK saves you writing HTTP code. ZeroBounce lists 13. Several APIs list none, and you call them as plain REST endpoints. That is not hard, but check how the API key is sent. Some APIs take it in the URL query string. Keys in URLs can end up in server logs, so a header is safer.

### 8. Free credits and a test mode

Most vendors give 100 to 1,000 free credits. Some also offer a sandbox or test key that uses no credits. A test key lets you build and test your integration without paying for every run.

### 9. Whether credits expire

Most vendors in this guide say their pay-as-you-go credits never expire. NeverBounce credits expire 12 months after purchase. This matters if you buy a large pack to get a lower price per 1,000.

## Email verification API pricing compared

Regular pay-as-you-go prices from each vendor's pricing page, read on 9 and 10 December 2026. These are one-time credit packs, not monthly plans. Time-limited sale prices are not included.

| API | 10,000 checks | 100,000 checks | 1,000,000 checks | Per 1,000 at 1M | Smallest purchase |
|---|---|---|---|---|---|
| Giggal.ai | $9.90 | $76 | $680 | $0.68 | 3,000 credits for $5 |
| MillionVerifier | $39 | $149 | $449 | $0.45 | 10,000 credits for $39 |
| DeBounce | $25 | $135 | $750 | $0.75 | 5,000 credits for $15 |
| Reoon | $11.90 | $116.40 | $972 | $0.97 | 10,000 credits for $11.90 |
| Clearout | $65 | $400 | $1,400 | $1.40 | 5,000 credits for $40 |
| BounceBan | about $40 | about $300 | about $1,700 | about $1.70 | 10,000 credits |
| Bouncer | $60 | $400 | $2,000 | $2.00 | 1,000 credits for $8 |
| Emailable | $60 | $420 | $2,100 | $2.10 | 5,000 credits |
| NeverBounce | $50 | $400 | $2,500 | $2.50 | 1,000 credits for $8 |
| Kickbox | $70 | $500 | $2,999 | $3.00 | 500 credits for $5 |
| ZeroBounce | $129 | $649 | $3,199 | $3.20 | 2,000 credits for $39 |

BounceBan publishes a price per credit for each volume on a slider, so its totals above are our own calculation from those rates. Clearout shows its prices as "onwards". Where the docs say it, a standard API check costs 1 credit, the same as in the vendor's web app.

## Catch-all handling and unknown billing compared

This table shows what each API returns for a catch-all address and whether you pay for unknown results, as each vendor's docs and pricing page state it.

| API | What the API returns for a catch-all address | Unknown results |
|---|---|---|
| Giggal.ai | Valid or invalid, with a catch-all score from 0 to 100. Included in the 1 credit on single checks. Batch jobs check catch-all addresses in a second job at 1 credit each. | Refunded |
| BounceBan | Verifies catch-all and gateway-protected addresses by default at 1 credit. You can turn this off, and those addresses then return unknown at 0 credits. | Refunded on bulk; single checks cost 1 credit |
| ZeroBounce | A catch-all status. A separate Verify+ option runs a second phase on catch-all rows in bulk files; its price is not stated in the docs. | Not charged |
| Clearout | A catch-all status. Its Deep Verify feature can return a safe to send yes or no, at 5 credits for a yes or no and 1 credit for risky. | Not charged |
| MillionVerifier | A catch_all result. Its homepage says catch-all verification is included at no extra cost. | Refunded |
| Kickbox | Risky, with an accept_all flag | Not charged |
| Emailable | Risky, with an accept_all field. The accept-all check is off by default. | Refunded when the list finishes |
| Bouncer | Risky, with an acceptAll field | Not charged |
| NeverBounce | A catchall status | Not stated |
| Reoon | A catch_all status, charged 1 credit | Refunded |
| DeBounce | A gsuite option detects accept-all on Google Workspace domains. Its pricing page lists catch-all validation at 10 credits per address. | Not stated |

## Rate limits, batch jobs and SDKs compared

| API | Published rate limit | Batch size | Bulk results | Official SDKs |
|---|---|---|---|---|
| ZeroBounce | 80,000 requests per 10 seconds on validate | No stated limit on the file API | Callback or polling | 13, including Python, JavaScript, Java, PHP, Go, C# and Ruby |
| Kickbox | 8,000 requests per minute, and 25 parallel requests per IP | Up to 1 million addresses | Callback or polling | Node.js, PHP, Python, Ruby |
| Emailable | 25 per second on verify, 5 per second on batch | 50,000 addresses | Callback or polling | Ruby, Node.js, Python, and a CLI |
| Bouncer | 1,000 per minute on real-time checks | 100,000 addresses | Callback or polling | Java |
| BounceBan | 25 per second on single checks, 3 per second on bulk | About 500,000 recommended; CSV up to 25 MB | Webhooks or polling | None |
| NeverBounce | 10 jobs at once and 50 runs a day; per-second limit not stated | 25 MB per request | Callback or polling | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Clearout | 45 to 190 requests per minute, by pack size | Not stated | Polling | Node.js |
| DeBounce | 5 calls at once | 200,000 addresses, one bulk job at a time | Polling | None stated |
| Reoon | 5 threads at once on single checks | 50,000 addresses, one task at a time | Polling | None |
| MillionVerifier | Not stated | Not stated | Polling | None |
| Giggal.ai | 300 requests per 15 minutes; 30 batch jobs per 15 minutes; raised per account on request | 50,000 addresses | Polling | None; an MCP server, Zapier and n8n |

## The 11 email verification APIs, one by one

### Giggal.ai

Giggal.ai is our own product. Its [email verification API](/email-verification-api) has an endpoint for single checks and a batch endpoint for up to 50,000 addresses per job. On catch-all and gateway-protected addresses, it checks whether the mailbox exists and returns valid or invalid with a score, instead of a risky status. Unknown results are refunded, and credits never expire. New accounts get 1,000 free credits with no card.

Its weak points are rate limits and tooling. The standard limit of 300 requests every 15 minutes is the lowest in this guide. It is raised per account for high-volume users, but you have to ask. There is no official SDK and no batch callback, so your code polls for results. Batch results are kept for 48 hours.

**Good fit for:** B2B sales and cold email lists with many catch-all addresses, and buyers who want a low price at 10,000 to 1 million checks.

### ZeroBounce

ZeroBounce has the highest published rate limit and the most SDKs in this guide. Its single endpoint takes a timeout from 3 to 60 seconds. Its file API has no stated limit on list size and can send results to a callback URL. It returns catch-all as its own status. A Verify+ option checks catch-all rows in a second phase on bulk files. It does not charge for unknown results. It is also the most expensive API here at every volume we compared.

**Good fit for:** teams that want a long list of SDKs and very high request volumes, and can pay for them.

### NeverBounce

NeverBounce offers single checks and bulk jobs with a callback URL, plus SDKs for 7 languages. Its docs limit accounts to 10 jobs at once and 50 runs a day. Catch-all addresses come back with a catchall status. Its credits expire 12 months after purchase, which is unusual in this group.

**Good fit for:** teams that work in one of its SDK languages and use credits within a year.

### Kickbox

Kickbox accepts up to 1 million addresses in one batch request, the most in this guide. Its single endpoint has a default timeout of 6 seconds that you can raise to 30. It returns catch-all addresses as risky with an accept_all flag. Unknown results do not use credits, and sandbox keys let you test without spending any.

**Good fit for:** large batch jobs and teams that want a free sandbox for testing.

### Emailable

Emailable's single endpoint takes a timeout from 2 to 10 seconds. If the check is not done in time, it returns a status code that tells you to retry, so your form does not hang. Batch jobs hold 50,000 addresses, and larger batches are available to enterprise accounts. The accept-all check is off by default because it slows responses. Test keys use no credits, and credits never expire.

**Good fit for:** signup forms where a fast, predictable response time matters most.

### MillionVerifier

MillionVerifier is the lowest-priced API in this guide at 1 million checks, at $449. Its single endpoint takes a timeout from 2 to 60 seconds. Bulk checks run through CSV file upload, and you poll for the report. It returns catch-all addresses as catch_all. It lists no SDKs and no published rate limit.

**Good fit for:** high-volume list cleaning where price per 1,000 matters more than tooling.

### Bouncer

Bouncer accepts batches of up to 100,000 addresses and can send results to a callback URL. It recommends batches of 1,000 to 10,000. It returns catch-all addresses as risky with an acceptAll field. It does not charge for unknown results, and a sandbox lets you test for free. It lists a Java SDK.

**Good fit for:** mid-size batch work with callbacks.

### Clearout

Clearout's rate limit rises with the size of the pack you buy, from 45 requests a minute on a 10,000 pack to 190 on a 1 million pack. Its Deep Verify feature can return a safe to send yes or no on catch-all addresses, at 5 credits for a definite answer. The Deep Verify list limit is 1,000 addresses by default. It lists a Node.js SDK.

**Good fit for:** teams that need definite answers on a smaller set of catch-all addresses and accept a higher cost per check for them.

### Reoon

Reoon is the second lowest price at 10,000 and 100,000 checks. It has two single modes. Quick mode answers in under half a second. Power mode does the full check and can take from a few seconds to over a minute. Batch tasks hold 50,000 addresses and run one after another. Catch-all addresses come back as catch_all and cost 1 credit. Its live API needs an account review first.

**Good fit for:** small budgets, and forms that only need the fast quick mode.

### DeBounce

DeBounce takes lists of up to 200,000 addresses, but runs one bulk job per account at a time. Single checks allow 5 calls at once. Catch-all validation is listed on its pricing page at 10 credits per address. Its docs do not say how unknown results are billed.

**Good fit for:** low-cost checks on lists that do not need catch-all answers.

### BounceBan

BounceBan checks catch-all and gateway-protected addresses by default, at the normal 1 credit. You can turn this off with one parameter, and those addresses then return unknown at no cost. Its standard single endpoint waits 15 seconds, then switches to an async result. It sends results by webhook or lets you poll. It has no SDKs, and test credits are given by email request.

**Good fit for:** B2B lists with many catch-all addresses, for teams that do not need SDKs.

## Which email verification API fits your use case

### Signup and lead capture forms

You need a fast single endpoint with a timeout you control. A form should never wait 30 seconds. Kickbox (6 second default) and Emailable (2 to 10 seconds, with a retry code) document this clearly. Also check for disposable and role-based flags, so you can block throwaway addresses.

### Cold email and B2B sales lists

You need answers on catch-all addresses, because many company domains are catch-all. An API that returns risky for them leaves you to guess, or to delete real buyers. Compare what each API returns for catch-all addresses and what it costs, using the catch-all table above.

### CRM cleaning and data imports

You need batch jobs, and results you can map back to your records. A callback saves polling code. Check how long results are stored, so your sync job can fetch them in time. If your CRM is HubSpot or Salesforce, check for a ready-made integration before you write code.

### Data providers and SaaS platforms

You need high rate limits, large batches and a low price at millions of checks. Ask for volume pricing and a higher rate limit in writing before you build. If you plan to resell results or show them inside your product, check the vendor's terms. Some, including ours, do not allow reselling without an agreement. For Giggal.ai volume pricing and higher limits, see [enterprise email verification](/enterprise).

## How to test an email verification API before you commit

Vendor accuracy claims cannot be compared, so test on your own data.

1. **Sign up for free credits** with two or three APIs from the tables above.
2. **Build a test list of 100 to 200 addresses** you already know the answer for. Take addresses that bounced in past campaigns, addresses that replied, and a set from company domains you know are catch-all. Use only data you have the right to process.
3. **Run the same list through each API.** Use the same type of call you will use in production, single or batch.
4. **Count the results.** For each API, count how many known-good addresses came back valid, how many known bounces came back invalid, and how many came back unknown, risky or catch-all.
5. **Time the single checks.** Note the slowest response, not only the average. A form feels the slow ones.
6. **Check the credits used.** Compare the credits spent with the number of useful answers. An API that is cheaper per credit but returns many unclear results can cost more per useful answer.

## Questions people ask about email verification APIs

### Is there a free email verification API?

Most APIs in this guide give free credits to start, usually 100 to 1,000. Giggal.ai gives 1,000 free credits with no card. Kickbox, Emailable and Bouncer also offer test keys or a sandbox that use no credits. No vendor here offers unlimited free checks through the API.

### How much does an email verification API cost?

At 10,000 checks, the APIs in this guide cost from $9.90 to $129. At 1 million checks, they cost from $449 to $3,199, which is $0.45 to $3.20 per 1,000. Most charge 1 credit per address. Some charge extra for catch-all checks, and some do not charge for unknown results.

### How fast is an email verification API?

It depends on the mail server being checked, not only on the API. ZeroBounce's docs say a single check takes from 1 to 30 seconds. Reoon's quick mode answers in under half a second, but it skips the full mailbox check. For forms, set a timeout and decide what to do when it runs out.

### Can an email verification API check catch-all addresses?

Most APIs detect catch-all domains and return a catch-all, accept-all or risky status. Fewer check the mailbox itself and return valid or invalid. In this guide, BounceBan does this at 1 credit. Giggal.ai does it at 1 credit on single checks, and at 1 more credit per catch-all address in batch jobs. Clearout does it with Deep Verify, at 5 credits per definite answer.

### Does email verification guarantee zero bounces?

No. A mailbox can be deleted after you check it, and some servers accept mail and bounce it later. Verification removes most bad addresses before you send. Check lists again before each large send, because addresses go bad over time.

### Is it safe to send email addresses to a verification API?

You are sending personal data to another company, so check its privacy policy, where it processes data, and how long it keeps results. Under GDPR, ask whether the vendor signs a data processing agreement. Send only the addresses you need checked, and keep your API key on your server, never in browser code.
