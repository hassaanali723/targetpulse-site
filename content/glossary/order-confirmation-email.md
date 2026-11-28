---
title: Order confirmation email
seoTitle: "Order Confirmation Email: What to Include, Example"
description: What an order confirmation email is, what to include, a full example, what US law says, and why order confirmation emails land in spam or never arrive.
slug: order-confirmation-email
date: 2026-11-29
updated: 2026-11-29
keyword: order confirmation email
short: An order confirmation email is the automatic email a shop sends right after a customer places an order. It confirms that the order was received and lists what was bought, the price paid and where it will be delivered.
related: valid-email, deliverability, spam-filter, spf, dmarc, hard-bounce
cta: Verify customer email addresses at checkout so every confirmation arrives
---

## What is an order confirmation email?

An order confirmation email is the automatic email a shop sends right after a customer places an order. It tells the customer that the order went through and shows the details of the purchase.

It is a transactional email. A transactional email is one sent because of something the customer did, such as buying, signing up or resetting a password. A marketing email, by contrast, is sent to promote something.

For the customer, the order confirmation is proof of the purchase. They use it to check the order, to track it, and to ask for a return or refund. For the shop, it cuts down on "did my order go through?" messages to support.

### Potwierdzenie zamówienia (order confirmation in Polish)

Potwierdzenie zamówienia is Polish for "order confirmation". A Polish shop's order confirmation email does the same job and contains the same details as described on this page.

## A simple example

Here is the path of one order confirmation.

1. **Ana buys tea online.** She orders two tins of green tea from a small shop and pays by card.
2. **The payment goes through.** The shop's checkout system records the order as order number 10482.
3. **The shop's system sends the email.** Within moments, an email goes to the address Ana typed at checkout.
4. **Ana checks it.** She sees the two tins, the total of $24.50 and her delivery address.
5. **Ana spots a problem.** Her flat number is missing from the address. She replies to the email and the shop fixes it before shipping.

This is why the email matters. It is the customer's first chance to catch a mistake. All values in this example are made up.

## What an order confirmation email should contain

Use this checklist. Each line answers a question the customer will have.

| Item | Why it is there | Example |
|---|---|---|
| Order number | The customer quotes it when they contact you | Order #10482 |
| Order date | The customer knows when they bought it | 29 November 2026 |
| Items, sizes and quantities | The customer checks the order is right | 2 x Green Tea, 100 g tin |
| Price of each item | The customer sees what each item cost | $9.50 each |
| Shipping, tax, discounts and total | The customer sees what they paid in total | Total $24.50 |
| Payment method | The customer knows which card was charged | Card ending 1234 |
| Delivery address | The customer can spot a wrong address early | 12 Elm Road, Flat 3 |
| Delivery method and expected date | The customer knows when to expect the parcel | Standard, 3 to 5 working days |
| Billing address | Needed for business purchases and invoices | Same as delivery |
| Support contact | The customer knows where to ask questions | help@shop.example |
| Returns or refund policy link | The customer knows their options | Link to the returns page |
| Link to view the order | The customer can check status without searching | "View your order" button |

Never put a full card number in the email. Show only the last few digits.

### A good subject line

The subject line should say what the email is, with the order number. Examples:

- `Order #10482 confirmed`
- `We received your order #10482`
- `Your Northfield Tea order #10482`

A plain subject line helps the customer find the email later by searching for the order number. It also keeps the email clearly transactional, which matters for the law in the next section.

## Order confirmation email example

Here is a complete example from a fictional shop. The shop, the customer, the addresses and the numbers are all made up.

```email
From: Northfield Tea <orders@northfieldtea.example>
To: ana.silva@mail.example
Subject: Order #10482 confirmed

Hi Ana,

Thank you for your order. We have received it and we are getting it ready.

Order number: #10482
Order date: 29 November 2026

What you ordered
2 x Green Tea, 100 g tin ......... $19.00
Shipping (Standard) .............. $4.00
Tax .............................. $1.50
Total paid ....................... $24.50

Paid with: Visa ending 1234

Delivery address
Ana Silva
12 Elm Road, Flat 3
Springfield 01234

Delivery: Standard, 3 to 5 working days.
We will email you a tracking link when your parcel ships.

Something wrong with this order? Reply to this email or write to
help@northfieldtea.example. Please include your order number.

View your order: https://northfieldtea.example/orders/10482
Returns policy: https://northfieldtea.example/returns

Northfield Tea, 5 Mill Lane, Springfield 01234
```

