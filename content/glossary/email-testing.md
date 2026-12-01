---
title: Email testing
seoTitle: "Email Testing: How to Test an Email Before Sending"
description: What email testing means, how to send a test email, and how to run rendering, spam, authentication, inbox placement and A/B tests, with a pre-send checklist.
slug: email-testing
date: 2026-12-01
updated: 2026-12-01
keyword: email testing
short: Email testing is checking an email before you send it to your list. It covers how the email looks, whether its links work, whether it passes spam and authentication checks, where it lands, and whether the addresses on your list can receive it.
related: email-rendering, html-email, spam-score, spf, deliverability, hard-bounce
cta: Test your list as well as your email before you send
---

## What is email testing?

Email testing is the work of checking an email before it goes to real readers. The goal is to find mistakes while you can still fix them. Once a campaign is sent, you cannot take it back.

People use the term for several different checks:

- **A test email.** You send the email to yourself or your team first, and read it as a reader would.
- **A rendering test.** You check how the email looks in different email apps, such as Gmail, Outlook and Apple Mail.
- **A spam test.** You check whether spam filters are likely to block the email.
- **An authentication test.** You check that the email passes SPF, DKIM and DMARC, the checks that prove it really comes from your domain.
- **An inbox placement test.** You send the email to a set of test accounts and see whether it lands in the inbox or the spam folder.
- **An A/B test.** You send two versions to small groups of real readers and see which one works better.
- **An address test.** You check that the addresses on your list exist, so the email does not bounce.

This page covers each one, then puts them together in a checklist. French speakers often call a spam testing tool a "mail testeur" or "testeur mail". The checks are the same.

## A simple example

Sam runs a small online tea shop. He has a sale email ready for 4,000 subscribers. Before he sends it, he tests it.

1. **Test email.** Sam sends the email to his own Gmail and Outlook accounts. In Outlook, the two product columns sit on top of each other in the wrong order. He fixes the layout.
2. **Links.** He clicks every link. The "Shop green tea" button goes to the black tea page. He fixes the link.
3. **Spam test.** He sends the email to a spam testing tool. The report shows that his DKIM signature is missing. He turns on DKIM in his email platform.
4. **Address check.** He runs his list through an email verifier. 180 addresses do not exist. He removes them.
5. **Send.** Only then does he schedule the campaign.

Sam, his shop and the numbers are examples. Each test found a problem that the others would have missed.

## Types of email testing

| Test | What it checks | When to run it | How to do it |
|---|---|---|---|
| Test email to yourself | Text, layout, personal fields, links | Every email | Your email platform's test-send button |
| Rendering preview | How the email looks in many email apps | New templates and big changes | A preview tool, or test accounts in each app |
| Spam test | Content and setup problems that spam filters score | New templates, new domains, after setup changes | A spam testing tool that gives a score |
| Authentication test | SPF, DKIM and DMARC results | After any DNS or sending platform change | Read the headers of a test email |
| Inbox placement test | Inbox, spam or missing, per email provider | Before big campaigns, or when opens drop | A seed list test |
| Link and image check | Broken links, wrong pages, missing images | Every email | Click everything, or use a link checker |
| A/B test | Which version gets more opens or clicks | When you want to improve results | Your email platform's A/B feature |
| Address verification | Whether each address can receive email | Before sending to a new or old list | An email verifier |

## How to send a test email

