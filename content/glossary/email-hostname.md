---
title: Email host name
seoTitle: "Host Name for Email: Mail Server Names Explained"
description: What a host name for email is, the IMAP, POP and SMTP host names for Gmail, Outlook.com, Yahoo and iCloud, plus MX and EHLO host names and how to find yours.
slug: email-hostname
date: 2026-12-01
updated: 2026-12-01
keyword: host name for email
short: A host name for email is the name of a mail server, such as imap.gmail.com or smtp.mail.yahoo.com. Your email app uses it to find the server that stores your mail and the server that sends it.
related: mx-record, ptr-record, smtp, spf, ip-reputation, web-based-email
cta: Check that an address can receive mail before you send to it
---

## What is a host name for email?

A host name for email is the name of a mail server, such as imap.gmail.com or smtp.mail.yahoo.com. Your email app uses it to find the server that stores your mail and the server that sends it.

A host is any computer connected to the internet. A host name is the readable name of that computer. Computers find each other by IP address, a number such as 203.0.113.25. The host name is easier for people to type. DNS, the internet's public directory, turns the host name into the IP address.

A host name is not your email address. Your address, such as sara@yahoo.com, says which mailbox is yours. The host name says which server to connect to. An email app needs both.

## A simple example

1. **Sara installs a new email app.** She wants to read her Yahoo Mail in it.
2. **The app asks for server settings.** It shows a field for the incoming mail server and one for the outgoing mail server.
3. **She checks Yahoo's help page.** It lists `imap.mail.yahoo.com` for incoming mail and `smtp.mail.yahoo.com` for outgoing mail.
4. **She types both host names.** She also enters the port numbers and her sign-in details from the same page.
5. **The app connects.** It asks DNS for the IP address of each host name, then connects to those servers.
6. **Her mail appears.** If she had typed `imap.yahoo.com` instead, the app would show a "cannot connect" or "server not found" error.

## Host name vs domain name

The two look similar, and the difference matters.

- **A domain name** is a name you register, such as gmail.com or shop.example. It is the part of an email address after the @.
- **A host name** names one computer, or one service, inside a domain. `smtp.gmail.com` is a host name inside the gmail.com domain.

The full form of a host name, with every part down to the top-level domain, is called a fully qualified domain name, or FQDN. `mail.shop.example` is an FQDN. `mail` on its own is not. Email standards require the full form. [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321), the standard for sending email, says only "resolvable, fully-qualified domain names" are permitted in email.

### What a valid host name looks like

