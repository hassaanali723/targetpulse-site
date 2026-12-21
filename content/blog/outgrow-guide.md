---
title: "Outgrow Guide 2026: Complete Setup from Signup to WordPress Embed"
seoTitle: "Outgrow Guide 2026: Calculators, Formulas, WordPress Embeds & CNAME"
description: "Complete Outgrow.co setup guide walking through 7-day no-card signup, interactive calculator formulas, all 10 webpage embed options, WordPress iloader.js snippets, custom CNAME domains, and lead verification."
slug: outgrow-guide
date: 2026-12-21
updated: 2026-12-21
author: Giggal.ai Team
keyword: outgrow.co
image: /blog/covers/outgrow-guide.webp
imageAlt: "Outgrow setup guide covering interactive calculators, WordPress embeds, and custom CNAME"
---

This complete **Outgrow guide** walks you from initial account creation on `outgrow.co` to publishing a custom interactive calculator or quiz on your own domain, embedding it cleanly in WordPress, tracking conversions, and keeping invalid email addresses out of your follow-up pipeline.

Already familiar with daily workflows and checking commercial terms? Review our [Outgrow pricing 2026 directory](/directory/outgrow) or read our [Outgrow contract and cancellation review](/blog/outgrow-review) first.

## Step 1: Create Your Workspace & Start the 7-Day Trial