Every email platform has a way to send a test. In Mailchimp, the [help page on testing](https://mailchimp.com/help/preview-and-test-your-email-campaign/) gives these steps for the new builder:

1. In the email designer, click **Send a Test Email**.
2. Enter the addresses that should get the test. Separate them with commas.
3. Click **Send Test**.

Mailchimp also limits how many tests you can send. Its page on [test email sending limits](https://mailchimp.com/help/about-test-email-sending-limits/) says free plan users can send up to 12 tests per email and 24 tests in 24 hours. Paid users can send up to 70 tests per email and 200 in 24 hours. The same page says each recipient counts as one test. One test can go to up to 6 addresses on the free plan, or 20 on a paid plan.

Things to know about test emails:

- **Personal fields may not fill in.** Mailchimp says "Contact-specific merge tags and dynamic content won't work in test emails." Use its preview with live merge tag info to see each person's version.
- **Send to a different domain.** Customer.io's [testing guide](https://docs.customer.io/messaging/channels/email/testing-emails.md) warns about tests sent from your domain to your own domain. It says your company's mail server "might flag or block the message", because it comes from your domain but from outside servers.
- **Use real mailboxes at the big providers.** Keep a free test account at Gmail, Outlook.com and Yahoo Mail. Open each test on a computer and on a phone.
- **Test emails can carry a label.** Some platforms let you add "[TEST]" to the subject line. Remember that the real email will not have it.
- **Gmail may group your tests.** Twilio SendGrid's [article on clipping](https://support.sendgrid.com/hc/en-us/articles/9298249378075--Message-clipped-Emails-Sent-to-Gmail-Inboxes) says Gmail puts tests with the same subject line into one thread, and can clip them. Your readers get the email once, so this happens only in testing. Change the subject for each round of tests.

## Rendering previews

Each email app shows HTML in its own way. So an email that looks right in Apple Mail can break in classic Outlook for Windows. A rendering test shows you each version before readers see it.

You can test rendering in two ways. You can send real test emails to accounts in each app. Or you can use a preview tool that builds screenshots of your email in many apps at once. Litmus, for example, says on its [email testing page](https://www.litmus.com/email-testing) that you can "preview and test on 100+ popular email clients". Our page on [email rendering](/glossary/email-rendering) covers what breaks in each app and how to fix it.

## Spam tests

A spam test checks your email against the rules that spam filters use. Most tools send back a score and a list of problems.

The usual way to run one is:

1. Open the tool. It gives you a one-time email address.
2. Send your email to that address from your normal sending platform.
3. Open the report.

![mail-tester.com homepage with the heading Test the Spammyness of your Emails, a generated test address and a button to check the score](/blog/shots/email-testing-mail-tester-home.webp)
Screenshot of mail-tester.com, taken 1 December 2026.

mail-tester.com works this way. Its [FAQ](https://www.mail-tester.com/faq) says it generates a random address each time you visit, and gives a score out of 10. It says the content check uses a default installation of SpamAssassin, an open-source spam filter, with the score reversed so a higher score is better. It allows 3 free tests in 24 hours. Free results are kept for 7 days.

A spam score is a guide, not a promise. Each email provider runs its own filters, and none of them publishes its full rules. A perfect score does not mean the email will reach the inbox. A low score does tell you something to fix.

Common problems a spam test finds:

- Missing SPF, DKIM or DMARC records
- A sending IP address or domain on a blocklist
- An email that is mostly one large image
- Broken HTML or hidden text
- Words and phrases that spam filters score

To check your wording before you send, paste your text into our [spam word checker](/spam-word-checker).

## Authentication tests

Authentication proves that an email really comes from the domain in the From address. There are three standard checks:

- **SPF** lists the servers allowed to send email for your domain.
- **DKIM** adds a digital signature to each email, which the receiving server checks.
- **DMARC** tells receiving servers what to do when SPF and DKIM do not match your domain.

You can test all three with one test email. When an email arrives, the receiving server writes its results into a header called `Authentication-Results`. A header is a line of technical information at the top of the email, hidden from normal view.

In Gmail on a computer, Google's [help page on headers](https://support.google.com/mail/answer/29436?hl=en) says to open the email, select **More** next to **Reply**, then **Show original**. Look for a line like this example:

```
Authentication-Results: mx.google.com;
       dkim=pass header.i=@shop.example header.s=s1;
       spf=pass smtp.mailfrom=bounces@mail.shop.example;
       dmarc=pass (p=QUARANTINE) header.from=shop.example
```

Each check should say `pass`. If one says `fail`, `softfail` or `none`, fix that record before you send the campaign. You can paste the full header into our [email header analyzer](/email-header-analyzer) to read it line by line. To check the DNS records themselves, use our [SPF checker](/spf-checker).

The domain shop.example in the header above is an example.

## Inbox placement tests with seed lists

A spam score guesses what filters might do. An inbox placement test shows what they did.

The test uses a seed list. A seed list is a set of test mailboxes at different email providers, such as Gmail, Outlook and Yahoo. You send your email to every address on the seed list. The testing tool then logs in to each mailbox and records where the email landed.

GlockApps describes this kind of test on its [inbox tester page](https://glockapps.com/inbox-email-tester/). It says the report shows whether the email landed in the Inbox, Spam or a Tab, or went Missing. The page also lists a SpamAssassin score, blocklist status and SPF, DKIM and DMARC checks. It says your first 2 tests of its full Inbox Insight test are free.

Seed tests have limits:

- **Seed mailboxes are not real readers.** They do not open, click or reply as your subscribers do. So your real results can differ.
- **One test is one moment.** Placement can change from day to day as your sender reputation changes.
- **Do not leave seed addresses on your live list.** They are for tests only.

## Link and image checks

Broken links are a common mistake, and one of the easiest to find. Before you send:

- Click every link in the test email, including the logo, the footer links and the unsubscribe link.
- Check that each link goes to the right page, not only to a working page.
- Check that tracking codes are added to your links if you use them for analytics.
- Turn images off in your email app, and check that the email still makes sense. Each image that carries meaning needs alt text.
- Check that images load fast and are not too large. Very large images take longer to load on a slow phone connection.

Google's [sender guidelines](https://support.google.com/a/answer/81126?hl=en) say links in the body "should be visible and easy to understand". They also say readers "should know what to expect when they click a link." A link check is the time to confirm this.

## Content and personal field checks

Read the test email the way a subscriber will read it.

- **Subject line and preview text.** Check spelling, length and that the preview text is not left as a default such as "View this email in your browser".
- **Personal fields.** Check what a contact with no first name sees. "Hi ," is a common mistake. Set a default such as "Hi there".
- **Dates, prices and codes.** Check that a discount code works and that dates match the time zone of your readers.
- **Sender name and reply address.** Check that the From name is right and that replies go to a mailbox someone reads.
- **Unsubscribe link.** Check that it works. Google's sender guidelines say marketing and subscribed messages must support one-click unsubscribe.
- **Plain-text version.** If your email is an [HTML email](/glossary/html-email), read its plain-text part too.

## A/B testing

An A/B test sends two or more versions of an email to small groups of real readers. The version that performs better is then sent to the rest of the list.

Mailchimp's [page on A/B tests](https://mailchimp.com/help/about-ab-testing-campaigns/) says you can test one variable at a time: "subject line, From name, content, or send time". You can create up to 3 versions. The winner can be picked automatically by the highest open or click rate, or by total revenue. You can also pick it yourself.

Tips for a fair A/B test:

- Change one thing at a time. If you change the subject and the button, you cannot tell which change made the difference.
- Use groups large enough to show a real difference. Very small groups give results that may be chance.
- Be careful with open rates. Mailchimp's [open tracking page](https://mailchimp.com/help/about-open-tracking/) says Apple's Mail Privacy Protection "can falsely inflate open and click metrics". Clicks are often a better measure.

## Testing emails during development

Developers who build apps that send email, such as password resets, need to test without reaching real people. Two habits help:

- **Use a sandbox.** A sandbox is a test mail server that catches every email your app sends. Mailtrap, for example, says its [email sandbox](https://mailtrap.io/email-sandbox/) can "capture SMTP traffic from staging and dev environments". Its FAQ says the sandbox "is not designed to deliver emails to real email addresses".
- **Use reserved test domains.** [RFC 2606](https://www.rfc-editor.org/rfc/rfc2606.html) reserves example.com, example.net and example.org for examples, and the .test domain for testing. These domains are not given to anyone, so test addresses there do not reach a real person.

## Address verification before sending

All the tests above check the email. None of them checks the list. If an address on your list does not exist, the email bounces. A bounce is a message from the receiving server saying it could not deliver the email.

A high bounce rate can hurt your sender reputation and push future emails to spam.

An email verifier checks each address without sending an email. It checks that the address is written correctly, that the domain can receive email, and that the mailbox exists. To find the addresses that would bounce, use our [bounce email checker](/bounce-email-checker).

## Pre-send email testing checklist

Run these steps in order before every campaign. Steps 2 to 4 matter most for new templates and after changes to your sending setup.

![Timeline of the pre-send email testing checklist: verify the list, check authentication, run a spam test, preview in email apps, send test emails, check links, final read](/blog/fig-email-testing-checklist.webp)

1. **Verify the list.** Remove addresses that do not exist and fix typos.
2. **Check authentication.** Send one test email and confirm SPF, DKIM and DMARC say `pass` in the headers.
3. **Run a spam test.** Fix any setup or content problem the report lists.
4. **Preview the design.** Check the email in Gmail, Outlook, Apple Mail and Yahoo, on a computer and a phone. Check it with images off.
5. **Send test emails to your team.** Ask one other person to read it. Another reader can spot mistakes you missed.
6. **Check every link and the unsubscribe link.** Click each one in the test email, not in the editor.
7. **Check personal fields and fallbacks.** Preview the email as a contact with missing data.
8. **Read the subject line, preview text and sender name one last time.**
9. **For a big list, run a seed test.** Check that the email reaches the inbox at the main providers.
10. **Send, or start an A/B test** with a small part of the list first.

## Questions people ask

### What is a test email?

A test email is a copy of your email sent to yourself or your team before the real send. It shows how the email looks in a real inbox, and lets you click the links. It does not go to your subscribers.

### How do I send a test email?

Open the email in your sending platform and look for a button such as **Send a Test Email** or **Send test**. Enter your own address and send. In Gmail or Outlook, you can simply send the email to yourself.

### What is a mail tester?

A mail tester is a tool that checks one email for spam problems. You send your email to an address the tool gives you, and it returns a score and a list of issues. mail-tester.com is one example.

### Why did my test email go to spam?

Common reasons are missing SPF, DKIM or DMARC, a new domain with no sending history, or content that filters score as spam. Test emails sent to your own domain can also be flagged by your company's mail server. Check the authentication results in the headers first.

### Can I test whether an email address works without sending an email?

Yes. An email verifier connects to the receiving mail server and asks whether the mailbox exists, then stops before any email is sent.

### Is email testing free?

Many tests are free. You can send test emails to your own free accounts, read headers in Gmail, and use free tiers of spam testing tools. Some tools charge after a free allowance. GlockApps, for example, says your first 2 Inbox Insight tests are free.

## Email testing and email verification

Email testing makes sure the email is right. Verification makes sure the list is right. You need both, because a well-tested email sent to dead addresses still bounces.

Giggal.ai checks the syntax, the domain's DNS and MX records, catch-all status, and whether each mailbox exists. It does this without sending an email. New accounts get 1,000 free credits with no card needed.
