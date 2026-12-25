---
title: "MailerLite Integrations 2027: Zapier, WooCommerce, Sheets, API & MCP"
seoTitle: "MailerLite Integrations: Zapier, WooCommerce, API & MCP"
description: "Connect MailerLite integrations including Zapier, WooCommerce, Shopify, Google Sheets, HubSpot, Slack, webhooks, REST API (120 req/min), and MCP."
slug: mailerlite-integrations
date: 2026-12-25
updated: 2026-12-25
author: Giggal.ai Team
keyword: mailerlite integrations
image: /blog/covers/mailerlite-integrations.webp
imageAlt: "MailerLite integrations directory covering Zapier, WooCommerce, Google Sheets, API, and MCP"
---

**MailerLite integrations connect your subscriber lists to e-commerce stores, forms, CRMs, spreadsheets, AI agents, and custom code.** On 25 December 2026, MailerLite's pricing page listed **100+ integrations on Free** and **130+ on Comfort and Power**, while the live directory at [mailerlite.com/integrations](https://www.mailerlite.com/integrations) held **198 integration pages** (including third-party connectors, Zapier links, and Legacy Classic versions).

This guide owns **every integration method, webhook, REST API limit, CLI, and MCP Server connection** for MailerLite. For plan prices and billing caps, see our [MailerLite 2027 directory page](/directory/mailerlite).

![MailerLite integrations directory captured on 25 December 2026](/images/mailerlite/mailerlite-integrations-2026-12-25.jpg)
MailerLite integrations directory (mailerlite.com/integrations) captured on 25 December 2026 showing featured AI and web app connectors.

## MailerLite Zapier integration (New vs Classic warning)

The **MailerLite Zapier integration** connects MailerLite to thousands of apps without writing code, including lead ads, webinar tools, form builders, and CRMs.