Outgrow starts every new team with **7 days of Business-tier builder access without a credit card**. Following [Outgrow's official signup steps](https://support.outgrow.co/docs/signup):

1. Open [app.outgrow.co/signup](https://app.outgrow.co/signup) or enter your email on [outgrow.co](https://outgrow.co/).
2. Submit your work email address and click **GET STARTED**.
3. Set an 8+ character password, type your company name, and claim your Outgrow hosting subdomain (`[yourcompany].outgrow.us`).
4. Click the confirmation link delivered to your inbox (click **Resend Verification Link** in the top workspace header if missing).
5. Bookmark [app.outgrow.co/login](/blog/outgrow-login) for future team logins across Password, Login Code, Social OAuth, or Enterprise SAML SSO.

## Step 2: Choose Between Interactive Calculators, Quizzes & Forms

Inside the builder dashboard, selecting the right format saves heavy redesign work later:

- **Numerical Calculator:** Computes dynamic dollar savings, ROI, budgets, or custom quotes from sliders and inputs.
- **Outcome Quiz:** Routes prospects to tailored product fits or persona cards with zero math required (see our dedicated [Outgrow quiz maker tutorial](/blog/outgrow-quiz-maker)).
- **Graded Assessment:** Scores right/wrong answers for training, onboarding, or capability audits.
- **Recommendation Funnel:** Filters Shopify, WooCommerce, BigCommerce, or Magento products interactively.
- **Poll, Survey, Chatbot & Landing Page:** Quick engagement widgets and standalone gated micro-sites (`Chatbot` and `Landing Page Builder` open up on Essentials+).

![Outgrow calculator builder preview captured December 21, 2026](/images/outgrow/outgrow-calculator-2026-12-21.jpg)
Outgrow calculator feature preview (outgrow.co/website-calculator) captured December 21, 2026 illustrating live savings estimation inputs.

## Step 3: Build Interactive Calculators & Formula Logic

Calculators stand out as Outgrow's flagship product, with over 100,000 published experiences reported by the vendor. Per [Outgrow's Calculator documentation](https://support.outgrow.co/docs/calculators-1), building reliable math flows relies on three tools inside the Formula Builder:

1. **Variable Mapping (`Q1`, `Q2`):** Every question input slider, dropdown, or numeric field assigns an automated variable (`Q1`, `Q2`, `Q3`) you combine using arithmetic operators (`+`, `-`, `*`, `/`, exponents) backed by [math.js expression syntax](https://mathjs.org/docs/expressions/syntax.html).
2. **Conditional Statements (`if/else`) & Excel Functions:** Apply tiered pricing discounts (`if(Q1 > 50, Q1 * 12, Q1 * 18)`), Excel-style functions, sorting logic, or **JSON data sources** for multi-row lookups.
3. **Real-Time Multi-Column Layouts:** Preview live calculators updating results dynamically in 1-column or 2-column views as users drag sliders, or display result summaries alongside custom charts, bar graphs, radar charts, and tables (Business+ plans include full Charts, Tables, and PDF result downloads).

```youtube
eSNDH_-wniU
Official Part 1 getting-started tutorial from Outgrow covering numerical calculators, formula setup, and lead capture customization.
```

## Step 4: Choose Your Embed Style & WordPress Setup

Once your quiz or calculator passes preview QA, visit **Configure -> Embed On A Webpage**. Per [Outgrow's official embedding guide](https://support.outgrow.co/docs/embedding-basics), ten layout styles cover nearly every CMS or landing-page builder:

| Embed Format | Best Placement on Site | Technical Behavior |
|---|---|---|
| Full Page Embed | Dedicated `/roi-calculator` URL | Fills entire viewport cleanly without extra page chrome |
| In-Page Embed | Inside blog guides or feature pages | Renders inline inside content containers (`50%` or `100%` width) |
| Popup Style Embed | Behind pricing page CTA buttons | Opens calculator overlay only when clicked |
| Exit Intent Pop Up | Blog posts and checkout/pricing exits | Triggers calculator when cursor moves to close tab |
| Chat Messenger Style | Bottom-right corner across marketing pages | Compact conversational drawer widget |
| Floating Rectangle | Corner teaser widget | Non-intrusive banner expanding into full experience |
| Greet Bar Style | Top site announcement bar | Launches calculator/quiz directly from header strip |
| Sidenote Style | Sticky left/right reading edge | Companion drawer beside long-form articles |
| Custom Embed | Bespoke developer containers | Tailored wrapper attributes |
| Instant Article / AMP | Mobile accelerated article views | Lightweight embedded experience |

### WordPress iFrame Embed Steps (`iloader.js`)
Per [Outgrow's WordPress embed documentation](https://support.outgrow.co/docs/webpage-1), embedding an inline calculator inside WordPress takes four fast steps:
1. Log in to WordPress and open **Pages -> Add New** (or edit an existing post).
2. Switch to an HTML / Custom HTML block where the widget belongs.
3. Paste the Outgrow snippet containing `<div id='og-iframe-container' data-url='...' data-width='...'></div>` alongside `<script src='//outgrow.us/js/iloader.js' async></script>`.
4. Save draft, check desktop and mobile container heights (and note WordPress Popup instructions are available separately inside `Configure`), then publish.

## Step 5: Custom Domain CNAME, SEO Settings & Launch in Email

Before sharing URLs externally, verify three configuration panels:
- **SEO & Indexing Controls:** Inside `Configure`, customize meta titles and social share previews, or block search indexing if running an internal client-only staging assessment.
- **Custom Domain via CNAME:** Lower Freelancer and Essentials accounts host experiences under `[yourcompany].outgrow.us`. Upgrading to **Business** (`$600/mo` annual) adds white-label logo removal, custom fonts, HTML/CSS/JS editors, and **CNAME hosting on your own domain** (`calculator.yourcompany.com`) via DNS or Cloudflare CNAME setup.
- **Launch in Email (`Essentials+`):** Embed the very first interactive question directly inside marketing emails so recipients click an option straight from their inbox.

### Worked Formula Examples for B2B Marketing Calculators

Inside Outgrow's Formula Builder (`Calculators`), small syntax mistakes cause silent broken results. Use clear variable names and sanity-check brackets with three everyday marketing formulas powered by [math.js syntax](https://mathjs.org/docs/expressions/syntax.html):

- **Annual SaaS Cost Savings:** `(Q1 * Q2 * 12) - (Q3 * 12)` where `Q1` is seats, `Q2` is legacy per-seat monthly fee, and `Q3` is consolidated monthly plan rate.
- **Tiered Conditional Pricing:** `if(Q1 <= 10, Q1 * 29, if(Q1 <= 50, Q1 * 22, Q1 * 16))` dynamically lowers unit prices as visitor team volume scales.
- **Weighted Payback Period (Months):** `round((Q4 / ((Q1 * Q2) - Q3)), 1)` showing rounded payback horizon to one decimal place on the result dashboard.

When formulas depend on large tax tables, state rate lookups, or regional benchmarks that overwhelm nested `if` blocks, upload structured lookup arrays via **Excel formula mode** or **JSON Data Source** integration inside Calculator Builder settings.

### Custom Domain CNAME DNS Setup Overview (Business & Enterprise)

Teams on Business (`$600/mo` annual) and Enterprise plans remove `[company].outgrow.us` URLs cleanly by adding a DNS `CNAME` record with their domain registrar or Cloudflare panel pointing a branded subdomain (such as `calculator.yourdomain.com`) to Outgrow's custom hosting target (`app.outgrow.co` / assigned target shown inside Configure -> Custom Domain). Using Cloudflare? Ensure proxy/SSL rules match Outgrow's Cloudflare CNAME doc so HTTPS certificates provision without mixed-content warnings.

### Mobile Speed, Tracking Pixels & Analytics Verification

Before shifting paid ad budget onto an embedded interactive funnel, confirm tracking accuracy inside **Configure -> Analytics & Integrations**:
- Paste **Google Analytics** and **Facebook Pixel** tracking IDs inside Outgrow (available from Essentials upward) so button clicks, lead gate completions, and result views map cleanly to ad conversions.
- Inspect the **Analytics** tab inside Outgrow after sending 25 internal test runs to track drop-off per question (`User & Question Funnels`). Any question causing over 30% abandonment usually asks for too much sensitive data too early.

## Step 6: Sync Leads & Verify Every Captured Email Address

After embedding, wire your **Configure -> Integrations** tab before sending traffic:
- Connect **Google Sheets**, **HubSpot**, **Slack**, **Pipedrive**, or **ActiveCampaign** (remember standard plans allow one native integration unless expanded, and Freelancer/Essentials use Limited Integration field mapping). Follow exact steps in our [Outgrow Google Sheets integration guide](/blog/outgrow-google-sheets-integration).
- Note Outgrow's native **Email validation** feature sits exclusively inside **Advanced Access on Business (`$600/mo` annual) plans and above**. Even then, client-side validation checks cannot accurately probe B2B accept-all servers or enterprise email gateways.

Before your CRM triggers automated outbound sequences to calculator leads, keep domain bounce rates under 2% with Giggal.ai:
- Verify synced CSV or spreadsheet lists weekly with [Giggal.ai Bulk Email Verifier](/bulk-email-verifier) (`98.5%` accuracy on catch-all and gateway domains, `1,000` free verification credits, automatic refunds on `Unknown`).
- Automate instant verification upon every submission using [Giggal.ai + Outgrow on Zapier](/integrations/zapier/outgrow) or our [email validation API](/email-validation-api).

## Pre-Launch QA Checklist for Outgrow Builders

1. **Test every formula edge case:** Type zero, negative numbers, and maximum slider inputs to confirm no `NaN` or division errors appear.
2. **Test mobile iframe height:** Confirm buttons and sliders require zero horizontal scrolling on 375px screens.
3. **Send one real test lead:** Verify the submission reaches Google Sheets or HubSpot AND verify tracking pixels fire in Tag Assistant.
4. **Watch plan lead & visit caps:** Monitor Analytics usage weekly so ad bursts never trigger surprise overage billing.

## Frequently Asked Questions About Using Outgrow

### Do I need coding skills to build an Outgrow calculator?
No. All question blocks, mathjs formulas, templates, and WordPress `iloader.js` embed codes generate visually inside the no-code builder. Custom HTML, CSS, and JavaScript editors are optional extras on the Business tier.

### Can I preview an Outgrow quiz without indexing it on Google?
Yes. You can test unpublished previews inside the builder or adjust SEO visibility settings inside the `Configure` tab before publishing.

### What happens if I build on a Custom CNAME domain on Business?
Visitors see `calculator.yourcompany.com` instead of `outgrow.us`, helping white-label brand consistency and cookie continuity across your primary domain.

### How do I protect my sender reputation when sending emails to Outgrow leads?
Clean every batch of captured calculator and quiz signups using [Giggal.ai](/bulk-email-verifier) before launching sequences, especially if you are on Freelancer or Essentials tiers without native validation.
