---
title: "Email to Webhook: How to Send Incoming Email to Your App, With Code"
seoTitle: "Email to Webhook: Setup Guide With Node.js Code"
description: "How to turn incoming email into a webhook call with Mailgun, Gmail API push, Microsoft Graph or Zapier. Setup steps, a sample payload and a Node.js endpoint."
slug: email-to-webhook
date: 2026-12-01
updated: 2026-12-01
keyword: email to webhook
image: /blog/covers/email-to-webhook.webp
imageAlt: "Email to webhook guide: four ways to send incoming email to an app, the 7-day Gmail watch limit, and Microsoft Graph's 3-second response limit"
---

Email to webhook means that each time an email arrives at an address, a service sends an HTTP request to a URL in your app. The request carries the email, or a notice about it. Your app then does something with it: it opens a support ticket, saves a lead, posts an alert or starts a workflow.

This guide is the practical part. It compares four ways to set it up, then walks through three of them step by step from each provider's documentation: a Mailgun route, Gmail API push notifications and a Microsoft Graph subscription. After that come a sample payload, a small Node.js endpoint that checks signatures, retry rules, security and testing.

If you are new to the idea of apps receiving email, start with [inbound email](/glossary/inbound-email). That page explains how incoming email reaches a server and what inbound parsing means. This page assumes you know that and want to build it.

## Four ways to turn email into a webhook call

![Four ways to turn incoming email into a webhook call: a parse service sends the whole email and needs no renewal, Gmail API push sends a notice and needs a watch call every 7 days, Microsoft Graph sends a notice and needs renewal before 10,080 minutes, Zapier needs a paid plan for the webhook step and emails under 10 MB](/blog/fig-email-to-webhook-options.webp)

| Option | How email reaches it | What your URL receives | Best for |
|---|---|---|---|
| Inbound parse service (Mailgun, SendGrid, Postmark) | An MX record on a subdomain, or a forwarding address | The whole parsed email | New addresses that exist only for your app, such as replies@ or tickets@ |
| Gmail API push | An existing Gmail or Google Workspace mailbox | A notice with a history ID. You fetch the email with the API. | Reacting to mail in a mailbox people already use |
| Microsoft Graph subscription | An existing Outlook or Microsoft 365 mailbox | A notice with the message ID. You fetch the email with the API. | The same, for Microsoft 365 |
| No-code tool (Zapier) | A forwarding address from the tool | The fields you choose to send | Small volumes and teams without developers |

The main split is between the first row and the next two. A parse service receives the email itself and posts all of it. Gmail and Microsoft Graph only tell you that something changed in a mailbox. Your app must then call their API to read the message. That second call needs an OAuth sign-in and API permissions. The [email integration](/glossary/email-integration) page explains those permissions and how to review them.

A fifth option is a script that checks a mailbox over IMAP every few minutes and posts new emails to your URL. It works with any provider. It is polling, though, not push, so emails arrive late by up to one polling interval.

## Option 1: a Mailgun route, step by step

Mailgun receives email for a domain and runs routes on it. A route is a rule with a filter, such as "the recipient is support@", and an action, such as "forward to this URL". The steps below come from Mailgun's documentation.

### Step 1: Pick a subdomain and point its MX record to Mailgun

