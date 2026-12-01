---
title: "Voila Norbert: How the Email Finder Works, Prices and Verification"
seoTitle: "Voila Norbert: Email Finder, Prices and Verification"
description: "What Voila Norbert is, how its email finder and Verify tool work, plans and prices as of 1 December 2026, the 50 free credits, the API, and catch-all domains."
slug: voila-norbert
date: 2026-12-01
updated: 2026-12-01
keyword: voila norbert
image: /blog/covers/voila-norbert.webp
imageAlt: "Voila Norbert guide cover: 50 free credits on sign-up, the Valet plan at $49 a month on monthly billing, and pay-as-you-go verification at $0.003 per email"
---

Voila Norbert is an email finder. You give it a person's full name and their company's website domain, and it returns a likely work email address. The company behind it is VoilaNorbert, LLC. It also sells email verification, contact enrichment and email sequences.

This guide explains each part of Voila Norbert, using only what Voila Norbert says on its own website, help center and API documentation. Giggal.ai is not affiliated with Voila Norbert, and we have not used the product ourselves. All prices are as of 1 December 2026.

![Voila Norbert homepage hero with the headline "I can find anyone's email address" and a button offering 50 free leads](/blog/shots/voila-norbert-homepage.webp)
Screenshot of voilanorbert.com, taken 1 December 2026.

## What is Voila Norbert?

Voila Norbert is a tool for finding and checking business email addresses. People use it to contact someone at a company when they do not have that person's address. The site names sales, recruiting, PR, content marketing and business development as common uses.

You will see the name written several ways. The company writes it as "VoilaNorbert" in its legal name and "Voila Norbert" on most pages. Some people search for "voilà norbert" with the French accent, or just "Norbert email finder". They all mean the same product. The site uses a cartoon butler called Norbert, and the plans are named after household staff.

### What Voila Norbert sells today