Notice three things. The order number is in the subject and the body. The delivery address is shown so the customer can check it. And there is no advertising, so the email stays transactional.

## When to send an order confirmation email

Send it automatically, as soon as the order is placed and the payment is accepted. The customer is still on your site or just left it. Until the email arrives, they cannot be sure the order went through.

E-commerce platforms do this for you. Shopify, for example, has an **Order confirmation** template under **Settings > Notifications > Customer notifications**, according to its [help page on email templates](https://help.shopify.com/en/manual/orders/notifications/edit-template).

Later emails cover later steps. Keep them separate, so each one has one clear job.

| Email | When it is sent | What it confirms |
|---|---|---|
| Order confirmation | Right after the order is placed | The order was received |
| Payment receipt | When payment is taken. Some shops combine it with the order confirmation. | The amount charged |
| Shipping confirmation | When the parcel leaves | The parcel is on its way, with tracking |
| Delivery confirmation | When the carrier marks it delivered | The parcel arrived |

## Order confirmation page vs order confirmation email

The order confirmation page is the web page the customer sees right after checkout. It usually shows the order number and a short summary. It disappears once the customer closes the tab.

The order confirmation email is the copy the customer keeps. They can search for it weeks later, forward it, or reply to it. That is why the email needs the full details, even if the page already showed them.

| | Order confirmation page | Order confirmation email |
|---|---|---|
| Where the customer sees it | In the browser, right after paying | In their inbox |
| How long it lasts | Until the customer leaves the page | Until the customer deletes it |
| Can the customer search for it later? | No | Yes, by order number or shop name |
| Does it depend on the email address? | No | Yes. A typo means it never arrives. |

The page can also show the email address the customer typed. A line such as "We sent your confirmation to ana.silva@mail.example" lets the customer spot a typo before they leave.

## Transactional vs marketing email: what CAN-SPAM says

In the United States, commercial email is covered by the CAN-SPAM Act. The Federal Trade Commission (FTC), the US agency that enforces it, explains the rules in its [CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business).

### Order confirmations count as transactional

The FTC lists the kinds of content that make an email "transactional or relationship". The first is content that facilitates, completes or confirms a commercial transaction the recipient already agreed to. An order confirmation fits this exactly.

### What rules still apply

The FTC says a transactional email is exempt from most CAN-SPAM rules. One rule still applies: it must not contain false or misleading routing information. Routing information is the From address, the domain and the other header details that show who sent the email.

### When an order confirmation becomes a marketing email

Many shops add product suggestions or a discount code to the order confirmation. That is allowed, but it changes how the law sees the email. The FTC says that when an email has both kinds of content, its primary purpose decides. It counts as commercial if either of these is true:

- The subject line would make the recipient think it is a commercial message.
- The transactional part does not appear mainly at the beginning of the email.

If the email counts as commercial, the full CAN-SPAM rules apply. The FTC lists them. You must include a valid physical postal address. You must give an opt-out and honor it within 10 business days. Your subject line must reflect the content. The FTC says each email that breaks the law can cost up to $53,088.

The safe pattern: put the order details first, keep the subject about the order, and keep any promotion short and at the bottom.

CAN-SPAM is a US law. Other countries have their own rules on email. Check the rules for the countries where your customers live.

## Why order confirmation emails go to spam or never arrive

When a customer says "I never got my confirmation", the cause is usually one of the problems below.

![Where an order confirmation email can get lost: a typo at checkout, sending without SPF, DKIM and DMARC, the receiving spam filter, and finally the inbox](/blog/fig-order-confirmation-email-path.webp)

### 1. A typo in the email address at checkout

The customer types the address by hand, often on a phone. One wrong letter sends the email somewhere else. For example, `ana.silva@gmial.com` instead of `ana.silva@gmail.com`, or `ana.slva@gmail.com` instead of `ana.silva@gmail.com`.

There are three possible results, and none of them is good:

- The domain does not exist, so the email cannot be delivered at all.
- The domain exists, but the mailbox does not. The receiving server rejects the email. This is a [hard bounce](/glossary/hard-bounce).
- The address belongs to someone else. A stranger gets the customer's name, address and order.

The customer never sees an error. They just wait for an email that will not come.

### 2. The shop's domain is not authenticated

Email authentication is a set of records on your domain that prove an email really comes from you. The three records are [SPF](/glossary/spf), DKIM and [DMARC](/glossary/dmarc). A domain is the part of an address after the @.

Google's [email sender guidelines](https://support.google.com/a/answer/81126?hl=en) say every sender to Gmail accounts must set up SPF or DKIM. Senders of more than 5,000 messages a day must set up SPF, DKIM and DMARC.

![Gmail Help page titled Email sender guidelines, which lists the requirements for sending email to Gmail accounts](/blog/shots/order-confirmation-email-gmail-sender-guidelines.webp)
Screenshot of support.google.com, taken 29 November 2026.

Shopify explains what happens on its platform in its [sender email help page](https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-your-email). If you use your own domain as the sender and do not authenticate it, Shopify rewrites your sender address to a shopifyemail.com address. Shopify also says you need to authenticate your sender email to stop your messages from being flagged as spam.

### 3. The sender is a free email address

Some small shops send order emails from a Gmail or Yahoo address. Shopify's help page says public domains do not support sending from a branded email address. Use an address on your own domain instead, such as orders@yourshop.com.

### 4. The receiving spam filter moved it

A [spam filter](/glossary/spam-filter) is the software at the customer's email provider that decides where each email goes. It may send a real order confirmation to spam. Missing authentication is one cause you can fix, as covered above. Heavy promotion in the email is another thing you control.

### 5. The email was never sent

Sometimes the problem is on the shop's side. A notification was turned off, a template has an error, or the checkout connected to the wrong email setting. Check your platform's notification settings and place a test order.

## How to fix order confirmation emails that do not arrive

| Problem | How you notice it | Fix |
|---|---|---|
| Typo in the address | Bounce messages, or customers who say they got nothing | Verify the address on the checkout form before the order is placed |
| Domain not authenticated | Your sender address is rewritten to another domain, or emails land in spam | Add SPF, DKIM and DMARC records to your domain |
| Free email sender | The platform rewrites your sender address | Send from an address on your own domain |
| Spam filter | The email is in the customer's spam folder | Keep the email plain and about the order. Ask the customer to mark it as not spam. |
| Email not sent | No copy in your platform's sent log | Check the notification settings and place a test order |

### What to tell a customer who cannot find the email

1. **Search for the order number or the shop name** in your mailbox.
2. **Check the spam or junk folder.**
3. **In Gmail, mark it as not spam.** Open **Spam** on the left (under **More**), check the box next to the email, and click **Not spam**. This comes from Google's [spam help page](https://support.google.com/mail/answer/1366858?hl=en).
4. **In Outlook.com, mark it as not junk.** Open the **Junk Email** folder, select the email and choose **It's not junk**. Microsoft explains this in its [junk mail help page](https://support.microsoft.com/en-us/outlook/mail-goes-to-the-junk-folder-by-mistake).
5. **Check the address on the order.** If the email is nowhere, the address may have a typo. The shop can correct it and send the confirmation again.

## Verify the email address at checkout

Most fixes above happen after the order. The typo problem can be stopped before the order is placed.

Email verification checks an address before you rely on it. When the customer types their address, a verification check runs in the background. If the domain does not exist or the mailbox does not exist, the form asks the customer to check the address. They fix it on the spot, and the confirmation goes to the right inbox.

Giggal.ai's [email validation API](/email-validation-api) does this check. It checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. It does this without sending an email. You can try one address by hand with the free [email checker](/email-checker), with no sign-up.

Verification will not catch every case. If a customer types a real address that belongs to someone else, the address passes. That is why the order confirmation should show the delivery address and a way to contact you.

## Questions people ask

### What is an order confirmation?

It is the message a shop sends to confirm it received your order. It usually arrives by email, right after you pay, and lists what you bought and what you paid.

### Is an order confirmation email the same as a receipt?

Often, yes. Many shops include the payment details, so the order confirmation also works as a receipt. Some shops send a separate payment receipt.

### Does CAN-SPAM apply to order confirmation emails?

Only in part. Under CAN-SPAM, an order confirmation is a transactional email, so it is exempt from most of the rules. It must not contain false or misleading routing information. Laws in other countries can differ.

### How fast should an order confirmation email arrive?

Right after the order is placed. Platforms send it automatically when the order is created. If it takes much longer, check your sending setup.

### Why did I not receive my order confirmation email?

Check your spam folder first. Then check the address you used at checkout for a typo. If both are fine, contact the shop with your order number or the card payment date.
