---
title: Email alias
seoTitle: "Email Alias: What It Is and How to Create One"
description: What an email alias is, how it differs from a second account, forwarding and plus addressing, and how to create one in Google Workspace, Outlook.com and iCloud.
slug: email-alias
date: 2026-11-29
updated: 2026-11-29
keyword: email alias
short: An email alias is an extra email address that delivers to an inbox you already have. It has no inbox and no password of its own, so mail sent to the alias lands with your other mail.
related: email-sender, burner-email, catch-all-email, web-based-email, dmarc
cta: Check that an address can receive mail before you send to it
---

## What is an email alias?

An email alias is an extra email address that delivers to an inbox you already have. It has no inbox of its own and no password. Mail sent to the alias lands in your normal inbox.

A few words first. An email address has a mailbox name, then @, then a domain. In anna@brightbikes.example, "anna" is the mailbox name and "brightbikes.example" is the domain. A mail server is the computer that receives email for a domain and puts it in the right inbox.

An alias is a rule on that mail server. The rule says: "mail for this address goes to that inbox." The person who owns the inbox can usually reply from the alias too, after a small setup.

## A simple example of an email alias

Here is how a small shop uses aliases.

1. **Anna owns a bike shop.** Her email address is anna@brightbikes.example. She runs the shop alone.
2. **She wants to look like a team.** She does not want three accounts and three passwords. So she creates two aliases: sales@brightbikes.example and repairs@brightbikes.example.
3. **A customer writes to repairs@.** The mail server sees that repairs@ is an alias for Anna. It delivers the email to Anna's inbox.
4. **Anna sorts her mail.** She sets a filter. Mail sent to repairs@ gets a "Repairs" label.
5. **Anna replies from repairs@.** She picks repairs@ in the From line. The customer sees a reply from repairs@, not from anna@.
6. **A new employee joins.** Anna points sales@ to the new person's inbox. Customers keep writing to the same address.

The aliases cost nothing extra. Nobody signs in to them. They only route mail.

## How an email alias works

When an email arrives, the receiving mail server looks at the address it was sent to. It checks its list of mailboxes and aliases.

- If the address is a mailbox, the server delivers the email to it.
- If the address is an alias, the server delivers the email to the mailbox the alias points to.
- If the address is neither, the server rejects the email. The sender gets a bounce notice.

The sender cannot tell an alias from a mailbox. Both accept mail in the same way.

Sending from an alias is a separate setting. By default, your replies go out from your main address. Your email program must be told that you may use the alias in the From line. Each provider does this in its own way, shown below.

## Email alias vs second account vs forwarding vs plus addressing

People mix up four ways of getting a second address. They behave differently.

![Table comparing an email alias, a second account, forwarding, plus addressing and a masked alias: whether each creates a new inbox, needs a new password, with an example](/blog/fig-email-alias-compared.webp)

- **An email alias** is a second address for the same inbox. One password. One inbox.
- **A second account** is a new mailbox. It has its own inbox, its own password and its own storage. You have to sign in to it, or connect it to an email app.
- **Forwarding** passes mail from one account to another. Both accounts exist. The first account receives the email, then sends a copy on. If the first account is closed, forwarding stops.
- **Plus addressing** adds a tag after a + sign, such as anna+news@gmail.com. Mail still reaches anna@gmail.com. You do not create anything first. Read more about [Gmail plus addressing](/gmail-plus-addressing).

A masked alias is a fifth kind. A privacy service gives you a random address that forwards to your inbox. Apple's Hide My Email works this way. These are covered further down.

So which one should you use? Use an alias when one person handles mail for several addresses. Use a second account when a different person needs their own inbox and password. Use forwarding when you are moving from an old address you still control. Use plus addressing when you want to sort sign-ups quickly.

## How to create an email alias

The steps differ by provider. Each set below comes from the provider's current help page. Menu names are written as the provider shows them.

### Google Workspace (business Gmail)