Use a subdomain that exists only for your app, such as parse.example.com. An MX record is the DNS setting that tells other servers where to deliver email for a domain. If you change the MX record of your main domain, your staff's email goes to Mailgun instead of their inboxes. Mailgun's [FAQ](https://documentation.mailgun.com/docs/mailgun/faq/faqs) recommends a subdomain if you already receive email for your domain somewhere else.

Mailgun's [API overview](https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview) lists the receiving servers:

| Region | MX records |
|---|---|
| US | `mxa.mailgun.org` and `mxb.mailgun.org` |
| EU | `mxa.eu.mailgun.org` and `mxb.eu.mailgun.org` |

Mailgun's [domain verification page](https://documentation.mailgun.com/docs/mailgun/user-manual/domains/domains-verify) lists both records with priority 10. In a DNS zone, the result looks like this:

```dns
parse.example.com.   3600   IN   MX   10   mxa.mailgun.org.
parse.example.com.   3600   IN   MX   10   mxb.mailgun.org.
```

After you save the records, check them with an [MX lookup](/mx-lookup). DNS changes can take time to reach every server.

### Step 2: Create the route

In the Mailgun control panel, routes are under the **Receiving** tab. You can also create a route with the API. This example forwards every email sent to support@parse.example.com to your endpoint, then stops other routes from running:

```bash
curl -s --user 'api:YOUR_API_KEY' \
  https://api.mailgun.net/v3/routes \
  -F priority=10 \
  -F description='Support email to webhook' \
  -F expression='match_recipient("support@parse.example.com")' \
  -F action='forward("https://app.example.com/webhooks/inbound-email")' \
  -F action='stop()'
```

A lower priority number runs first. Use `api.eu.mailgun.net` if your account is in the EU region. Mailgun's [route filters page](https://documentation.mailgun.com/docs/mailgun/user-manual/receive-forward-store/route-filters) also documents `match_header()`, for example to match a subject line.

### Step 3: Choose the payload format with the URL

Mailgun picks the format from the end of your URL:

| Your URL ends in | Content type Mailgun sends |
|---|---|
| `json` | `application/json` |
| `mime` or `raw-mime` | `application/x-www-form-urlencoded`, with the raw email in `body-mime` |
| anything else | `application/x-www-form-urlencoded`, or `multipart/form-data` when the email has attachments |

![Mailgun documentation page Receiving Messages via HTTP through a forward() action, with the table of content types by destination URL and the signature and timestamp fields](/blog/shots/email-to-webhook-mailgun-receive-http.webp)
Screenshot of documentation.mailgun.com, taken 1 December 2026.

The endpoint later in this guide uses the default form format. With the JSON format, the signature values move into headers, and Mailgun says to use the whole request body in place of the token when you compute the signature.

### Step 4: Get your webhook signing key

Mailgun signs every route post. The key is in the control panel under **Settings**, **API Security**, **HTTP webhook signing key**. Mailgun's [securing webhooks page](https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/securing-webhooks) says it is not your API key and not a domain sending key. Store it as an environment variable on your server.

### SendGrid and Postmark in short

Two other parse services work the same way, with different screens:

- **SendGrid Inbound Parse.** Setup also uses an MX record on a subdomain, pointed to `mx.sendgrid.net`. For signatures, SendGrid's [parse security page](https://www.twilio.com/docs/sendgrid/for-developers/parsing-email/securing-your-parse-webhooks) describes a security policy you create with its API. Signed requests carry `X-Twilio-Email-Event-Webhook-Signature` and `X-Twilio-Email-Event-Webhook-Timestamp` headers, checked with an ECDSA public key.
- **Postmark Inbound.** No DNS change is needed, because Postmark gives each server its own inbound address. You enter your URL in the inbound stream's settings. Postmark's [webhooks overview](https://postmarkapp.com/developer/webhooks/webhooks-overview) says it does not support HMAC signatures. It supports basic authentication in the URL, such as `https://user:password@app.example.com/hook`, and publishes its webhook IP addresses for firewalls.

## Option 2: Gmail API push notifications, step by step

Gmail does not post the email to you. It posts a notice through Google Cloud Pub/Sub, a Google messaging service. Pub/Sub then calls your URL. The steps below follow Google's [Gmail push notifications guide](https://developers.google.com/workspace/gmail/api/guides/push).

![Google's Gmail API guide Configure push notifications with the Gmail API, with the steps for topic, subscription, publish rights, watch request and renewal](/blog/shots/email-to-webhook-gmail-push-guide.webp)
Screenshot of developers.google.com, taken 1 December 2026.

1. **Create a Pub/Sub topic** in your Google Cloud project, for example `projects/my-project/topics/gmail-inbox`.
2. **Grant publish rights** on that topic to `gmail-api-push@system.gserviceaccount.com`. Without this, Gmail cannot post to your topic.
3. **Create a push subscription** on the topic, with your endpoint URL. Turn on authentication. Pub/Sub then adds a signed token to each request, as described in Google's [push authentication page](https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions). You pick a service account and an audience value, and your endpoint checks both.
4. **Call watch** for each mailbox, with the user's OAuth token:

```http
POST https://www.googleapis.com/gmail/v1/users/me/watch
Content-Type: application/json

{
  "topicName": "projects/my-project/topics/gmail-inbox",
  "labelIds": ["INBOX"],
  "labelFilterBehavior": "INCLUDE"
}
```

5. **Save the historyId** from the response. It marks the mailbox state at the moment you started watching. The response also has an `expiration` time.
6. **Renew the watch.** Google says to call `watch` at least once every 7 days, or updates stop. It recommends once a day.
7. **Handle each notice.** The Pub/Sub request body has the Gmail data in `message.data`, encoded as base64url text. Decoded, it looks like `{"emailAddress": "user@example.com", "historyId": "9876543210"}`. Call `history.list` with your last saved history ID as `startHistoryId` to get the new messages. Then save the new history ID.

Two limits from Google's guide affect your design. Each watched mailbox gets at most one notice per second, and extra notices are dropped. Notices can also be delayed or dropped in rare cases. So run a `history.list` call on a schedule as a backup, for example when a mailbox has been quiet for a while.

## Option 3: a Microsoft Graph subscription, step by step

Microsoft Graph is Microsoft's API for Outlook and Microsoft 365 data. A subscription tells Graph to call your URL when a mailbox changes. The steps follow Microsoft's [webhooks guide](https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks).

1. **Get the permission.** Your app needs `Mail.Read` to subscribe to messages. Microsoft's [create subscription page](https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0) lists `Mail.ReadBasic` or `Mail.Read` for delegated access, and `Mail.Read` for application access.
2. **Create the subscription:**

```http
POST https://graph.microsoft.com/v1.0/subscriptions
Content-Type: application/json
Authorization: Bearer {access-token}

{
  "changeType": "created",
  "notificationUrl": "https://app.example.com/webhooks/graph",
  "resource": "me/mailFolders('Inbox')/messages",
  "expirationDateTime": "2026-12-07T09:00:00Z",
  "clientState": "a-long-random-secret"
}
```

3. **Answer the validation request.** Before Graph creates the subscription, it posts to your URL with a `validationToken` query parameter. Your endpoint must reply within 10 seconds with status `200`, content type `text/plain`, and the decoded token as the body. If it does not, Graph does not create the subscription.

![Microsoft Learn page Receive change notifications through webhooks, showing the clientState note and the notificationUrl validation section](/blog/shots/email-to-webhook-graph-webhooks-docs.webp)
Screenshot of learn.microsoft.com, taken 1 December 2026.

4. **Check clientState on every notice.** Each notice repeats the `clientState` you set. If it does not match, Microsoft says to treat the notice as not valid.
5. **Fetch the message.** The notice has the message ID in `resourceData.id`. Call `GET /me/messages/{id}` to read it.
6. **Renew before expiry.** Microsoft's [subscription resource page](https://learn.microsoft.com/en-us/graph/api/resources/subscription?view=graph-rest-1.0) sets the maximum for Outlook messages at 10,080 minutes, which is under seven days. Renew with `PATCH /subscriptions/{id}` and a new `expirationDateTime`.

Graph is strict about speed. Your endpoint must answer within 3 seconds. If it cannot finish the work in that time, Microsoft recommends saving the notice to a queue and returning `202 Accepted`. Graph marks endpoints as slow, and then as drop, when too many answers take too long. Dropped notices cannot be recovered.

## Option 4: a no-code tool

Zapier can do email to webhook without code. Its [Email by Zapier help page](https://help.zapier.com/hc/en-us/articles/8496293328141-Trigger-Zap-workflows-from-new-emails) gives these steps:

1. In the trigger step, pick **Email by Zapier**.
2. Under **Event**, choose **New Inbound Email**, then **Continue**.
3. Customize the address in the **Email address** field. It ends in @zapiermail.com.
4. Copy the address, send a test email to it, and click **Test trigger**.

For the action, add **Webhooks by Zapier** with the POST method and your URL. Zapier's [send webhooks page](https://help.zapier.com/hc/en-us/articles/8496326446989-Send-webhooks-in-Zaps) shows this action as unavailable on the Free plan.

Zapier states its own limits. Emails to a @zapiermail.com address must be under 10 MB, attachments included. The email must have a sender address. Zapier also says it receives these emails through a third-party service, so a Zap may run with a delay. For time-sensitive email, it suggests IMAP by Zapier or an email account you connect yourself.

## A sample payload

Here is an example of what your endpoint gets from a Mailgun route in the default form format. The field names come from Mailgun's documentation. The values are made up, and the body is shown decoded for reading.

```text
timestamp       = 1764583200
token           = 6f1c0e8b2a9d4c7e1f3a5b8d0c2e4f6a8b1d3c5e7f9a0b2c4d
signature       = 3b0f6c1e...  (64 hex characters)
sender          = lena@customer.example
from            = Lena Ortiz <lena@customer.example>
recipient       = support@parse.example.com
subject         = Order 10442 has not arrived
body-plain      = Hi, my parcel has not arrived. Order 10442.
stripped-text   = Hi, my parcel has not arrived. Order 10442.
message-headers = [["Message-Id","<CA+abc123@mail.customer.example>"],["Subject","Order 10442 has not arrived"], ...]
```

A few fields need care:

- **`sender` and `from` can differ.** `sender` is the address from the SMTP envelope. `from` is the From line the person sees. Forwarded mail and mailing lists often have different values.
- **`stripped-text`** is the reply without the quoted earlier messages. It is absent if Mailgun could not parse the body.
- **`message-headers`** is a JSON string. The `Message-Id` header is a good key for spotting duplicates.

## A small receiving endpoint in Node.js

![What happens to one email from inbox to app: the email arrives through the subdomain's MX record, a Mailgun route matches and forwards it, the endpoint checks the HMAC-SHA256 signature, answers 200 after saving to a queue, and a worker processes it and skips duplicates](/blog/fig-email-to-webhook-flow.webp)

This endpoint uses Express, a common Node.js web framework, and multer, which reads form posts that include files. It checks Mailgun's signature, rejects replays, saves the email to a queue and answers at once. Install the packages with `npm install express multer`.

```javascript
// server.js (Node.js 18 or newer)
import express from 'express'
import multer from 'multer'
import crypto from 'node:crypto'

const app = express()
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } })

const SIGNING_KEY = process.env.MAILGUN_WEBHOOK_SIGNING_KEY
const MAX_AGE_SECONDS = 15 * 60
const seenTokens = new Map() // use Redis or your database in production

function isFromMailgun({ timestamp, token, signature }) {
  if (!timestamp || !token || !signature) return false

  // Reject old requests. Mailgun warns that delays happen, so keep the window wide.
  const age = Math.abs(Date.now() / 1000 - Number(timestamp))
  if (!Number.isFinite(age) || age > MAX_AGE_SECONDS) return false

  // Reject a token we have already accepted (a replayed request).
  if (seenTokens.has(token)) return false

  // HMAC-SHA256 of timestamp + token, keyed with the signing key, as hex.
  const expected = crypto.createHmac('sha256', SIGNING_KEY).update(timestamp + token).digest('hex')
  const a = Buffer.from(expected, 'hex')
  const b = Buffer.from(String(signature), 'hex')
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false

  seenTokens.set(token, Date.now())
  return true
}

function headerValue(headersJson, name) {
  try {
    const pair = JSON.parse(headersJson).find(([key]) => key.toLowerCase() === name.toLowerCase())
    return pair ? pair[1] : null
  } catch {
    return null
  }
}

async function enqueue(job) {
  // Save the job to your queue or database. A worker processes it later.
  console.log('queued', job)
}

app.post(
  '/webhooks/inbound-email',
  express.urlencoded({ extended: false, limit: '30mb' }),
  upload.any(),
  async (req, res) => {
    if (!isFromMailgun(req.body)) {
      return res.status(401).send('invalid signature')
    }

    await enqueue({
      messageId: headerValue(req.body['message-headers'], 'Message-Id'),
      envelopeSender: req.body.sender,
      from: req.body.from,
      recipient: req.body.recipient,
      subject: req.body.subject,
      text: req.body['stripped-text'] || req.body['body-plain'],
      attachments: (req.files || []).map((f) => ({ name: f.originalname, type: f.mimetype, size: f.size })),
    })

    res.status(200).send('ok')
  }
)

app.listen(8080, () => console.log('Listening on port 8080'))
```

Why it is built this way:

- **`401` on a bad signature, not `406`.** Mailgun treats `406` as "rejected, do not retry". A real email with a bad signature usually means a wrong key on your side. With `401`, Mailgun retries for up to 8 hours, which gives you time to fix the key.
- **`timingSafeEqual`** compares the two signatures in constant time, so an attacker cannot guess the signature byte by byte from response times.
- **Save first, work later.** The endpoint only queues the email. Slow work, such as calling other APIs, happens in a worker. That keeps the response fast for every provider.
- **The token cache** follows Mailgun's suggestion to refuse a token it has seen before. Keep it in shared storage if you run more than one server.

### Endpoints for Microsoft Graph and Gmail

Add these routes to the same app. The Graph route answers the validation request and checks `clientState`. The Gmail route checks the token that Pub/Sub adds when you turn on push authentication. It uses Google's `google-auth-library` package.

```javascript
import { OAuth2Client } from 'google-auth-library'
const googleAuth = new OAuth2Client()

// Microsoft Graph
app.post('/webhooks/graph', express.json(), async (req, res) => {
  if (req.query.validationToken) {
    // Validation request: echo the decoded token as plain text within 10 seconds.
    return res.status(200).type('text/plain').send(String(req.query.validationToken))
  }
  for (const notice of req.body.value ?? []) {
    if (notice.clientState !== process.env.GRAPH_CLIENT_STATE) continue
    await enqueue({ source: 'graph', messageId: notice.resourceData?.id })
  }
  res.sendStatus(202) // within 3 seconds
})

// Gmail through a Pub/Sub push subscription
app.post('/webhooks/gmail', express.json(), async (req, res) => {
  try {
    const idToken = (req.get('authorization') || '').replace(/^Bearer /, '')
    const ticket = await googleAuth.verifyIdToken({ idToken, audience: process.env.PUBSUB_AUDIENCE })
    const claims = ticket.getPayload()
    if (claims.email !== process.env.PUBSUB_SERVICE_ACCOUNT || !claims.email_verified) {
      return res.sendStatus(403)
    }
  } catch {
    return res.sendStatus(401)
  }
  const data = JSON.parse(Buffer.from(req.body.message.data, 'base64').toString('utf8'))
  await enqueue({ source: 'gmail', historyId: data.historyId, mailbox: data.emailAddress })
  res.sendStatus(204) // Pub/Sub counts 102, 200, 201, 202 and 204 as success
})
```

The worker for these two routes then calls the Gmail or Graph API to read the actual message.

## Retries and duplicate emails

Every provider retries when your endpoint fails. So the same email can reach you twice: once in a request that timed out but still worked, and again in the retry. Plan for it.

![Retry rules when your endpoint fails: Mailgun retries for 8 hours and a 406 stops it, Postmark retries 10 times and a 403 stops it, SendGrid retries on 5xx and drops after 3 days, Microsoft Graph retries for up to 4 hours, Pub/Sub resends on any code other than 102, 200, 201, 202 or 204](/blog/fig-email-to-webhook-retries.webp)

| Provider | Answer that means success | What happens on failure |
|---|---|---|
| Mailgun routes | `200`. `406` rejects with no retry. | Retries after 10 min, 15 min, 30 min, 1 h, 2 h and 4 h. Stops after 8 hours. |
| Postmark inbound | `200`. `403` stops retries. | Up to 10 retries, from 1 minute to 6 hours apart. Then an Inbound Error in the account. |
| SendGrid Inbound Parse | A code starting with 2 | Retries on codes starting with 5. Drops the email after 3 days. |
| Microsoft Graph | A code starting with 2, within 3 seconds | Retries for up to 4 hours. Slow endpoints get delayed or dropped notices. |
| Gmail through Pub/Sub | `102`, `200`, `201`, `202` or `204` | Pub/Sub sends the message again, with backoff. |

To handle duplicates:

1. Pick a unique key for each email. Use the `Message-Id` header for parse services, and the message ID that Graph or the Gmail API returns.
2. Store the key when the worker finishes.
3. Skip any job whose key you have already stored.

Also watch for failures you cannot see. Postmark shows failed inbound emails as Inbound Error. SendGrid drops emails after 3 days without notice. Log every request your endpoint rejects, so a wrong key or an expired subscription shows up quickly.

## Security for an email webhook

Anyone can send email to your inbound address. Anyone can also send an HTTP request to your webhook URL. Check both.

- **Use HTTPS.** Microsoft Graph requires it for the notification URL. Postmark strongly recommends it.
- **Check that the request came from the provider.** Use the method each one offers: Mailgun's HMAC signature, SendGrid's signature policy, Postmark's basic authentication, Graph's `clientState`, or the Pub/Sub token.
- **Check signatures on the raw request.** SendGrid warns that some frameworks change the body before your code sees it, which breaks the signature check.
- **Keep secrets out of code.** Store signing keys, client states and passwords as environment variables, and rotate them if they leak.
- **Treat the email content as untrusted.** The From line can be faked. Read the SPF and DKIM results in the headers before you trust the sender. An [email header analyzer](/email-header-analyzer) shows what those results mean on a real email.
- **Do not let an email trigger a sensitive action alone.** An email should never reset a password, approve a payment or change account settings without a second check.
- **Limit size and scan files.** Set a maximum body size, as in the code above. Scan attachments for malware before anyone opens them.

## How to test an email to webhook setup

Test in this order, from the inside out:

1. **Run the endpoint locally** and send it a signed request yourself. This command builds a Mailgun-style request with a valid signature:

```bash
KEY='your-webhook-signing-key'
TS=$(date +%s)
TOKEN=$(openssl rand -hex 25)
SIG=$(printf '%s%s' "$TS" "$TOKEN" | openssl dgst -sha256 -hmac "$KEY" | sed 's/^.*= //')

curl -i http://localhost:8080/webhooks/inbound-email \
  --data-urlencode "timestamp=$TS" \
  --data-urlencode "token=$TOKEN" \
  --data-urlencode "signature=$SIG" \
  --data-urlencode "sender=test@example.com" \
  --data-urlencode "recipient=support@parse.example.com" \
  --data-urlencode "subject=Test email" \
  --data-urlencode "body-plain=Hello" \
  --data-urlencode 'message-headers=[["Message-Id","<test-1@example.com>"]]'
```

2. **Run the same curl command again**, with the same values. It should get `401`, because the token was already used.
3. **Change one character of the signature.** The request should get `401`.
4. **Expose the endpoint to the internet.** Providers can only call a public URL. Deploy to a test server, or use a tunnel tool that gives your local port a public HTTPS address.
5. **Send a real email** from your own mailbox to the inbound address. SendGrid's setup guide says not to use `abuse`, `postmaster` or `unsubscribe` as the part before the @ when you test.
6. **Test the failure path.** Make the endpoint return `500` for a few minutes. Check that the provider retries, and that your worker skips the duplicate.
7. **For Graph and Gmail, test renewal.** Create a subscription or watch with a short expiry, and check that your renewal job runs before it ends.

## Email to webhook and email verification

A common use of email to webhook is lead capture. An email arrives at leads@ or a form sends a notice by email, and the webhook adds the sender to a CRM. The address in that email may be mistyped, a throwaway address, or a domain that no longer receives mail.

Your worker can check the address before it creates the contact. An [email validation API](/email-validation-api) call fits after the webhook step. Giggal.ai checks syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists, without sending an email. It costs $9.90 per 10,000 emails, pay as you go, and new accounts get 1,000 free credits with no card.

## Questions people ask about email to webhook

### What is an email to webhook service?

It is a service that receives email for an address and sends each email to your URL as an HTTP request. Mailgun, SendGrid and Postmark offer it as inbound parsing. Zapier offers it without code.

### Can I send Gmail emails to a webhook?

Yes. The Gmail API sends push notifications through Google Cloud Pub/Sub to your URL. The notice only says the mailbox changed, so your app then reads the new messages with the API. You must call `watch` at least every 7 days.

### Can Outlook send incoming email to a webhook?

Yes, through a Microsoft Graph subscription on the mailbox's messages. Your URL must pass a validation request first. The subscription lasts under seven days for Outlook messages, so your app must renew it.

### Do I need my own server to receive email webhooks?

You need a public HTTPS URL that can answer requests. That can be a server, a serverless function or a no-code tool. You do not need your own mail server, because the provider receives the email.

### Why does my email webhook receive the same email twice?

Providers retry when they do not get a success answer in time. If your endpoint did the work but answered late, the retry brings the same email again. Store each email's Message-Id and skip ones you have already processed.

### How do I verify that a webhook request is real?

Use the method your provider documents. Mailgun signs each post with HMAC-SHA256 of the timestamp and token. SendGrid offers ECDSA signatures. Microsoft Graph repeats your `clientState`. Pub/Sub can send a signed token you check against your audience and service account.