The menus and product pages on [voilanorbert.com](https://www.voilanorbert.com/) list these products:

| Product | What it does, as Voila Norbert describes it | How you pay |
| --- | --- | --- |
| Email finder (Prospecting) | Finds a person's email from their name and company domain | Monthly or yearly plan, by leads found |
| Verify | Checks whether addresses on a list can receive email | Pay as you go, per email |
| Enrich | Adds job title, company, location and social profiles to an email address | Pay as you go, per email |
| Email Sequences | Sends automated follow-up emails, with warmup and AI writing | Per user, monthly or yearly |
| Chrome extension | Finds contact details while you browse, including on LinkedIn | Uses your finder credits |
| Prospect Finder | Searches prospects by keyword, industry, job title and location | Part of the finder |
| Google Sheets add-on | Uses Norbert inside Google Sheets | Uses your credits |
| API | Lets your own software call the finder, Verify and Enrich | Uses the same credits and rates |

The help center says Voila Norbert does not search for phone numbers. It also says it cannot find an email from someone's Facebook account.

## How the Voila Norbert email finder works

### What you need to search

To find one address, you need two things. The first is the person's full name. The second is the domain their company uses for email. A domain is the part of an email address after the @, such as example.com. Voila Norbert also accepts a company name instead of a domain, but its help center says the search "works best with the domain name".

Some companies use one domain for their website and a different one for email. Voila Norbert's FAQ says that if a search finds nothing, you should check that you used the email domain.

### How Norbert finds the address

Voila Norbert's help center gives a short description of the method. It first checks that the domain is valid. It then tries different combinations of the first and last name to build likely addresses, such as jane.doe@example.com or jdoe@example.com. It also checks its own contact database and several third-party databases.

The Verify page adds that Norbert runs each found address through its verification process. Each result then gets a "certainty score". That score tells you how sure Norbert is that the address is right.

If you want to see the common name patterns for yourself, our [email permutator](/email-permutator) lists them for any name and domain.

### Ways to search

- **Single search.** Type the first name, last name and domain into the app. The email finder page says Norbert returns a result in under a second.
- **Bulk search.** Upload a CSV file with many names and domains. CSV is a plain spreadsheet file format that Excel and Google Sheets can export. The help center says files can have millions of lines. Results arrive as they are processed, and you can download them as CSV or to Google Sheets.
- **Chrome extension.** Voila Norbert lists a Chrome extension called "Email Finder by VoilaNorbert". It finds contact details on the page you are viewing.
- **Prospect Finder.** This filters people by keyword, industry, job title and location. Voila Norbert says it holds data for over 100 million prospects. That figure is the vendor's own claim.
- **API.** Developers can send searches from their own code. The API section below has the details.

### What the score and the colored dot mean

Voila Norbert shows how confident it is in each address in two ways. The API returns a number. The app shows a colored dot.

![What each Voila Norbert signal means: API score 100 means found and checked against the mail server, 80 means found but not checked, 5 means found through outside services and not verifiable; green, yellow and red dots; Verify results deliverable, risky and bounce](/blog/fig-voila-norbert-signals.webp)

The [API documentation](https://api.voilanorbert.com/2018-01-08/) lists three score values:

- **100:** the address was found and checked against the mail server, and it appears valid. A mail server is the computer that receives email for a domain.
- **80:** the address was found, but Norbert could not check it against the mail server.
- **5:** the address came from outside services, and its validity cannot be confirmed.

The help center describes the dots in the app. A green dot means the address passed Norbert's six-point checklist. A yellow dot means it passed some of the checks but was not fully confirmed. A red dot means Norbert found the address but could not verify it. It shows the address anyway in case you want to look into it.

The FAQ on the Verify page also mentions an orange dot. It says some mail servers block part of the checks. In that case Norbert marks the address with an orange dot and a certainty score. Voila Norbert says this does not mean the address is wrong.

## How Voila Norbert verifies email addresses

Verification means checking whether an email address can receive mail, without sending an email to it. Voila Norbert does this inside the finder for each address it returns. It also sells the same check as a separate tool called Verify, for lists you already have.

### The 8 checks on the Verify page

The [Verify page](https://www.voilanorbert.com/verify/) lists an 8-step process. Here is each step in plain terms:

| Step | What Voila Norbert says it does |
| --- | --- |
| Email deduplication | Removes repeated addresses so you do not email someone twice |
| Domain verification | Removes addresses on inactive, invalid or parked domains |
| Syntax validation | Removes addresses that are not written in a valid format |
| Catch-all email check | Checks the domain against known catch-all domain databases |
| Gibberish check | Filters most made-up addresses with random characters |
| MX record test | Confirms the domain is set up to accept email |
| Freemail check | Flags addresses on free providers such as Gmail, Yahoo and Hotmail |
| SMTP authentication test | Contacts the mail server to ask whether the address can receive email |

An MX record is a setting on a domain that names the mail server for that domain. SMTP is the protocol mail servers use to pass email to each other.

The help center gives a shorter summary of the same idea. Voila Norbert checks that it can connect to the mail server, that the address still exists, and that the domain does not appear to be a catch-all. It says it also runs other checks that it does not describe.

![Voila Norbert help center article "What do you check for when verifying emails?" saying it checks the mail server connection, whether the email still exists and whether it appears to be a catch-all](/blog/shots/voila-norbert-help-verify-checks.webp)
Screenshot of docs.voilanorbert.com, taken 1 December 2026.

### The three Verify results

The Verify tool sorts addresses into three groups. The API names them deliverables, risky and bounces. The help center explains "risky" this way: "we think it's deliverable, but there is a chance of bounce." It says this happens because some email providers limit verification on their servers.

### What Voila Norbert says about accuracy

Voila Norbert's pages give several accuracy figures. These are the vendor's own claims, not independent results:

- The homepage and API page say "up to 98%" success rate or deliverability.
- A help article says "We are 99% accurate" and also that its verification is not foolproof.
- Another help article says the address check "works 95% of the time". It says some mail servers return a false positive, which means they say an address exists when it does not.

That last article also explains what to do when found emails bounce. You can send Voila Norbert a list of the addresses that bounced, and it will re-credit your account.

### Using Verify without an account

The help center says you do not need an account or a contract to use Verify. You paste your addresses or upload a CSV file, and Norbert shows the price before you pay. Enrich works the same way.

## How Voila Norbert handles catch-all domains

A catch-all domain is a domain whose mail server accepts email for any address, even ones that do not exist. If you ask such a server about anyname@example.com, it says yes. This means a verifier cannot confirm a single mailbox on that domain by asking the server. Our [catch-all glossary entry](/glossary/catch-all-email) explains this in more detail.

Voila Norbert's pages say two things about catch-all domains:

- The Verify page says Norbert "checks if the email's domain is catch-all by running through known catch-all domain databases".
- The help center says Verify checks whether an address "doesn't appear to be a catch-all".

Voila Norbert's public pages do not say which of the three Verify groups a catch-all address goes into. The API documentation does not mention catch-all at all. Other tools usually label these addresses "risky" or "accept-all". If you need to know exactly how Voila Norbert labels them, ask its support team at me@voilanorbert.com before you rely on the result.

## Voila Norbert pricing as of 1 December 2026

All prices below come from the [Voila Norbert pricing page](https://www.voilanorbert.com/pricing/) on 1 December 2026. The page has a "Monthly" and a "Yearly with a discount" switch. The yearly prices are shown per month and billed for the full year.

![Voila Norbert email finder plans: Valet up to 1,000 leads for $49 a month monthly or $39 a month yearly, Butler up to 5,000 for $99 or $79, Advisor up to 15,000 for $249 or $199, Counselor up to 50,000 for $499 or $399](/blog/fig-voila-norbert-plans.webp)

### Email finder plans

| Plan | Leads per month | Monthly billing | Yearly billing | Yearly saving shown |
| --- | --- | --- | --- | --- |
| Valet | Up to 1,000 | $49 a month | $39 a month | $120 |
| Butler | Up to 5,000 | $99 a month | $79 a month | $240 |
| Advisor | Up to 15,000 | $249 a month | $199 a month | $600 |
| Counselor | Up to 50,000 | $499 a month | $399 a month | $1,200 |

Every finder plan lists unlimited team members, bulk and API usage, 50 bulk workers and credit rollover. A bulk worker is one of the processes that handles your uploaded files at the same time.

![Voila Norbert pricing page showing the Prospecting, Verify, Enrich and Sequences tabs and the Valet, Butler, Advisor and Counselor plans on monthly billing](/blog/shots/voila-norbert-pricing.webp)
Screenshot of voilanorbert.com/pricing, taken 1 December 2026.

### Verify and Enrich prices (pay as you go)

| Tool | Price per email | Minimum charge |
| --- | --- | --- |
| Verify | $0.003 up to 500,000 emails, $0.001 above that | $2 |
| Enrich | $0.04 up to 2,000, $0.02 up to 50,000, $0.015 above that | $4 |

Here is a worked example using the published Verify rate. Verifying 10,000 addresses at $0.003 each costs $30. Verifying 500 addresses works out to $1.50, so the $2 minimum applies. The pricing page asks you to get in touch if you have over a million emails to verify.

### Email Sequences plans

| Plan | Emails per month | Finder credits included | Monthly billing | Yearly billing |
| --- | --- | --- | --- | --- |
| Starter | Up to 500 | Not listed | $19 per user a month | $199 per user a year |
| Teams | Up to 5,000 | 1,000 | $59 per user a month | $599 per user a year |
| Scale | Up to 50,000 | 5,000 | $99 per user a month | $999 per user a year |

All three Sequences plans list unlimited warmup, automated sequences, A/B testing, AI copywriting, email verification, email rotation and CRM integrations. The CRMs named are Salesforce, HubSpot and Pipedrive, plus Zapier. Warmup means sending small amounts of email from a new account at first, so mail providers learn to trust it.

Voila Norbert's own pages give different prices for the Starter plan. The pricing page lists it at $19 per user a month. The Email Warmup page shows the same Starter plan as free. The homepage says Sequences is free for up to 2,500 monthly emails and 1,000 active leads. Check the price at checkout before you rely on any of these.

### Do Voila Norbert credits roll over?

Voila Norbert's own pages answer this in two different ways. The pricing page lists "credit rollover" on every finder plan, for both monthly and yearly billing. The help center article on unused credits gives stricter rules:

- **Yearly plans:** credits do not expire and roll over each month.
- **Monthly plans:** unused credits expire at the end of each month. The one exception is the Counselor monthly plan, whose credits roll over.
- **Pre-paid credits:** these never expire.

The FAQ on the Verify page agrees with the help center. It says yearly plans include credit rollover, so those credits never expire. If rollover matters to you on a monthly plan, confirm it with Voila Norbert before you buy.

### What you are charged for

Voila Norbert says you pay only when the finder returns an email. A search with no result costs nothing. The API documentation adds that one credit is used only when a search returns at least one email. Looking up the same contact again is not charged, unless you deleted that contact from your account.

### Cancelling a plan

The help center says you can cancel at any time. Your plan runs until the end of the month you paid for. To cancel a finder, Verify or Enrich plan, you email unsubscribe@voilanorbert.com and the team cancels it for you. To cancel Sequences, you go to Settings, then Billing, then Cancel, in the app. The help center also says no discounts are available. The only lower price on the pricing page is the yearly billing option.

## Is Voila Norbert free? The 50 free credits

Voila Norbert gives 50 free credits once you create an account. The homepage calls this "50 leads for free", and the email finder page calls it 50 free searches.

The help center adds one limit. The free credits are given once per user. If several accounts were created from the same IP address, the system will not add the credits automatically. An IP address is the number that identifies your internet connection. If this happens to you, Voila Norbert asks you to contact support.

There is no free monthly allowance listed on the pricing page. After the 50 credits, you need a plan or pay-as-you-go credits.

## Voila Norbert integrations

The [Integrations page](https://www.voilanorbert.com/integrations/) splits the integrations into two groups.

| Used with | Integrations listed |
| --- | --- |
| Email finder (Prospecting) | Chrome extension, Zapier, Salesforce, Pipedrive, Mailshake, Drip, ReplyApp.io, HubSpot, Close.com, ConstantContact, Lindy |
| Verify | Mailchimp, SendGrid, JotForm, Formstack |

The help center adds Campaign Monitor to the prospecting list. Zapier is a service that connects apps without code, and Voila Norbert says you can build custom connections through it. The help center notes that only the account Admin can set up an integration. You find them under the Integrations tab in the app.

## The Voila Norbert API

An API lets your own software send requests to Voila Norbert and get results back. The overview page at [voilanorbert.com/api](https://www.voilanorbert.com/api/) offers a free API key and says the API works with Node.js, PHP, Python and Ruby.

### How the API works

The details below come from the [API documentation](https://api.voilanorbert.com/2018-01-08/):

- **Base address:** `https://api.voilanorbert.com/2018-01-08/`. All requests must use HTTPS.
- **Sign-in:** HTTP Basic authentication. Your API key is the password. The username can be any text, because the API ignores it.
- **Finder endpoints:** `POST /search/name` finds one person. `POST /search/domain` lists contacts for a domain or company.
- **Verify endpoints:** `POST /verifier/upload` starts a job. You can then check, pause, resume and download it with the job's token.
- **Enrich endpoints:** the same pattern, under `/enrich/`. Note that the help center's API article says Enrich has no API yet, while the API documentation lists these endpoints.
- **Other endpoints:** contacts, lists, bulk jobs (called "massives"), account details and your credit balance.

### Rate limits and errors

| Endpoint | Limit |
| --- | --- |
| Default for all endpoints | 120 requests per minute |
| `POST /search/name` | 300 per minute, up to 100,000 per day |
| `POST /search/domain` | 60 per minute, up to 50,000 per day |
| `POST /massives/` | 5 per minute, up to 1,000 per day |

If you run out of credits, the API returns HTTP status 402. If you give a webhook address, Voila Norbert posts results to it. A webhook is a web address on your side that receives the results when they are ready. If your server does not answer with a success code, Voila Norbert tries 2 more times. The documentation says the wait between tries grows by 30 seconds each time.

### An example finder request

This example uses made-up values. The name, domain and key are placeholders.

```
curl https://api.voilanorbert.com/2018-01-08/search/name \
  --request POST \
  --user any_text:YOUR_API_KEY \
  --form 'name=Jane Doe' \
  --form 'domain=example.com'
```

The response contains an `email` object. Inside it are the address, a `score` of 100, 80 or 5, and `is_done`, which says whether the search has finished. For Verify jobs, each result has the fields `is_deliverable`, `is_risky` and `is_bounce`, and the job status shows counts of deliverables, risky and bounces.

## Why you should verify the emails you find before sending

An email finder gives you a likely address. Sending is a separate step, and it may happen days or weeks later. Several things can go wrong in that gap.

### What a bounce does to your sending

A bounce is an email that comes back undelivered. A hard bounce means the address does not exist or the server refused it for good. Mail providers such as Gmail and Outlook watch how often your mail bounces. A high bounce rate can push your future emails into spam folders. Voila Norbert's own Verify page makes the same point about sender reputation.

### Reasons a found address can still bounce

Voila Norbert's pages name some of these reasons themselves:

- **Scores below 100.** A score of 80 or 5 means the address was not confirmed with the mail server.
- **Risky results.** Voila Norbert defines risky as likely deliverable but with a chance of bounce.
- **False positives.** Its help center says some servers report that an address exists when it does not.
- **Catch-all domains.** The server accepts every address, so a single mailbox cannot be confirmed by asking it.
- **Time.** People change jobs and companies close mailboxes. An address that was valid when you found it may not be valid when you send.

Voila Norbert will re-credit you for found emails that bounce. A refund returns the credit, but the bounce has still been counted against your sending. Our guide on [why cold emails bounce](/blog/why-cold-emails-bounce) covers the other causes.

![From a name to a safe send with Voila Norbert: step 1 find with full name and domain, step 2 read the score, step 3 verify before sending, step 4 send to deliverable addresses and hold back the rest](/blog/fig-voila-norbert-workflow.webp)

### How to verify found emails, step by step

1. **Export your results.** Download your found contacts from Voila Norbert as a CSV file.
2. **Sort by score or dot.** Keep the score or dot color in the file, so you can see which addresses were not confirmed.
3. **Verify the list close to your send date.** Run the whole list through a verifier on the day you plan to send, or the day before. You can use Voila Norbert's own Verify tool, or any other email verifier.
4. **Keep only addresses marked deliverable or valid.** Remove addresses that the verifier says will bounce.
5. **Decide on risky and catch-all addresses.** Send to them in a small separate batch, or leave them out. Watch the bounce rate on that batch before you send more.
6. **Check your bounce rate after each send.** Remove any address that bounced, so you never mail it again.

### Voila Norbert and Giggal.ai

Giggal.ai is an email verification tool. It does not find email addresses. It checks addresses you already have, for example a list exported from Voila Norbert.

Giggal.ai checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. On catch-all addresses, it returns a deliverable or undeliverable result for 1 credit each. It also verifies addresses behind 15 secure email gateways, such as Proofpoint and Mimecast. A secure email gateway is a filter that sits in front of a company's mail server.

Pricing is $9.90 per 10,000 emails, pay as you go, and credits never expire. You get 1,000 free credits with no card when you sign up. You can upload a Voila Norbert export to the [bulk email verifier](/bulk-email-verifier). To test a single address first, use the free [email checker](/email-checker), which needs no sign-up.

## Questions people ask about Voila Norbert

### Is Voila Norbert free?

Partly. Voila Norbert gives 50 free credits once per user when you create an account. After that, the email finder needs a paid plan. Verify and Enrich are pay as you go and need no account, with minimum charges of $2 and $4.

### Is VoilaNorbert the same as Voila Norbert?

Yes. VoilaNorbert, LLC is the company name, and the product is shown as Voila Norbert on most pages. "Voilà Norbert" and "Norbert email finder" refer to the same tool.

### Can Voila Norbert find an email from LinkedIn?

Voila Norbert says its Chrome extension finds contact details while you browse, including on LinkedIn. The finder itself needs a full name and a company domain or company name. The help center says it cannot find an email from a Facebook account.

### Does Voila Norbert find phone numbers?

No. The help center says phone number search is not a current feature.
