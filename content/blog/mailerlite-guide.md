---
title: "MailerLite Guide 2027: Complete Setup From Signup to First Campaign"
seoTitle: "MailerLite Guide 2027: Set Up & Launch Your First Send"
description: "Step-by-step MailerLite tutorial covering the 14-day trial, account approval, SPF/DKIM/DMARC setup, Classic migration, landing pages, and list hygiene."
slug: mailerlite-guide
date: 2026-12-25
updated: 2026-12-25
author: Giggal.ai Team
keyword: how to use mailerlite
image: /blog/covers/mailerlite-guide.webp
imageAlt: "MailerLite setup guide 2027 covering signup, domain auth, templates, and first campaign"
---

This **MailerLite guide** walks you from a brand-new signup to sending your first authenticated email campaign, building a landing page, and keeping subscriber bounce rates low. Expect initial setup (account approval plus DNS updates) to take **1 to 2 hours of work**, plus DNS propagation time.

If you want exact prices and user scores first, check our [MailerLite 2027 pricing directory](/directory/mailerlite). For billing rules and refund terms, read our [MailerLite review](/blog/mailerlite-review).

## Before you start: what you need

Prepare four things before opening the signup page so approval finishes smoothly:

- A **real business domain email** (for example, `hello@yourbrand.com`) instead of a free `@gmail.com` or `@yahoo.com` sender address.
- A live **public website or social profile** matching the business you plan to mail from. MailerLite checks this during account review.
- **DNS access** (Cloudflare, Namecheap, GoDaddy, or similar) to publish SPF, DKIM, and DMARC records.
- **Opted-in contacts only**, ideally already cleaned so your very first send doesn't trigger hard bounces.

## Step 1: Sign up and start the 14-day trial

