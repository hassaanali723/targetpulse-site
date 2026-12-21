---
title: "Outgrow Login Guide 2026: App Sign-In, Code, Social & SAML SSO"
seoTitle: "Outgrow Login (app.outgrow.co): Sign-In Methods, SSO Setup & Fixes"
description: "Direct Outgrow login URL (app.outgrow.co/login), step-by-step instructions for email password, Log in with Code, Google/LinkedIn/Facebook social login, Enterprise SAML SSO, and troubleshooting."
slug: outgrow-login
date: 2026-12-21
updated: 2026-12-21
author: Giggal.ai Team
keyword: outgrow login
image: /blog/covers/outgrow-login.webp
imageAlt: "Outgrow login guide covering app.outgrow.co sign-in, OTP codes, and Enterprise SAML SSO"
---

Looking for the direct **Outgrow login** page or locked out of an existing interactive quiz workspace? This guide shows every verified sign-in path on `app.outgrow.co/login`, including one-time login codes, social sign-in buttons, Enterprise SAML SSO setup, and fixes for unverified emails or expired-plan lockouts.

## Official Outgrow Login & Signup URLs

Outgrow separates its public marketing website (`outgrow.co`) from its builder authentication app (`app.outgrow.co`). Bookmark the direct URL below rather than navigating from footer links each day:

