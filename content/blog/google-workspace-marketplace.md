---
title: "Google Workspace Marketplace: How to Install, Manage and Remove Apps"
seoTitle: "Google Workspace Marketplace: Add and Remove Apps"
description: "What the Google Workspace Marketplace is, how to install apps as a user or admin, what the permissions on the consent screen mean, and how to remove an app."
slug: google-workspace-marketplace
date: 2026-12-01
updated: 2026-12-01
keyword: google workspace marketplace
image: /blog/covers/google-workspace-marketplace.webp
imageAlt: "Google Workspace Marketplace guide cover: 4 ways to open the Marketplace, 3 levels of Gmail permissions, and up to 24 hours for admin changes to reach users"
---

The Google Workspace Marketplace is Google's store for apps that add features to Gmail, Google Drive, Docs, Sheets, Calendar, Meet and other Google apps. You install an app from it, give the app permission to use some of your Google data, and the app then appears inside the Google app it works with.

This guide covers how to find and install apps, what the permission screen means, what admins can control, and how to remove an app. The steps and menu names come from Google's own help pages and developer documentation, checked on 1 December 2026.

![Google Workspace Marketplace homepage with the left menu (Home, Featured partner apps, Connectors, Editor's choice, Built by Google, Top charts), a Featured partner apps banner, and All filters, Works with and Price filters](/blog/shots/google-workspace-marketplace-home.webp)
Screenshot of workspace.google.com/marketplace, taken 1 December 2026.

## What is the Google Workspace Marketplace?

The Google Workspace Marketplace is a website at workspace.google.com/marketplace. It lists apps that other companies, and Google, have built to work with Google Workspace. Google Workspace is the name for Google's set of work apps, such as Gmail, Drive, Docs, Sheets, Slides, Calendar, Meet and Chat.

Google's help pages describe the Marketplace as a place where users "can get apps and add-ons". They say Marketplace apps "extend Google Workspace app features". Google gives examples such as AI tools for writing emails, sales and CRM tools, and video meeting tools in Calendar.

People also search for it as "workspace marketplace", "Google Workspace store" and "Google workplace marketplace". All of these mean the same site.

### What the Marketplace homepage shows

The left menu on the homepage has these sections:

- **Home**
- **Featured partner apps**
- **Recommended for Google Workspace**
- **Connectors**, which the menu notes were formerly called Integrations
- **Editor's choice**: Work from everywhere, Business essentials and Apps to discover
- **Built by Google**, for apps that Google makes
- **Top charts**: Most popular and Top rated
- **Categories**: Business tools, Productivity, Education, Communication and Utilities
- **Admin managed**, for apps that only an admin can install for an organization

Work and school accounts can see two more sections. **Approved for you** lists the apps your admin allows you to install. It appears only when your admin uses an allowlist. **Internal apps** lists private apps that your own organization built. Google does not review internal apps.

Above the app lists are three filters. **Works with** narrows the list to apps for one Google product, such as Gmail or Sheets. **Price** shows free or paid apps. **All filters** opens every option at once.

### Does the Marketplace work with a personal Gmail account?

Apps can be installed on a personal Google Account as well as a work or school account. For example, the install guide for YAMM, a mail merge add-on, covers personal @gmail.com accounts. Some apps need a specific license. For example, Google says some Classroom add-ons need a Google Workspace for Education license.

## Types of apps in the Google Workspace Marketplace

Google's developer documentation splits add-ons into two kinds. An add-on is a small app that runs inside a Google app.

| Type | Works in | Where it appears |
| --- | --- | --- |
| Google Workspace add-on | Gmail, Calendar, Chat, Docs, Drive, Meet, Sheets, Slides | An icon in the side panel on the right |
| Editor add-on | Docs, Sheets, Slides, Forms | Menu items, dialogs and sidebars, on desktop only |

The Marketplace also lists other kinds of apps:

- **Chat apps**, which you add to a Google Chat conversation.
- **Drive apps**, which open files from Google Drive.
- **Web apps** that use your Google account to sign in.
- **Connectors**, which link a business system to Google Workspace.

The type matters because it changes where you find the app after you install it.

## How to install an app from the Google Workspace Marketplace

### Step 1: Open the Marketplace

Google's [Find and install an app](https://knowledge.workspace.google.com/marketplace/find-and-install-an-app-in-the-marketplace?hl=en) help page lists four ways:

1. Go to **workspace.google.com/marketplace**.
2. In Docs, Sheets or Slides, click **Extensions** > **Add-ons** > **Get add-ons**. This shows only apps that work with the app you are in.
3. In the side panel of Gmail, Docs, Sheets, Slides or Google Calendar, click **Get Add-ons**, the plus icon.
4. In Google Meet, click **Activities** > **Get add-ons**.

![Google Workspace Help page titled Find and install an app in the Marketplace, listing the ways to open the Marketplace and the Install step](/blog/shots/google-workspace-marketplace-install-help.webp)
Screenshot of knowledge.workspace.google.com, taken 1 December 2026.

### Step 2: Check the app listing

Click the app to open its listing. Google's [Evaluate an app](https://knowledge.workspace.google.com/marketplace/evaluate-a-google-workspace-marketplace-app?hl=en) page suggests checking these parts before you install:

- **Developer.** The link at the top goes to the developer's own site.
- **Overview.** It describes the app and links to its privacy policy and terms of service at the bottom.
- **Privacy policy and terms.** Google suggests checking how long the app keeps your data, whether it copies data to the developer's systems, and whether it can change or delete your data.
- **Security badge.** A badge icon means the app passed an independent security review.
- **Permissions tab.** It lists the data and Google apps the app can reach, and what it can do with them.
- **Support.** The developer, not Google, supports the app.

Google says it does not verify reviews or ratings, and that they may refer to older versions of an app.

### Step 3: Click Install and read the consent screen

Click **Install**. Google then shows the OAuth consent screen. This is the page where you approve or refuse the app's access. Google says the screen includes "a summary of your project, its policies, and the requested permissions".

Google also says that for many apps you can choose which permissions to grant. If you skip a permission that a feature needs, the app may ask again when you use that feature.

![Five steps to install a Marketplace app as a user: open the Marketplace, read the listing, click Install, read the consent screen, open the app](/blog/fig-google-workspace-marketplace-install-steps.webp)

### Step 4: Find the app after you install it

Where the app shows up depends on its type. Google's help page and developer documentation give these places:

- **Docs, Sheets, Slides or Forms:** click **Extensions** > **Add-ons**, then the app.
- **Gmail, Calendar and other apps with a side panel:** the app's icon appears in the panel on the right.
- **Google Chat:** add the app to the conversation where you want to use it.
- **Google Meet:** click **Activities**, then the app.
- **Google Drive:** right-click a file, click **Open with**, then the app. Or click **New** > **More**.
- **Other apps:** click the **Google apps** icon at the top right and scroll to the app.

## Permissions and OAuth scopes shown at install

The consent screen is the most important step. It tells you what the app can do with your account after you click Allow.

OAuth is the system Google uses to give an app limited access without sharing your password. Each permission on the screen is one OAuth scope. A scope is a named piece of access, such as "Send email on your behalf". Our page on [email integration](/glossary/email-integration) explains OAuth tokens and scopes in more detail.

### What Gmail permissions mean

Google's [Gmail API scopes](https://developers.google.com/workspace/gmail/api/auth/scopes) page sorts every Gmail permission into three levels:

- **Non-sensitive.** Narrow access, such as reading only the email you have open while you use the add-on.
- **Sensitive.** Wider access, such as sending email from your account.
- **Restricted.** Access to your whole mailbox, such as reading every email.

The wording on the consent screen matches Google's description of each scope. Here are some lines you may see, with their level:

| Permission text | Level |
| --- | --- |
| View your email messages when you interact with the add-on | Non-sensitive |
| See and edit your email labels | Non-sensitive |
| Send email on your behalf | Sensitive |
| View your email messages when the add-on is running | Sensitive |
| View your email messages and settings | Restricted |
| Manage drafts and send emails | Restricted |
| Read, compose, and send emails from your Gmail account | Restricted |
| Read, compose, send, and permanently delete all your email from Gmail | Restricted |

### What Google checks before an app is listed

Google reviews public apps before they appear in the Marketplace. Its [app review](https://developers.google.com/workspace/marketplace/about-app-review) page says one requirement is that the app "has passed OAuth verification, uses the narrowest OAuth scopes possible". It adds that apps using restricted scopes "must also go through a security assessment". Google's Evaluate an app page says this assessment is renewed every year.

These checks do not replace your own reading. An app that passed review can still have broad access if its job needs it.

### An example: what a mail merge add-on asks for

A mail merge add-on reads a list and sends email for you, so it needs wide access. [YAMM](/blog/yamm), a mail merge add-on for Sheets, shows 13 permissions on its Marketplace listing. They include:

- See, edit, create, and delete all your Google Sheets spreadsheets
- Read, compose, and send emails from your Gmail account
- Send email as you
- Allow this application to run when you are not present

Compare that with the Gmail add-on for [GMass](/blog/gmass), a mass email tool. Its Marketplace listing shows five permissions, such as "View your email messages when the add-on is running" and "Run as a Gmail add-on". The listing says the add-on must be paired with GMass's Chrome extension to send campaigns. The extension gets its own access when you sign in.

### Questions to ask before you click Allow

1. **Does each permission match what the app does?** A tool that only reads your calendar does not need to send email.
2. **Is the access read-only or can it change data?** Google's help says an app that can edit, create or delete your data can change it or delete it permanently.
3. **Who is the developer?** Check the developer link and the privacy policy.
4. **Did your admin approve it?** On a work account, the listing may say the app is not allowed.

## Messages you may see when an app will not install

Google's [installation messages](https://knowledge.workspace.google.com/marketplace/marketplace-app-installation-messages?hl=en) page lists the banners a user can see on an app listing, and what each means:

| Message | What it means |
| --- | --- |
| "Sorry, this app is not available in your country or region." | The developer limited the app to some regions |
| "This application requires administrator privileges to be installed." | Only an admin can install it for the organization |
| "This application requires a 'Google Workspace for Education' license." | It is a Google Classroom add-on, and you do not have an Education subscription |
| "This application is not allowed by your administrator." | Your admin has not added it to the allowlist |
| "This application has been blocked by your administrator." | The app is blocked, or all installs are blocked |
| "The installation is disabled by your administrator." | Your admin turned off all Marketplace installs |
| "This application was installed by your administrator." | Your admin installed it, so only an admin can remove it |

In each admin case, Google's advice is to ask your administrator.

## How admins install and control Marketplace apps

A Google Workspace admin has more control than a user. These steps come from Google Workspace Admin Help.

![Where admins control Marketplace apps in the Google Admin console: install, user install settings, allowed and blocked apps, API controls and uninstall](/blog/fig-google-workspace-marketplace-admin-controls.webp)

### Install an app for the organization

You must be signed in as a super administrator and have the Google Workspace Marketplace administrator privilege. Your domain must be verified.

1. In the Admin console, go to **Menu** > **Apps** > **Google Workspace Marketplace apps** > **Apps list**.
2. Click **Install app**, then find and click the app.
3. Click **Admin install**, then **Continue**. Google notes that **Individual install** applies only to your own admin account.
4. Review the data access, the developer's terms and the developer's policies.
5. Choose **Everyone at your organization**, or **Certain groups or organizational units**. Click **Finish**.

Google says changes can take up to 24 hours. It warns admins to grant access only to apps they trust, because "a malicious app can compromise organizational data".

### Choose which apps users can install

1. Go to **Menu** > **Apps** > **Google Workspace Marketplace apps** > **Apps list**.
2. Click **User Install Settings**.
3. Under **Manage access to apps**, choose one of three options: users can install any app, only allowlisted apps, or no apps.
4. Click **Save**.

You can set this for an organizational unit or a configuration group. An organizational unit is a group of users you manage together, such as a department.

![Google Workspace Admin Help page titled Set whether users can install Marketplace apps, explaining any apps, only allowlisted apps, or no apps](/blog/shots/google-workspace-marketplace-admin-help.webp)
Screenshot of knowledge.workspace.google.com, taken 1 December 2026.

Google lists three rules that affect this setting:

- A stricter setting can remove access to apps users already installed.
- Apps an admin installs keep working even if users cannot install apps.
- Settings for single services, such as Drive, Chat and Calendar add-ons, override this setting.

### Limit what an app can reach with API controls

API controls decide which Google data an app may use, even after it is installed. The path is **Menu** > **Security** > **Access and data control** > **API controls**. In **App access control**, Google offers four levels:

| Level | What the app can access |
| --- | --- |
| Trusted | All Google Workspace services, including restricted ones |
| Limited | Only services that are not restricted |
| Specific Google data | Only the scopes the admin picks |
| Blocked | No Google service |

Blocking an app here overrides the Marketplace allowlist.

## How to remove a Google Workspace Marketplace app

Google's [Uninstall a Marketplace app](https://knowledge.workspace.google.com/marketplace/uninstall-a-marketplace-app-or-add-on?hl=en) page gives three ways for users:

1. **From your installed apps list.** Go to workspace.google.com/marketplace/myapps. Select the options icon for the app, choose **Uninstall**, then click **Uninstall App**.
2. **From Docs, Sheets or Slides.** Click **Extensions** > **Add-ons** > **Manage add-ons**. Select the options icon, choose **Uninstall**, then click **Uninstall App**.
3. **From the app listing.** Open the app in the Marketplace and click **Uninstall**.

Google says you might uninstall an app to stop it from having access to your data. Its page does not say what happens to data the app already copied to its own systems. For that, check the developer's privacy policy or contact the developer.

You may also want to check the Google Account connections page at myaccount.google.com/linkedapps. It lists the third-party apps and services connected to your Google Account, and you can remove access there.

If an admin installed the app, the listing says "This application was installed by your administrator." Only an admin can remove it. The admin goes to **Apps list**, opens the **Domain Installed Apps** list, selects the app and clicks **Uninstall App**.

## Email apps in the Marketplace and email verification

The **Works with** filter set to Gmail shows many email tools. They include mail merge add-ons, email trackers, CRM connectors and signature tools. A mail merge add-on sends from your own Gmail account, so bounced emails count against that account.

Gmail Help lists an error, "Messages you sent couldn't be delivered", that appears when many emails have invalid addresses. If you plan to send a mail merge from a Marketplace add-on, check the list first. A [bulk email verifier](/bulk-email-verifier) marks each address deliverable or undeliverable without sending an email.

Giggal.ai checks syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It costs $9.90 per 10,000 emails, pay as you go, and credits never expire. New accounts get 1,000 free credits with no card.

## Questions people ask about the Google Workspace Marketplace

### Is the Google Workspace Marketplace free?

The Marketplace itself is free to browse. Apps can be free or paid. The **Price** filter on the homepage lets you show only free or only paid apps. Some listings show the label "Free of charge with paid features". YAMM's listing is one example: it has a free plan and paid plans.

### Are Google Workspace Marketplace apps safe?

Google reviews public apps before they are listed. Apps with sensitive scopes must pass OAuth verification. Apps with restricted scopes must also pass a security assessment. Google still advises users to check each app's developer, privacy policy and permissions before installing.

### How do I see which Marketplace apps I have installed?

Go to workspace.google.com/marketplace/myapps. It lists the apps installed on the Google Account you are signed in with.

### Can I install an app for only part of my organization?

Yes. In the Admin console, choose **Certain groups or organizational units** during **Admin install**. Put those users in an organizational unit or access group first.

### What is the difference between Individual install and Admin install?

Individual install adds the app to your own account only. Admin install, which needs admin rights, adds it for everyone or for chosen groups in your organization.