Open [mailerlite.com](https://www.mailerlite.com/) and click **Sign up free** (or open [accounts.mailerlite.com](https://accounts.mailerlite.com/) and click **Sign up**).

Every new workspace starts on a **14-day free trial of paid features** with no credit card required. Once 14 days pass, you move to the **Free plan** automatically (250 subscribers, 2,500 monthly emails, 2 seats, 3 automations) with zero charge. Items built above Free caps pause rather than vanish.

Nonprofit? Pick **Nonprofit** as your industry during signup so you can submit documentation later for the **lifetime 30% discount** on any paid plan.

## Step 2: Pass MailerLite's 2-step account approval

Unlike apps that let you mail seconds after registration, MailerLite requires approval under Terms of Service Clauses 5.1 to 5.3:

1. **Complete your profile:** Add your real company name, physical address, website URL, industry, and honest description of how subscribers opted in.
2. **Request approval:** Submit the form inside your dashboard. Approval arrives by email; vague websites, scraped-list answers, or prohibited niches can be disapproved.

Bookmark our [MailerLite login guide](/blog/mailerlite-login) in case you later need 2FA setup, Classic login links, or help with Cloudflare login checks.

## Step 3: Authenticate your domain (SPF, DKIM, and DMARC)

Sending without domain authentication pushes emails straight into spam folders at Gmail and Yahoo. Follow [MailerLite's domain authentication guide](https://www.mailerlite.com/help/authenticating-with-various-domain-hosts) inside **Account settings** and **Domains**:

1. Add your sending domain and copy the DKIM and SPF TXT records MailerLite generates.
2. Paste those records into your DNS host (turn off Cloudflare proxy orange-cloud if asked for CNAME/TXT validation).
3. Publish a DMARC record (`_dmarc.yourdomain.com`, starting with `v=DMARC1; p=none;`) if you don't have one yet.
4. Click **Verify** inside MailerLite, then confirm everything passes publicly using our free [SPF checker](/spf-checker), [DKIM checker](/dkim-checker), and [DMARC checker](/dmarc-checker).

*(Note: MailerLite handles newsletter sending authentication. For transactional app receipts, MailerLite points users to sister tool MailerSend.)*

## Step 4: Migrating from MailerLite Classic (if applicable)

If you ran a pre-2022 **MailerLite Classic** workspace, MailerLite offers built-in migration guides to move your subscribers, groups, templates, file manager assets, landing pages, websites, forms, and active automations to the new platform. Because Classic no longer receives new features or new free plans, move over before building new landing pages or AI workflows.

## Step 5: Import clean subscribers and set up groups

Before pressing import, clean any old spreadsheet exported from another tool, webinar, or store. Importing stale addresses triggers immediate hard bounces and risks account review.

1. Run your CSV through [Giggal.ai Bulk Email Verifier](/bulk-email-verifier) (`98.5%` accuracy on catch-all and gateway domains, 1,000 free credits, automatic refunds on Unknown).
2. Remove invalid, disposable, and risky addresses you don't recognize.
3. Inside MailerLite, create clear **Groups** (for example, `Newsletter Subscribers` or `Lead Magnet - Guide`) and upload only verified contacts.
4. Turn on **double opt-in** for public signup forms so bots can't inject fake addresses later.

## Step 6: Build a MailerLite landing page, website, or contact form

The **MailerLite landing page** builder lets you publish standalone opt-in pages even if you don't own WordPress yet. Free allows 1 landing page, 1 website, and 3 signup forms; Comfort allows 10 of each; Power gives unlimited.

1. Open **Sites** in the sidebar and click **Create** under Landing pages (or **Forms** for embedded contact forms and pop-ups).
2. Pick one of MailerLite's starter **templates** and replace headlines, images, and form fields with clear copy.
3. Add a thank-you page confirming what the subscriber will receive next.
4. Publish on MailerLite's default URL (or attach a custom domain on Comfort, Power, or Enterprise).

## Step 7: Create and send your first MailerLite newsletter

Once your domain reads authenticated and your group holds clean contacts:

1. Open **Campaigns** and click **Create campaign**.
2. Choose **Regular campaign** (or **A/B split campaign** on paid plans to test subject lines).
3. Enter your subject line, preheader text, and authenticated **From** address.
4. Choose a starter **MailerLite template** inside the drag-and-drop editor, rich-text editor, or custom HTML editor.
5. Send a test email to yourself on both desktop and phone, click every link, and confirm the unsubscribe footer works.
6. Send immediately or schedule delivery by each subscriber's time zone (available on Comfort and Power).

```youtube
6kON0wAHJyk
Official MailerLite walkthrough of the drag-and-drop email editor (uploaded 10 August 2023).
```

## Step 8: Add automation and connect your tools

After your first campaign lands cleanly in the inbox, add two next layers without bloating one guide:

- **Welcome & drip flows:** Build a welcome sequence, delay steps, or multi-trigger e-commerce follow-ups using our dedicated [MailerLite automation guide](/blog/mailerlite-automation).
- **Integrations, REST API & MCP:** Connect Zapier, WooCommerce, Shopify, Google Sheets, webhooks, the REST API (`connect.mailerlite.com/api`, `120 requests/min`), or the official MCP Server for Claude, ChatGPT, Cursor, and VS Code using our [MailerLite integrations guide](/blog/mailerlite-integrations).

## 6 common MailerLite mistakes to avoid

1. **Uploading unverified old lists:** One stale CSV can trip bounce warnings right after approval.
2. **Sending from `@gmail.com`:** Free consumer domains fail DMARC alignment and trigger spam filters.
3. **Ignoring the 250-subscriber Free ceiling:** Going over 250 active contacts pauses sending until you upgrade or trim inactive readers.
4. **Skipping double opt-in on pop-ups:** Bots fill open forms quickly and quietly drain paid subscriber tiers.
5. **Forgetting custom domains before canceling:** Remove custom domains from pages first if you later cancel a paid plan.
6. **Mixing Classic and New Zapier apps:** Post-2022 accounts must authorize the new MailerLite connector, not Classic.

## Get your lists ready for MailerLite with Giggal.ai

MailerLite handles campaign design, landing pages, and automations smoothly once your subscriber data stays clean. Giggal.ai connects directly to MailerLite ([view integrations](/integrations)) to resolve catch-all and gateway-protected corporate emails at **98.5% accuracy** before campaigns send. New accounts get **1,000 free credits**, credits never expire, and Unknown checks refund automatically.

## MailerLite guide: questions, answered

### Where can I find official MailerLite YouTube tutorials?
Search `@MailerLiteOfficial` on YouTube for official setup, editor, automation, Shopify, and MCP videos, plus MailerLite's Knowledge Base video tutorials library inside the dashboard.

### How long does MailerLite account approval take?
Approval varies based on profile completeness and website review. Submit complete business details and an active website URL right after signup to avoid delays.

### Do I need coding skills to use MailerLite?
No. The drag-and-drop email, form, and landing page editors require zero code. Custom HTML, REST API documentation (`developers.mailerlite.com/docs/`), CLI, and MCP tools are optional extras for developers.

### Are MailerLite templates free?
Free accounts include limited templates, while Comfort, Power, and Enterprise include unlimited newsletter, landing page, and website templates.

### What should I do if my MailerLite open rate drops suddenly?
Check SPF, DKIM, and DMARC alignment first using our free [DMARC checker](/dmarc-checker), review unengaged contacts, and clean your list with [Giggal.ai](/bulk-email-verifier) so dead mailboxes stop dragging down inbox placement.

## Sources

- [MailerLite Pricing Page](https://www.mailerlite.com/pricing) (checked 25 December 2026)
- [Authenticating With Various Domain Hosts](https://www.mailerlite.com/help/authenticating-with-various-domain-hosts) (checked 25 December 2026)
- [MailerLite Developer API Docs](https://developers.mailerlite.com/docs/) (checked 25 December 2026)
- [Drag & Drop Email Editor Walkthrough (Official YouTube)](https://www.youtube.com/watch?v=6kON0wAHJyk) (uploaded 10 August 2023)
- [MailerLite Terms of Service](https://www.mailerlite.com/legal/terms-of-service) (checked 25 December 2026)