Watch one major trap highlighted directly on [MailerLite's Zapier page](https://www.mailerlite.com/integrations/zapier): **there are two separate Zapier apps.** Accounts created on the new MailerLite (from 2022 onward) must choose the new MailerLite app inside Zapier. Pre-2022 Legacy Classic accounts must select the separate Classic integration instead, or authentication fails silently.

Basic setup steps:
1. Log in to Zapier and choose the trigger app (for example, Typeform, Calendly, or Facebook Lead Ads).
2. Select **MailerLite** (new or Classic matching your workspace) as the action app.
3. Authorize your MailerLite account when prompted and map email, name, and target subscriber group fields.
4. Send one test record and confirm the subscriber appears inside MailerLite.

## MailerLite WooCommerce, Shopify, WordPress, and Squarespace

### WooCommerce MailerLite integration
Using the official [MailerLite WooCommerce plugin](https://www.mailerlite.com/integrations/woocommerce), store owners sync checkout customers automatically into selected MailerLite groups, pull product cards straight into newsletters, run abandoned cart emails, and track campaign sales.

To install it, open WordPress admin, click **Plugins** then **Add new**, search for **MailerLite WooCommerce Plugin**, install and activate it, and paste your MailerLite API key alongside your WooCommerce Consumer Key and Secret.

### MailerLite for Shopify
Shopify merchants connect stores through the official [MailerLite Shopify integration](https://www.mailerlite.com/integrations/shopify) to sync orders, customer segments, abandoned checkouts, and purchase history (plus pay for MailerLite directly through Shopify billing under Clause 3.1).

```youtube
rFKC7BvftSg
Official MailerLite tutorial showing how to connect Shopify to MailerLite (uploaded 21 November 2026).
```

### WordPress, Squarespace, and Stripe
- **WordPress:** Embed MailerLite signup forms inside posts, pages, or widgets via the [official WordPress integration](https://www.mailerlite.com/integrations/wordpress).
- **Squarespace:** Sync form submissions or store buyers using [Squarespace Commerce and Forms connectors](https://www.mailerlite.com/integrations/squarespace-ecommerce).
- **Stripe:** Connect [Stripe](https://www.mailerlite.com/integrations/stripe) to sell digital downloads, paid newsletter subscriptions, and paid appointment bookings inside MailerLite.

## Google Sheets, Gmail, HubSpot, Slack, and Airtable

Many high-intent searches ask for connectors beyond storefronts. Because MailerLite keeps its core platform lean, several SaaS integrations run through **Zapier**, **Make**, **n8n**, or official directory connectors listed on `mailerlite.com/integrations`:

| App | Official MailerLite Page | Typical Workflow |
|---|---|---|
| **Google Sheets** | [integrations/google-sheets](https://www.mailerlite.com/integrations/google-sheets) | Log new subscribers into spreadsheet rows, or push vetted sheet rows into a group |
| **Gmail** | Via Zapier / directory | Add tagged incoming inquiries or form replies into an opted-in newsletter group |
| **HubSpot** | [integrations/hubspot](https://www.mailerlite.com/integrations/hubspot) | Sync opted-in marketing contacts between HubSpot lists and MailerLite groups |
| **Slack** | [integrations/slack](https://www.mailerlite.com/integrations/slack) | Post channel alerts when new subscribers join, unsubscribe, or buy products |
| **Airtable** | [integrations/airtable](https://www.mailerlite.com/integrations/airtable) | Mirror Airtable editorial calendars or launch waitlists with MailerLite subscribers |
| **n8n / Make** | [integrations/n8n](https://www.mailerlite.com/integrations/n8n) | Build self-hosted or low-cost multi-step automations including verification gates |
| **Forms & Courses** | Gravity Forms, Typeform, Teachable, WebinarJam, Calendly, Gumroad | Route registrants and buyers into segmented onboarding drips |

*(Check your exact MailerLite account tier first: Free provides 100+ integrations, while Comfort and Power list 130+ and full API/MCP access.)*

## MailerLite webhooks (instant HTTP POST events)

When an event happens inside MailerLite (new subscriber, bounce notification, campaign sent, unsubscribe), **MailerLite webhooks** fire an immediate **HTTP POST** JSON payload to any URL you supply, removing constant polling.

To set up webhooks per [MailerLite's webhook documentation](https://www.mailerlite.com/help/webhooks):
1. Open **Integrations** inside your dashboard.
2. Under **MailerLite API**, locate **Webhooks** and click **Use**.
3. Create a webhook pointing to your endpoint URL and select which events should trigger delivery.
4. Test with a staging endpoint first and verify duplicate-event handling before pointing at production databases.

## MailerLite REST API & CLI (rate limits and authentication)

Developers searching **mailerlite api** or **mailerlite api documentation** should use the new API documented at [developers.mailerlite.com/docs/](https://developers.mailerlite.com/docs/) (not the legacy Classic API).

Verified technical specifications checked on **25 December 2026**:
- **Base URL:** `https://connect.mailerlite.com/api`
- **Authentication header:** `Authorization: Bearer XXX` (JSON requests with `Content-Type: application/json` and `Accept: application/json`). Missing or invalid tokens return `401 Unauthorized`.
- **Global rate limit:** **`120 requests per minute`**. Exceeding it returns HTTP `429 Too Many Attempts` with a `Retry-After` header.
- **Import creation rate limit:** Separate cap of **`5 requests per minute`** on `POST /api/subscribers/import` and `POST /api/groups/{group_id}/import-...` endpoints.
- **Resources exposed:** Subscribers, Groups, Segments, Fields, Automations (triggers, steps, emails, templates, reports), Campaigns, Emails, Brand styles, Files, Forms, Batching, Webhooks, Timezones, Campaign languages, and E-commerce API.
- **MailerLite CLI:** Official command-line tool documented alongside REST endpoints for scripting and AI workflows.

## MailerLite MCP Server (Claude, ChatGPT, Cursor & VS Code)

In 2026, MailerLite shipped an official **MailerLite MCP Server** (`features/mcp`) letting AI clients manage subscribers, campaigns, and reports through natural language once authorized. Supported directory listings include:

- **Claude** ([integrations/claude](https://www.mailerlite.com/integrations/claude))
- **ChatGPT** ([integrations/chatgpt](https://www.mailerlite.com/integrations/chatgpt))
- **Cursor** and **VS Code** (developer MCP clients)

Free plans list **limited** API and MCP access; **Comfort**, **Power**, and **Enterprise** include **full** API and MCP access.

```youtube
SAnp7YDDxME
Official MailerLite video covering Claude email marketing jobs using MailerLite MCP (uploaded 22 December 2026).
```

## Does MailerLite provide an email verifier tool? (MailerCheck vs Giggal.ai)

Yes, partially. MailerLite's **email verifier** menu links to its sister product **MailerCheck** ([features/email-verifier](https://www.mailerlite.com/features/email-verifier)), which runs separately to screen syntax and invalid addresses.

For **MailerLite email verification** on B2B lists, corporate catch-all domains, and mailboxes sitting behind Secure Email Gateways (Proofpoint, Mimecast, Barracuda), **Giggal.ai plugs directly into MailerLite** (see our [integrations directory](/integrations)).

Verify contacts before syncing through Zapier, WooCommerce, Google Sheets, or the REST API:
- Upload CSVs up to 50,000 rows in [Giggal.ai Bulk Email Verifier](/bulk-email-verifier) (`98.5%` accuracy on catch-all and gateway domains, 1,000 free credits, automatic refunds on Unknown).
- Screen real-time form signups before calling `POST /api/subscribers` using our [email validation API](/email-validation-api).

## MailerLite integrations: questions, answered

### How many integrations does MailerLite support?
On 25 December 2026, the pricing matrix listed **100+ integrations on Free** and **130+ on paid tiers**. The searchable directory at `mailerlite.com/integrations` contains **198 live pages** covering native apps, third-party middleware, AI MCP connectors, and Classic versions.

### Why is my MailerLite Zapier connection not finding my groups?
Check whether you connected the **new MailerLite** app or **MailerLite Classic** in Zapier. Post-2022 accounts must use the new connector; pre-2022 Classic workspaces must use the legacy one.

### What is the MailerLite API rate limit?
The global limit is **120 requests per minute**. Bulk import creation endpoints carry a stricter limit of **5 requests per minute**, returning HTTP `429` with a `Retry-After` header if exceeded.

### Can I connect Claude or ChatGPT to MailerLite?
Yes. MailerLite provides an official **MCP Server** with dedicated guides for Claude, ChatGPT, Cursor, and VS Code. Full API and MCP access is included on Comfort, Power, and Enterprise.

### Should I connect Giggal.ai before sending synced Google Sheets or store leads?
Yes. Cleaning leads before they hit automated welcome flows keeps bounce rates under 2% and avoids Anti-Spam suspensions under MailerLite Clause 18.

## Sources

- [MailerLite Integrations Directory](https://www.mailerlite.com/integrations) (checked 25 December 2026)
- [MailerLite Developer API Docs](https://developers.mailerlite.com/docs/) (checked 25 December 2026)
- [MailerLite MCP Server Page](https://www.mailerlite.com/features/mcp) (checked 25 December 2026)
- [MailerLite Webhooks Help Guide](https://www.mailerlite.com/help/webhooks) (checked 25 December 2026)
- [MailerLite Email Verifier (MailerCheck)](https://www.mailerlite.com/features/email-verifier) (checked 25 December 2026)
- [MailerLite Zapier Integration](https://www.mailerlite.com/integrations/zapier) (checked 25 December 2026)
- [MailerLite WooCommerce Integration](https://www.mailerlite.com/integrations/woocommerce) (checked 25 December 2026)
- [MailerLite Shopify Integration](https://www.mailerlite.com/integrations/shopify) (checked 25 December 2026)