The rules come from the DNS standards, [RFC 1035](https://www.rfc-editor.org/rfc/rfc1035) and [RFC 1123](https://www.rfc-editor.org/rfc/rfc1123).

- Each part between the dots is called a label. A label can be up to 63 characters.
- The whole name can be up to 255 characters.
- Host names use letters, digits and hyphens. RFC 1123 allows a label to start with a digit.

## The four host names in every email

One email touches several host names on its way. Most people only ever type the first one and the last one.

1. **Outgoing mail server (SMTP).** Your email app hands the email to this server. SMTP is the protocol, or set of rules, that sends email between servers. Example: `smtp.gmail.com`.
2. **MX host name.** Your server looks up where the recipient's domain accepts mail. The answer is a host name in the domain's MX record. Example: `mx01.mail.icloud.com`.
3. **EHLO host name.** When your server connects, it introduces itself with its own host name. The receiving server can check that name.
4. **Incoming mail server (IMAP or POP).** The recipient's email app downloads the email from this server. Example: `imap.mail.me.com`.

![Four steps showing the host names one email passes through: the SMTP host name, the MX host name, the EHLO host name and the IMAP host name](/blog/fig-email-hostname-path.webp)

## Incoming and outgoing mail server host names

These are the host names you type when you add an email account to an app such as Outlook, Apple Mail or Thunderbird.

- **IMAP** keeps your mail on the server and syncs it to every device. Reading an email on your phone marks it read on your laptop too.
- **POP** (POP3) downloads mail to one device. Your other devices may not see it.
- **SMTP** is used for sending. It is always a separate host name setting.

### Mail server settings for Gmail, Outlook.com, Yahoo and iCloud

These settings come from each provider's own help page, checked on 1 December 2026.

| Provider | IMAP server | POP server | SMTP server | Sign-in note |
|---|---|---|---|---|
| Gmail | `imap.gmail.com`, port 993, SSL | `pop.gmail.com`, port 995, SSL | `smtp.gmail.com`, port 465 (SSL) or 587 (TLS) | Google suggests the app's "Sign in with Google" option |
| Outlook.com | `outlook.office365.com`, port 993, SSL/TLS | `outlook.office365.com`, port 995, SSL/TLS | `smtp-mail.outlook.com`, port 587, STARTTLS | Requires Modern Auth (OAuth2). POP and IMAP are off by default |
| Yahoo Mail | `imap.mail.yahoo.com`, port 993, SSL | `pop.mail.yahoo.com`, port 995, SSL | `smtp.mail.yahoo.com`, port 465 or 587, SSL | Username is your full address. Use an app password |
| iCloud Mail | `imap.mail.me.com`, port 993, SSL | Not supported | `smtp.mail.me.com`, port 587, SSL or TLS | Use an app-specific password |

Sources: [Google Workspace Admin Help](https://knowledge.workspace.google.com/admin/sync/set-up-gmail-with-a-third-party-email-client?hl=en), [Gmail Help on POP](https://support.google.com/mail/answer/7104828?hl=en) and [Gmail Help on other email apps](https://support.google.com/mail/answer/7126229?hl=en), [Microsoft Support](https://support.microsoft.com/en-us/office/pop-imap-and-smtp-settings-for-outlook-com-d088b986-291d-42b8-9564-9c414e2aa040), Yahoo Help for [IMAP](https://help.yahoo.com/kb/SLN4075.html) and [POP](https://help.yahoo.com/kb/SLN4724.html), and [Apple Support](https://support.apple.com/en-us/102525).

A port is a number that tells the server which service you want to reach. The same host name can offer different services on different ports. SSL, TLS and STARTTLS are ways of encrypting the connection, so nobody in between can read your password or your mail.

A few details from the same pages:

- **Gmail:** "IMAP access is always turned on in Gmail." Google removed the Enable IMAP and Disable IMAP options in January 2025.
- **Outlook.com:** to turn on POP, go to **Settings**, then **Mail**, then **Forwarding and IMAP**. Under "POP and IMAP", turn on **Let devices and apps use POP**, then select **Save**.
- **Sign-in methods:** Outlook.com requires Modern Auth, also called OAuth2. With it, the app opens Microsoft's own sign-in page and does not store your password. Yahoo and iCloud ask for an app password instead. An app password is a separate password that the provider creates for one email app.
- **iCloud:** for IMAP, the username is the part of your address before the @. If that fails, Apple says to try the full address. For SMTP, use the full address.

![Microsoft Support page titled POP, IMAP, and SMTP settings for Outlook.com, with a note that POP and IMAP access is disabled by default](/blog/shots/email-hostname-outlook-settings-help.webp)
Screenshot of support.microsoft.com, taken 1 December 2026.

![Table of IMAP, POP and SMTP host names for Gmail, Outlook.com, Yahoo Mail and iCloud Mail](/blog/fig-email-hostname-settings.webp)

### Host names for a company or custom domain

If your address is at your own domain, such as ana@shop.example, the host names depend on who hosts your mail. Some web hosts use names such as `mail.shop.example`, but others do not. The correct values are in your host's help pages or in your hosting control panel. Do not guess them.

## The MX host name

An [MX record](/glossary/mx-record) is a DNS setting that names the servers that accept email for a domain. MX stands for mail exchanger. Each MX record holds a host name and a priority number. Lower numbers are tried first.

Here is what four large providers published when we looked them up with the `dig` command on 1 December 2026. The output is simplified.

```
gmail.com    5 gmail-smtp-in.l.google.com.
             10 alt1.gmail-smtp-in.l.google.com.
outlook.com  5 outlook-com.olc.protection.outlook.com.
yahoo.com    1 mta5.am0.yahoodns.net.
icloud.com   10 mx01.mail.icloud.com.
             10 mx02.mail.icloud.com.
```

Gmail lists five MX host names and Yahoo three. Only some are shown here. Notice that the MX host names are not the same as the IMAP or SMTP host names. They are for servers talking to servers, not for your email app.

The standards set three rules for MX host names:

- **It must be a host name, not an IP address.** The MX record points to a name, and that name has its own address record.
- **It must not be an alias.** [RFC 2181](https://www.rfc-editor.org/rfc/rfc2181), section 10.3, says the MX value "must not be an alias", which means no CNAME record. A CNAME is a DNS record that points one name to another name.
- **No MX record means the domain itself is used.** RFC 5321, section 5.1, says that if a domain has no MX records, mail goes to the domain's own address record. This is called an implicit MX.

You can see any domain's MX host names with our [MX lookup](/mx-lookup) tool.

## The HELO and EHLO host name

When one mail server connects to another, the first thing it sends is a greeting command: `EHLO`, or the older `HELO`. After the command comes the sending server's host name.

```
EHLO mail.shop.example
```

RFC 5321, section 4.1.1.1, says this argument "contains the fully-qualified domain name of the SMTP client". In simple words, the sending server should give its full, real host name. If it has none, it should send its IP address in square brackets instead.

You can see the EHLO host name in the header of an email you receive. The receiving server writes it into a `Received:` line. Here is an example with example values:

```
Received: from mail.shop.example (mail.shop.example [203.0.113.25])
        by mx.supplier.example with ESMTPS id 4f1c2a
        for <orders@supplier.example>; Tue, 1 Dec 2026 10:02:11 +0000
```

The first name is the EHLO host name. The name inside the parentheses is what the receiving server found by looking up the IP address, which is shown in square brackets. Here the two names match. The exact layout differs between mail servers.

### Why the EHLO host name matters: PTR and forward-confirmed reverse DNS

Receiving servers check whether the sending server is set up properly. The main check uses a [PTR record](/glossary/ptr-record). A PTR record is the reverse of a normal DNS record. It connects an IP address back to a host name.

Forward-confirmed reverse DNS, often shortened to FCrDNS, means the check works in both directions:

1. The receiving server takes the sender's IP address, `203.0.113.25`.
2. It looks up the PTR record and gets a host name, `mail.shop.example`.
3. It looks up that host name and gets an IP address back.
4. If that address is `203.0.113.25` again, the check passes.

Google requires this for mail sent to Gmail. Its [sender guidelines](https://support.google.com/a/answer/81126?hl=en) say the public IP address of a sending server "must have a corresponding PTR record that resolves to a hostname". The sending IP address must also match the IP address of that host name.

RFC 5321 does not let a server refuse email only because the EHLO name does not match the IP address. Section 4.1.4 says the server may check, but "MUST NOT refuse to accept a message on that basis". Servers can still use other checks, such as a missing PTR record or an EHLO name that is not a full host name. Many mail server programs offer these checks.

Postfix, a widely used mail server program, offers these checks as settings. They are described in the [Postfix configuration manual](https://www.postfix.org/postconf.5.html):

| Postfix setting | Rejects the connection when | Default reply code |
|---|---|---|
| `reject_invalid_helo_hostname` | The EHLO host name is malformed | 501 |
| `reject_non_fqdn_helo_hostname` | The EHLO host name is not a full host name | 504 |
| `reject_unknown_helo_hostname` | The EHLO host name has no DNS A or MX record | 450 |
| `reject_unknown_reverse_client_hostname` | The sending IP address has no PTR record | 450 |
| `reject_unknown_client_hostname` | The PTR and forward lookups fail or do not match | 450 |

If you run your own mail server, set three things so they agree: the EHLO host name, the PTR record for the sending IP address, and an A record for the host name. The PTR record is set by whoever owns the IP address, usually your hosting company or internet provider. A mismatch also affects your [IP reputation](/glossary/ip-reputation), because mail from that server is more likely to be filtered.

## How to find your email host name

Pick the method that matches what you need.

### For your email app (IMAP, POP, SMTP)

1. **Check your provider's help page.** Search for your provider's name plus "IMAP settings". The table above covers the four largest.
2. **Look in an app that already works.** If your mail works on one device, open its account settings. The incoming and outgoing server fields show the host names.
3. **Ask your email host or IT team.** For work and custom-domain accounts, they have the exact values.

### For a domain's MX host name

Use the MX lookup tool linked above, or run one of these commands:

```
dig mx shop.example +short
nslookup -type=mx shop.example
```

`dig` works on macOS and Linux. `nslookup` also works on Windows.

### For your sending server's EHLO host name and PTR record

1. Send an email from your server to a mailbox you can read.
2. Open the full header of the email that arrives.
3. Find the lowest `Received:` line that mentions your server. The name after "from" is the EHLO host name.
4. To check the PTR record, run `dig -x 203.0.113.25 +short` with your server's IP address.

## Common email host name errors

| What you see | Usual cause | What to do |
|---|---|---|
| "Cannot connect to server" or "Server not found" in your email app | The host name is misspelled, or the port is wrong | Copy the host name and port from your provider's help page |
| Outlook.com account will not connect by POP or IMAP | POP and IMAP are off by default, or the app does not support OAuth2 | Turn on POP in Outlook.com settings. Use an app that supports Modern Auth |
| iCloud account will not connect by POP | iCloud Mail does not support POP | Use IMAP with `imap.mail.me.com` |
| Password rejected even though it is correct | The provider needs an app password or "Sign in with Google" | Create an app password, or use the provider's sign-in button |
| `501 5.5.4` with "HELO/EHLO argument ... invalid" | Gmail rejected the sending server's EHLO host name | Set the EHLO name to a full, valid host name |
| `421 4.7.0` or `550 5.7.25` mentioning a PTR record | Gmail found no PTR record for the sending IP address | Ask your IP provider to add a PTR record that matches your EHLO host name |

The Gmail error texts come from Google's list of [Gmail SMTP errors](https://knowledge.workspace.google.com/admin/support/troubleshooting/gmail-smtp-errors-and-codes?hl=en).

## Email host names and email verification

Email verification uses the MX host name. To check whether an address can receive mail, a verification tool looks up the domain's MX records, then asks that server about the mailbox. No email is sent.

Our free [email checker](/email-checker) does this for one address at a time. It checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. If a domain has no working MX host name, its addresses cannot receive mail.

## Questions people ask

### What is the host name for my email?

It is the name of your mail server. For receiving, it is the IMAP or POP host name, such as `imap.gmail.com`. For sending, it is the SMTP host name, such as `smtp.gmail.com`.

### Is the host name the same as my email address?

No. Your email address names your mailbox. The host name names the server. For sara@yahoo.com, the incoming host name is `imap.mail.yahoo.com`.

### What is the host name for Gmail?

Gmail uses `imap.gmail.com` for IMAP, `pop.gmail.com` for POP and `smtp.gmail.com` for sending.

### Is the incoming and outgoing host name the same?

Sometimes. Outlook.com uses `outlook.office365.com` for IMAP and POP, but `smtp-mail.outlook.com` for sending. Most providers use different names for incoming and outgoing mail.

### What is a mail server host name in DNS?

It is usually the host name in the domain's MX record, such as `mx01.mail.icloud.com`. Other mail servers use it to deliver email to that domain.

### Does the host name affect deliverability?

The host name of your sending server does. Gmail requires a PTR record that resolves to a host name, and that host name must resolve back to the same IP address. Without this, Gmail can reject or delay your email.