| Portal Action | Direct Official URL | Notes |
|---|---|---|
| Existing Workspace Sign-In | [https://app.outgrow.co/login](https://app.outgrow.co/login) | Direct `Outgrow | Login` authentication screen (`200 OK`) |
| New 7-Day Trial Registration | [https://app.outgrow.co/signup](https://app.outgrow.co/signup) | No credit card needed for 7-day Business preview |
| Official Login Support Doc | [support.outgrow.co/docs/login](https://support.outgrow.co/docs/login) | Outgrow documentation for dashboard sign-in |
| SAML SSO Enterprise Doc | [support.outgrow.co/docs/single-sign-on-using-saml-single-sign-on-functionality-in-outgrow](https://support.outgrow.co/docs/single-sign-on-using-saml-single-sign-on-functionality-in-outgrow) | Okta, OneLogin, and Azure AD configuration guide |

![Outgrow login portal captured December 21, 2026](/images/outgrow/outgrow-login-2026-12-21.jpg)
Live Outgrow login screen at app.outgrow.co/login captured December 21, 2026 showing email password, Log in with Code, Facebook, Google, LinkedIn, and SSO links.

## All 4 Verified Ways to Complete Outgrow App Login

Checking the live screen at `app.outgrow.co/login` shows four distinct authentication routes below the **Welcome Back** heading. Pick the method matching how your account was originally registered.

### 1. Standard Work Email Address and Password
1. Visit [app.outgrow.co/login](https://app.outgrow.co/login).
2. Type the registered address into the **Work Email Address** field (`Your work email`).
3. Enter your account password (minimum 8 characters; click the eye icon to verify spelling before submitting).
4. Click **Log in** to open the main Outgrow Builder Dashboard where active calculators, quizzes, and analytics live.

### 2. Log in with Code (Passwordless One-Time Code)
Directly below the red **Log in** button sits a bordered **Log in with Code** button. Use this when you forgot your current password temporarily or sign in from a shared team computer where saving passwords is disabled. Entering your account email triggers a one-time authentication code sent straight to your mailbox.

### 3. Social Login (Facebook, Google, LinkedIn)
If you first clicked **GET STARTED** using third-party OAuth authentication, Outgrow's live login portal displays three social buttons:
- **Facebook**
- **Google**
- **LinkedIn**

According to [Outgrow's login documentation](https://support.outgrow.co/docs/login), accounts registered through a social button should keep using that matching button unless a password was configured separately in account settings.

### 4. Log in with SSO (SAML 2.0 on Enterprise)
At the bottom of the form, clicking **Log in with SSO** routes team members through corporate identity providers. Be aware of two strict licensing rules from [Outgrow's SAML documentation](https://support.outgrow.co/docs/single-sign-on-using-saml-single-sign-on-functionality-in-outgrow):
- **Plan Requirement:** SAML SSO is available **only on Enterprise plans or above**. Standard Freelancer, Essentials, and Business tiers cannot turn on SAML enforcement.
- **Role Requirement:** **Only Account Admins** can configure and enable SAML SSO inside Outgrow settings.
- **Supported Providers:** Outgrow natively documents configuration templates for **Okta**, **OneLogin**, and **Microsoft Azure Active Directory (Azure AD)** using your Outgrow subdomain name, Login URL (SAML 2.0 Endpoint), and X.509 SAML Certificate.

## First-Time Signup & Email Verification Steps

If you click **GET STARTED** in the top-right corner of the **outgrow login** screen, registration follows three steps outlined in [Outgrow's signup documentation](https://support.outgrow.co/docs/signup):

1. Enter a valid work email address and click **GET STARTED**.
2. Choose a password (minimum 8 characters), enter your company name, and set your Outgrow subdomain URL (`[company].outgrow.us`).
3. Open your verification inbox and click the activation link. If no message arrives after two minutes, check your spam folder and click **Resend Verification Link** shown inside the dashboard header banner.

No credit card is requested at signup, and new accounts immediately start a 7-day Business-level trial. Check plan limits before day 7 expires on our [Outgrow pricing 2026 directory](/directory/outgrow).

## Troubleshooting Outgrow Login Issues & Account Lockouts

Even experienced growth teams hit sign-in roadblocks inside SaaS tools. Work through these exact checks before contacting `questions@outgrow.co`:

| Symptom on Outgrow Login | Probable Cause | Exact Resolution |
|---|---|---|
| Verification link never reached inbox | Strict corporate spam filter or mistyped signup email | Check junk folder; click **Resend Verification Link** inside dashboard header banner |
| Password rejected even after copy-paste | Account was originally created via Google, LinkedIn, or Facebook OAuth | Click the matching social button or click **Forgot Password?** to set a native password |
| Missing dashboard calculators after login | Signed into wrong workspace email or sub-user account | Confirm exact work email invited by your Account Admin, or ask admin to re-invite seat |
| Builder tools & analytics locked immediately | 7-day trial ended without a card, or subscription lapsed past cancellation | Open billing settings to reactivate a paid tier; read [Outgrow contract & lockout rules](/blog/outgrow-review) |
| **Log in with SSO** fails for team member | Account is not on Enterprise, or Okta/OneLogin/Azure AD certificate expired | Confirm Enterprise tier is active and have your Account Admin paste the fresh X.509 certificate |
| Pop-up login fails inside Google Sheets or HubSpot sync | Browser pop-up blocker stopped OAuth consent window | Whitelist `app.outgrow.co` pop-ups inside Chrome or Edge before clicking **Configure** |

### Setting Up Enterprise SAML SSO (Okta, OneLogin, Azure AD) Step by Step

If your security team manages identity centrally and runs an Enterprise Outgrow agreement, Account Admins configure SAML authentication from the Outgrow dashboard using one of three supported templates:

1. **Okta Configuration:** Open Okta admin, search for **Outgrow** under Add applications, paste your Outgrow workspace subdomain name into the Subdomain field, save, and copy the **Login URL** plus **SAML Certificate** under Sign On -> View Setup Instructions into Outgrow SAML settings.
2. **OneLogin Configuration:** Search for **Outgrow** under Add Apps in OneLogin, click Save, enter your Outgrow subdomain inside the Configuration tab, and retrieve both the **SAML 2.0 Endpoint (Login URL)** and **X.509 Certificate** under the SSO tab.
3. **Microsoft Azure Active Directory (Azure AD):** Open [portal.azure.com](https://portal.azure.com/), go to Azure Active Directory -> Enterprise Applications -> Add New Application, configure SAML endpoints against your Outgrow subdomain, and paste the XML metadata credentials into Outgrow's Admin SSO screen.

Once activated, invited team members click **Log in with SSO** at the bottom of `app.outgrow.co/login`, enter their corporate workspace subdomain, and authenticate via company identity policies with zero separate passwords to lose or share.

### Team Seat Caps and Multi-Client Agency Access Rules

Many login errors happen when founders share one admin credential across multiple writers or ad buyers instead of checking seat quotas. Remember Outgrow workspace user limits per tier:

- **Freelancer Limited & Freelancer Pro:** Strictly `1 User` login seat per account.
- **Essentials:** Expands capacity to `3 Users` inside one shared brand workspace.
- **Business:** Raises workspace capacity to `10 Users`, adding granular permission controls for editors and analytics viewers.
- **Enterprise & Agency Custom:** Supports `10+ Users`, segregated client analytics folders, white-label dashboard logins, and SAML SSO governance.

## Protecting Account Access and Capturing Clean Team Leads

Because **Outgrow app** accounts sit over live lead databases containing customer names, financial calculator inputs, and CRM webhooks, enable strong unique passwords (or Enterprise SAML SSO via Okta/Azure AD) for every team seat. Remember that Freelancer tiers limit seats to 1 user, Essentials allows 3 users, and Business supports 10 users.

Just as login verification guards workspace entry, outbound teams should also guard lead quality leaving the builder. Many people testing calculators type typo or disposable email addresses during trials. Before sending campaigns to quiz respondents, verify every signup batch through [Giggal.ai Bulk Email Verifier](/bulk-email-verifier) or validate new users in real time with our [email verification API](/email-verification-api). If you manage multiple team members syncing leads into Google Sheets, see our [Outgrow Google Sheets integration guide](/blog/outgrow-google-sheets-integration) and full [Outgrow onboarding guide](/blog/outgrow-guide).

## Frequently Asked Questions About Outgrow Login

### Where is the official Outgrow login page?
The official login URL is [https://app.outgrow.co/login](https://app.outgrow.co/login). You can reach it directly without visiting the homepage navigation menu.

### Can I log in to Outgrow without remembering my password?
Yes. On `app.outgrow.co/login`, click **Log in with Code** for a one-time email login code, use **Forgot Password?** to reset credentials, or click **Google**, **LinkedIn**, or **Facebook** if you registered through social login.

### Who can enable SAML SSO login in Outgrow?
Only Account Admins on **Enterprise plans or higher** can enable SAML SSO for Okta, OneLogin, or Microsoft Azure AD.

### Why can I not access my quizzes after logging in to an old account?
Per [Outgrow billing terms](/blog/outgrow-review), expired trials and canceled subscriptions lose builder, embed, and analytics access until an active plan is restored.
