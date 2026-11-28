---
title: Valid email address
seoTitle: "Valid Email Address: Rules, Examples and Checks"
description: What a valid email address is, in two senses. The format rules from RFC 5321 and RFC 5322, examples, and how to check that an address can receive mail.
slug: valid-email
date: 2026-11-29
updated: 2026-11-29
keyword: valid email address
short: A valid email address is written in the correct format, with a local part, an @ sign and a domain. In everyday use it also means an address that can receive mail, because its domain and mailbox exist.
related: mx-record, catch-all-email, hard-bounce, smtp, burner-email, email-alias
cta: Check whether an address can receive mail before you send
---

## What is a valid email address?

A valid email address is an address written in the correct format: a local part, an @ sign and a domain. In everyday use, "valid" also means that the address can receive mail.

These are two different tests. The first one only looks at the text. The second one asks the internet whether the address works. People and tools use the same word for both, which causes a lot of confusion.

A few words first. A **domain** is the part of an address after the @, such as gmail.com. A **mailbox** is the account that stores the email for one address. A **mail server** is the computer that receives email for a domain.

## A simple example

Take three addresses:

1. **jane.doe@gmail.com.** The format is correct. Gmail's domain has mail servers. If Jane has an account, the address can receive mail. It is valid in both senses.
2. **jane.doe@gmial.com.** The format is also correct. But "gmial" is a typo. The address passes a format check and still fails the second test.
3. **jane.doe@@gmail.com.** This has two @ signs. It fails the format check, so there is no point checking anything else.

The second address is the common problem. It looks fine to a person and to a simple form check. Only a check of the domain and mailbox finds it.

## The two meanings of "valid email"

| Meaning | What it checks | Who uses it | Example that fails |
|---|---|---|---|
| Valid format (syntax) | The text follows the email standards | Web forms, code, regex patterns | `jane@@gmail.com` |
| Can receive mail (deliverable) | The domain exists, it accepts mail, and the mailbox exists | Email verifiers, mail servers | `jane.doe@gmial.com` |

When a sign-up form says "please enter a valid email address", it usually means the first sense. When an email verification tool marks an address "valid", it means the second sense.

## The format rules: what makes an address correctly written

The rules come from two RFCs. An RFC is a public technical document that sets an internet standard. RFC 5322 defines how an address is written. RFC 5321 defines how mail servers send email, and it sets the length limits.

### The three parts