An administrator adds aliases in the Google Admin console. [Google's steps](https://knowledge.workspace.google.com/admin/users/add-or-delete-an-alternate-email-address-email-alias?hl=en):

1. In the Admin console, go to **Menu**, then **Directory**, then **Users**.
2. Click the user's name to open their account page.
3. On the left, under the user's name, click **Add Alternate Emails**.
4. Click **Alternate email** and enter the alias name. This is the part before the @.
5. If you have more than one domain, select the domain.
6. Click **Save**.

Google says "You can add up to 30 email aliases for each user at no extra cost." Changes "can take up to 24 hours", though they are usually faster. Only one user can receive mail for an alias.

To reply from the alias, the user sets it up in Gmail. Google says "the user must set up a custom From address in Gmail". That is the **Send mail as** setting described in the next part.

### Gmail (personal accounts)

Personal Gmail does not let you add a second @gmail.com address to your inbox. Google offers three related features instead.

- **Dots do not matter.** Google says "you own all dotted versions of your address". So anna.lee@gmail.com and annalee@gmail.com reach the same inbox. This applies to personal Gmail only. Google says that for work or school accounts, "dots do change your address".
- **Plus addressing.** Add +anything before the @ to create a tagged address on the spot.
- **Send mail as.** Send from another address you own, such as a work alias or an old address.

[Google's steps for Send mail as](https://support.google.com/mail/answer/22370?hl=en):

1. Open Gmail on a computer. Click **Settings**, then **See all settings**.
2. Open the **Accounts and Import** or **Accounts** tab.
3. In the **Send mail as** section, click **Add another email address**.
4. Enter your name and the address. Click **Next Step**, then **Send verification**.
5. Open the confirmation email at that address and click the link.

Google says you can send "from up to 99 different email addresses". Google also says that "Starting January 2027, Gmail will no longer support the 'Send as' feature for third-party email addresses". Its examples are Yahoo and Outlook addresses. Google Workspace aliases and other Gmail addresses you own are not affected.

### Microsoft 365 (business Outlook)

An administrator adds aliases in the Microsoft 365 admin center. [Microsoft's steps](https://learn.microsoft.com/en-us/microsoft-365/admin/email/add-another-email-alias-for-a-user):

1. Go to **Users**, then **Active users**.
2. Select the user.
3. Under **Aliases**, select **Manage username and email**.
4. Type the alias in the **Username** field, choose a domain, and select **Add**.
5. Select **Save changes**.

Microsoft says "You can create up to 400 aliases for a user. No additional fees or licenses are required." New aliases can take up to 24 hours to work. The **Manage username and email** option only appears for a user who has a license.

An alias delivers to one person. If several people need to read mail for info@ or sales@, Microsoft suggests a shared mailbox instead.

Replies depend on the app. Microsoft says Outlook on the web "will use the alias at which the email was received". Outlook desktop "will use her primary email alias", meaning the main address.

### Outlook.com (personal Microsoft accounts)

On Outlook.com, an alias is another address on your Microsoft account. Microsoft calls it "another email address that works with the same Microsoft account". [Microsoft's steps](https://support.microsoft.com/en-us/office/add-or-remove-an-email-alias-in-outlook-com-459b1989-356d-40fa-a689-8f285b13f1f2):

1. Sign in to your Microsoft account and open the **how you sign in** page. Microsoft links to it as **Edit account info**.
2. Select **Add email**.
3. Follow the steps. You can create a new Outlook.com address or add an address you already have at another provider.

To send from the alias, [Microsoft says](https://support.microsoft.com/en-us/outlook/send-email-from-a-different-address-in-outlook-com):

1. In the compose window, select **Options**, then **Show From**.
2. Select the arrow next to **From** and choose the alias.

![Microsoft Support page titled Send email from a different address in Outlook.com, showing the Options and Show From steps](/blog/shots/email-alias-outlook-send-from-help.webp)
Screenshot of support.microsoft.com, taken 29 November 2026.

### iCloud Mail

You can add @icloud.com aliases on iCloud.com. [Apple's steps](https://support.apple.com/guide/icloud/add-and-manage-email-aliases-mm6b1a490a/icloud):

1. Go to icloud.com/mail and sign in.
2. Select the settings button at the top of the Mailboxes list, then choose **Settings**.
3. Select **Add Alias**.
4. Fill in **Alias Address**, **Label** and **Full Name**. The full name shows in the From field when you send.
5. Select **Create**.

Apple's own guides do not agree on the limit. The [iCloud.com guide](https://support.apple.com/guide/icloud/add-and-manage-email-aliases-mm6b1a490a/icloud) says "up to nine @icloud.com email aliases". The [same guide for iPhone](https://support.apple.com/guide/icloud-iphone/mm6b1a490a/icloud) still says "up to three". An alias "must contain between 3 and 20 characters". If you delete an alias when you are at the limit, you must wait 7 days before you create a new one.

![Apple iCloud User Guide page titled Add and manage email aliases for iCloud Mail on iCloud.com, showing the limit of nine aliases and the first steps](/blog/shots/email-alias-icloud-help.webp)
Screenshot of support.apple.com, taken 29 November 2026.

### iCloud Hide My Email

Hide My Email is different from an iCloud Mail alias. It creates random addresses that forward to your inbox. You use them when you do not want to give out your real address. Apple says you get it "When you subscribe to iCloud+".

[Apple's steps on iPhone](https://support.apple.com/guide/iphone/create-and-manage-hide-my-email-addresses-iphcb02e76f7/ios):

1. Go to **Settings**, then your name, then **iCloud**, then **Hide My Email**.
2. Tap **Create New Address** and follow the steps on screen.

To stop an address, open it in the same list and deactivate it. Apple says that after you deactivate it, "it no longer forwards emails to you".

### Alias services from other companies

Some companies offer forwarding aliases that work with any inbox. [SimpleLogin](https://simplelogin.io/pricing/) lists 10 aliases on its free plan. [Firefox Relay](https://relay.firefox.com/premium/) says "Everyone gets 5 email masks for free". DuckDuckGo Email Protection is a free forwarding service with private addresses. These services are often used as burner addresses. Our page on [burner email](/glossary/burner-email) covers them in more detail.

## Email alias vs catch-all address

A catch-all is a different setting. A domain with a catch-all accepts mail for any address at that domain, even one nobody created. An alias only works for the exact address that was set up.

Here is an example. Say brightbikes.example has the alias repairs@ and no catch-all. Mail to repairs@ arrives, and mail to repair@ bounces. With a catch-all turned on, mail to repair@ also arrives. Our page on the [catch-all email](/glossary/catch-all-email) explains the setting.

## Email alias limits by provider

These limits come from each provider's help page. Where a page gives no number, the table says so.

| Provider | Alias limit | What the help page says |
|---|---|---|
| Google Workspace | 30 per user | "up to 30 email aliases for each user at no extra cost" |
| Microsoft 365 | 400 per user | "up to 400 aliases for a user" |
| iCloud Mail | 9 or 3 @icloud.com aliases | Apple's iCloud.com guide says nine. Its iPhone guide says three. |
| Gmail Send mail as | 99 addresses | "up to 99 different email addresses" |
| SimpleLogin free | 10 aliases | Listed on the pricing page |
| Firefox Relay free | 5 masks | "5 email masks for free" |
| Outlook.com | No number given | The help page does not state a limit |

## What people use email aliases for

- **Role addresses.** Businesses use addresses such as sales@, support@ and info@ for a job, not a person. When staff change, the address stays the same.
- **Sorting mail.** Give a different alias to each kind of sender. Then a filter can label or move mail by the address it was sent to.
- **Privacy.** Use an alias for shopping and sign-ups. If it starts getting spam, delete it. Your main address stays private.
- **A name change.** Someone who changes their surname can add a new alias and keep the old address working.
- **Spelling variants.** A company can catch common misspellings of a name, such as jon@ for john@.

## Email aliases, deliverability and email verification

An alias accepts email like any mailbox. So an email verifier sees a working alias as a deliverable address. The verifier asks the mail server whether it accepts mail for the address. For a working alias, the server says yes.

A few points matter if you send email to aliases or from them.

- **Deleted aliases bounce.** When the owner removes an alias, the server starts rejecting mail for it. Apple, for example, says mail sent to a turned-off or deleted iCloud alias is "returned to the sender". Old aliases on a list become hard bounces.
- **Role aliases behave differently.** Addresses such as info@ or sales@ often reach a shared inbox or several people. Many senders treat them with care in cold email. You can spot them with a [role account checker](/role-account-checker).
- **Masked aliases reach real people.** A Hide My Email or SimpleLogin address forwards to a real person. The owner can turn it off at any time, and then it stops receiving mail.
- **Send from an alias on your own domain.** If your alias uses the same domain as your mailbox, your SPF and DKIM setup covers it. If you send from an address on another domain, the email must go through that domain's mail server. Otherwise it can fail DMARC. Our page on the [email sender](/glossary/email-sender) explains these checks.

Giggal.ai checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. Try one address with the free [email checker](/email-checker), with no sign-up.

## Questions people ask

### What is an email alias in simple terms?

It is a second email address for the same inbox. Mail sent to either address arrives in one place. You sign in with one password.

### Can I send email from an alias?

Yes, after you set it up. In Gmail, use **Send mail as**. In Outlook.com, use **Show From**. In Microsoft 365, Outlook on the web replies from the alias the email was sent to. In iCloud Mail, choose the alias in the From field.

### Is an email alias the same as forwarding?

No. An alias has no mailbox of its own. Forwarding needs two real accounts, and the first one passes mail to the second. If you close the first account, forwarding stops.

### Can people tell that I am using an alias?

Usually not. A sender cannot tell an alias from a normal mailbox. If you reply from your main address by mistake, the person will see that address.

### Does an email alias have its own password?

No. You sign in with the main account's password. That is the main difference between an alias and a second account.

### Can I create an alias in personal Gmail?

Not a new @gmail.com address. You can use plus addressing, such as yourname+shop@gmail.com, and Google says all dotted versions of your address are yours. To send from another address you own, use **Send mail as**.