RFC 5322 describes an address as `local-part "@" domain` ([RFC 5322, section 3.4.1](https://www.rfc-editor.org/rfc/rfc5322#section-3.4.1)).

- **Local part.** Everything before the @. It names the mailbox, for example "jane.doe".
- **The @ sign.** It separates the two parts. An unquoted address has exactly one.
- **Domain.** Everything after the @. It names the domain that receives the mail, for example "gmail.com".

### Characters allowed in the local part

The standard allows more characters than most people expect. In an unquoted local part you can use:

- the letters a to z and A to Z
- the digits 0 to 9
- these symbols: ! # $ % & ' * + - / = ? ^ _ { | } ~ and the backtick
- dots, with limits

The list comes from the "atext" rule in [RFC 5322, section 3.2.3](https://www.rfc-editor.org/rfc/rfc5322#section-3.2.3). The "dot-atom" rule in the same section sets the dot limits. A dot cannot be the first character, the last character, or next to another dot.

The local part can also be a quoted string, such as `"jane doe"@example.com`. Inside quotes, spaces and most other characters are allowed. The standard says the unquoted form should be used whenever it is possible. Many websites reject quoted addresses, even though they are correct.

Some providers are stricter than the standard. Gmail sign-up only allows letters, numbers and periods in a new username, and 6 to 30 characters ([Google](https://support.google.com/mail/answer/9211434)). That is a rule for creating Gmail accounts, not a rule for email in general.

### Rules for the domain

The domain follows DNS rules. DNS is the internet's address book. It turns names like gmail.com into the technical records that computers use.

- Each part of the domain between dots is called a label. A label can use letters, digits and hyphens, and nothing else. So an underscore is not allowed. A label cannot start or end with a hyphen ([RFC 5321, section 4.1.2](https://www.rfc-editor.org/rfc/rfc5321#section-4.1.2)).
- Each label can be up to 63 characters long.
- Capital letters make no difference. GMAIL.COM and gmail.com are the same domain. There is more about letter case before the @ in [are email addresses case sensitive?](/blog/are-email-addresses-case-sensitive)

The standard also allows an IP address in square brackets as the domain, such as `jane@[192.0.2.10]`. An IP address is the number that identifies one computer on the internet. You will almost never see this form in real use.

### Length limits

| Part | Maximum length | Source |
|---|---|---|
| Local part (before the @) | 64 characters | RFC 5321, section 4.5.3.1.1 |
| Domain (after the @) | 255 characters | RFC 5321, section 4.5.3.1.2 |
| One label of the domain | 63 characters | RFC 1035, section 2.3.4 |
| Whole address | 254 characters | RFC 3696, erratum 1690 |

The limits are in [RFC 5321, section 4.5.3.1](https://www.rfc-editor.org/rfc/rfc5321#section-4.5.3.1). The standard counts octets, which are bytes. For plain English letters, one character is one octet.

Why 254 and not 64 plus 255? RFC 5321 limits the full "path" a server handles to 256 octets. That path includes two angle brackets around the address, like `<jane@example.com>`. Take those two away and 254 are left for the address itself.

You may still see 320 in older guides. RFC 3696 first gave that total, by adding 64 and 255. Erratum 1003 added the 256-octet path limit. Then [erratum 1690](https://www.rfc-editor.org/errata/eid1690) corrected the limit for the address itself to 254. An erratum is a published correction to an RFC.

### Addresses in other alphabets

Since RFC 6531, an address can use characters from other scripts, such as Arabic, Chinese or Hindi ([RFC 6531](https://www.rfc-editor.org/rfc/rfc6531)). These addresses are valid. Many older systems and forms still cannot handle them.

## Is the email address valid? Ten addresses checked both ways

This table shows both tests side by side. Each address uses a sample domain.

| Address | Correct format? | Can it receive mail? | Why |
|---|---|---|---|
| `jane.doe@gmail.com` | Yes | Yes, if the account exists | Standard format on a domain with mail servers |
| `jane+receipts@gmail.com` | Yes | Yes, if jane exists | The plus sign is allowed. Gmail delivers it to jane@gmail.com |
| `"jane doe"@example.org` | Yes | Depends on the server | Quoted local part. Many forms reject it |
| `jane@example.com` | Yes | No | example.com publishes a record that says it accepts no mail |
| `jane.doe@gmial.com` | Yes | Not to Jane | A typo in the domain sends mail somewhere else, or nowhere |
| `jane.doe@` | No | No | There is no domain |
| `jane..doe@gmail.com` | No | No | Two dots in a row |
| `jane doe@gmail.com` | No | No | A space outside quotes |
| `jane@mail_server.com` | No | No | Underscore in the domain |
| `jane@-gmail.com` | No | No | A domain label cannot start with a hyphen |

For more everyday examples, such as personal, business and role addresses, see our list of [email address examples](/blog/email-address-examples).

## The second meaning: an address that can receive mail

A correctly written address still has to pass three more checks before mail reaches a person.

### 1. The domain exists

The domain must be registered and exist in DNS. If you send to a domain that does not exist, your mail server cannot find anywhere to deliver it. The email bounces, which means it comes back as undelivered.

### 2. The domain accepts mail

A domain says where its mail goes with an [MX record](/glossary/mx-record). MX stands for mail exchanger. The record names the mail server for the domain.

There are three cases:

- **The domain has MX records.** Mail goes to the servers they name. This is the normal case.
- **The domain has no MX record.** RFC 5321 says mail then goes to the domain's own address record, as if there were an MX record pointing to it ([RFC 5321, section 5.1](https://www.rfc-editor.org/rfc/rfc5321#section-5.1)). Mail may still work.
- **The domain has a "null MX" record.** This is an MX record with the value `0 .`. It means the domain accepts no email at all ([RFC 7505](https://www.rfc-editor.org/rfc/rfc7505)). example.com uses one, which is why `jane@example.com` cannot receive mail.

### 3. The mailbox exists

The domain's mail server must have a mailbox for that local part. If it does not, the server rejects the email with a code such as `550 5.1.1`. This is called a hard bounce. A deleted work account is the most common cause.

Some domains accept mail for every possible address. These are catch-all domains. On a catch-all domain, the server's answer does not tell you whether the mailbox is real. Most verification tools label these addresses "risky" or "accept-all".

## Why correct syntax does not mean deliverable

A format check reads only the text. It never contacts the internet. So it cannot know:

- whether the domain is registered
- whether the domain accepts mail
- whether the mailbox was ever created, or was closed last year
- whether the person made a typo that still looks like a real address

This is why a pattern check in code is only the first step. Our guide to [email regex](/blog/email-regex) explains how to write that first check, and where it stops.

The reverse also happens. Some correct addresses fail a strict form check. A form that only accepts endings of two to four letters rejects real domains such as .photography. A form that blocks the plus sign rejects addresses like jane+receipts@gmail.com.

## How to check if an email address is valid, step by step

You can do most of this by hand. Use a real address you are allowed to check.

1. **Look at the shape.** There must be exactly one @ sign, with text on both sides.
2. **Check the local part.** Look for spaces, commas or two dots in a row. Check that it does not start or end with a dot.
3. **Check the domain spelling.** Read it letter by letter. Typos such as gmial.com, hotmial.com or gmail.con are common.
4. **Check the ending.** The top-level domain is the last part of the domain, such as .com, .org or .de. An address on the public internet must end in a real one. IANA publishes the full list ([IANA](https://data.iana.org/TLD/tlds-alpha-by-domain.txt)).
5. **Look up the MX record.** On a Mac or Linux computer, open Terminal and type `dig mx gmail.com`. On Windows, open Command Prompt and type `nslookup -type=mx gmail.com`. Or use our free [MX lookup](/mx-lookup). If you see no MX record, or only `0 .`, the domain cannot receive mail.
6. **Check the mailbox.** This step needs a tool. It connects to the domain's mail server and asks whether it accepts mail for that address, using the SMTP command `RCPT TO`. SMTP is the protocol mail servers use to pass email to each other.

Here is what step 5 looks like for a domain that accepts mail. This is the output for gmail.com on 29 November 2026:

```
$ dig mx gmail.com +short
5 gmail-smtp-in.l.google.com.
10 alt1.gmail-smtp-in.l.google.com.
20 alt2.gmail-smtp-in.l.google.com.
30 alt3.gmail-smtp-in.l.google.com.
40 alt4.gmail-smtp-in.l.google.com.
```

And for a domain that accepts no mail:

```
$ dig mx example.com +short
0 .
```

You could also send a test email and wait for a bounce. That works for one address. For a list, it means sending real email to every bad address and then sorting through every bounce notice.

![Table of the four checks that decide whether an email address is valid: syntax, domain, MX record and mailbox, with an example that fails each one](/blog/fig-valid-email-checks.webp)

## What "valid emails" means on a mailing list

When people talk about "valid emails" on a list, they mean addresses that will accept mail. Verification tools sort addresses into groups. The names differ between tools, but the groups are similar:

| Result | What it means | What to do |
|---|---|---|
| Valid or deliverable | The mailbox exists and accepts mail | Keep it |
| Invalid or undeliverable | Bad syntax, no such domain, or no such mailbox | Remove it |
| Risky or accept-all | The domain is catch-all, so the mailbox is not confirmed | Decide based on the source of the address |
| Unknown | The server did not give a clear answer, often because a security gateway sits in front of it | Check again later or with another method |
| Disposable | A temporary inbox that expires, also called a burner email | Usually remove it from marketing lists |

An address that is valid today can stop working later. People change jobs and close accounts. That is why lists need to be checked again before large sends.

## Valid email addresses and email verification

An email verifier runs the checks above for you: syntax, domain, MX records and the mailbox. It does this without sending an email.

The free [email checker](/email-checker) on Giggal.ai checks one address at a time and needs no sign-up. It checks the syntax, the domain's DNS and MX records, whether the domain is catch-all, and whether the mailbox exists. On catch-all addresses it returns a deliverable or undeliverable result, at 1 credit each. It also verifies addresses behind 15 secure email gateways, such as Proofpoint and Mimecast. For whole lists, pricing is $9.90 per 10,000 emails, pay as you go, and credits never expire.

## Questions people ask

### What is an example of a valid email address?

`jane.doe@gmail.com` is valid in both senses if the account exists. It has a local part, one @ sign and a domain that receives mail.

### Can a valid email address have numbers?

Yes. Digits are allowed anywhere in the local part and in the domain. `jane1990@example.org` is correctly written.

### Can an email address have a space?

Only inside quotation marks, such as `"jane doe"@example.org`. Without quotes, a space makes the address invalid. Most websites reject spaces in any form.

### Is an address with correct syntax always deliverable?

No. Syntax only checks the text. The domain may not exist, may accept no mail, or may have no mailbox with that name.

### Can a valid email address still bounce?

Yes. A mailbox that exists can still refuse mail. Common reasons are a full mailbox, a busy or broken mail server, or a block on the sender. A reply code that starts with 4 means the problem is temporary, and the sending server should try again ([RFC 5321, section 4.2.1](https://www.rfc-editor.org/rfc/rfc5321#section-4.2.1)). A temporary failure like this is called a soft bounce.

### Can an email address have an underscore or a hyphen?

Yes, before the @. Both are in the list of allowed characters for the local part, so `jane_doe@example.org` and `jane-doe@example.org` are correctly written. After the @, a hyphen is allowed inside a domain label, but an underscore is not.

### How do I know if an email address exists without sending an email?

Use an email verifier. It asks the receiving mail server whether it accepts mail for the address. No email is sent to the person.
