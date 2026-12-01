---
title: MJML
seoTitle: "MJML: What It Is, How It Works and How to Use It"
description: What MJML is, why it exists, how MJML code compiles into email HTML, how to install and run it, its main components, how it handles Outlook, and its limits.
slug: mjml
date: 2026-12-01
updated: 2026-12-01
keyword: mjml
short: MJML is a free, open-source markup language for building responsive HTML emails. You write short tags such as mj-section and mj-button, and the MJML engine turns them into the table-based HTML and inline CSS that email apps need.
related: html-email, email-rendering, email-testing, esp, dynamic-email
cta: Check that your list is valid before you send your MJML emails
---

## What is MJML?

MJML is a markup language for writing HTML emails. A markup language is a set of tags that describe content, like HTML itself. MJML has its own tags, and a program called the MJML engine turns them into normal HTML.

The [MJML website](https://mjml.io/) describes it as "an engine transpiling <mj-*>-style markup language into responsive email HTML with nested tables and inline CSS". A transpiler is a program that converts code from one language into another. Responsive means the email changes its layout to fit the screen, so it reads well on a phone and on a computer.

The [MJML FAQ](https://mjml.io/faq) says the name stands for Mailjet Markup Language. A team of developers at Mailjet, an email sending company, created it in early 2015. The code is on [GitHub](https://github.com/mjmlio/mjml) under the MIT license. The MIT license lets anyone use, change and ship the code, including in paid products.

As of 1 December 2026, the latest stable version on GitHub is 5.4.1, released on 10 September 2026. A test version of MJML 6 (6.0.0-alpha.1) was published on 9 October 2026.

## A simple example: MJML in, HTML out

Here is a short shipping email written in MJML. It has one line of text and one button.

```
<mjml>
  <mj-body>
    <mj-section>
      <mj-column>
        <mj-text font-size="20px" font-family="Arial">Your order has shipped</mj-text>
        <mj-button href="https://shop.example/track">Track your parcel</mj-button>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>
```

The shop and link are examples. This MJML is 281 characters long. Compiled with MJML version 5.4.1 on 1 December 2026, it becomes 4,838 characters of HTML. That is about 17 times longer.

Here is the part of that HTML that draws the button. Line breaks were added to fit the page. The rest of the file holds the page head, the CSS reset and the wrapper tables.

```
<td align="center" bgcolor="#414141" role="presentation"
    style="border:none;border-radius:3px;cursor:auto;mso-padding-alt:10px 25px;background:#414141;"
    valign="middle">
  <a href="https://shop.example/track"
     style="display:inline-block;background:#414141;color:#ffffff;
            font-family:Ubuntu, Helvetica, Arial, sans-serif;font-size:13px;
            font-weight:normal;line-height:120%;margin:0;text-decoration:none;
            text-transform:none;padding:10px 25px;mso-padding-alt:0px;
            border-radius:3px;"
     target="_blank"> Track your parcel </a>
</td>
```

Notice three things in the output:

- **The button is a table cell.** MJML built it from a `<table>` with a link inside, not from a CSS button. Tables are the layout tool that works in almost every email app.
- **All the styles are inline.** Each element carries its own `style` attribute. Some email apps remove CSS written in the head, but they keep inline styles.
- **MJML filled in defaults.** We did not set a color or a font for the button. MJML used its default dark gray (#414141), white text and the Ubuntu font with fallbacks. It also added a link to load Ubuntu from Google Fonts. Set your own values if you do not want these defaults.

![MJML online editor at mjml.io/try-it-live, with MJML code on the left and the rendered email preview on the right, version 5.4.1](/blog/shots/mjml-try-it-live-editor.webp)
Screenshot of mjml.io, taken 1 December 2026.

## Why MJML exists

Coding an [HTML email](/glossary/html-email) is harder than coding a web page. Web pages use modern CSS for layout. Many email apps do not support it.

Classic Outlook for Windows is the best-known case. It displays email with Microsoft Word's HTML engine, which ignores much of modern CSS. Gmail removes some CSS before it shows an email. Our page on [email rendering](/glossary/email-rendering) explains these differences in detail.

So email developers write layouts with nested HTML tables, put CSS inline on every element, and add special code that only Outlook reads. A two-column email can take hundreds of lines. One missing closing tag can break the whole layout in one app and not in another.

MJML takes over that work. You describe the layout with a few tags. The engine writes the tables, the inline styles and the Outlook code. The MJML FAQ says the output is "email responsive and compatible with most email clients".

## How MJML works

MJML runs in three steps.

1. **You write an `.mjml` file.** It starts with `<mjml>` and holds two parts: `<mj-head>` for settings and `<mj-body>` for the content.
2. **The engine checks the code.** It reports tags in the wrong place, such as a section inside a column. This is called validation.
3. **The engine writes HTML.** The result is a normal `.html` file. You send that file through your email platform. MJML is not needed after this step.

The reader never sees MJML. Email apps only receive the HTML. This means MJML adds no risk to delivery on its own. Your email is judged on the HTML, the sender and the content, as with any other email.

### How MJML makes an email responsive

The layout is built from sections and columns. A section is a horizontal row. A column is a block inside that row.

The [MJML documentation](https://documentation.mjml.io/) says columns are meant to "stack when viewed on a mobile device". On a wide screen they sit side by side. On a narrow screen each column takes the full width, one under the other.

In the compiled example above, the side-by-side rule sits inside a media query that starts at a screen width of 480 pixels. A media query is a CSS rule that applies only on some screen sizes. You can change this width with the `<mj-breakpoint>` tag. The default email width is 600 pixels, set on `<mj-body>`.

## How to install and run MJML

You can use MJML in four ways. Pick the one that matches how you work.

| Way to use MJML | What you need | Best for |
|---|---|---|
| Online editor at mjml.io/try-it-live | A web browser | Trying MJML, or one-off emails |
| Command line (CLI) | Node.js and npm | Developers who build emails as files |
| Node.js code | Node.js and npm | Apps that build emails while they run |
| Editor plugin | Visual Studio Code or Sublime Text | Writing MJML with a live preview |

Node.js is a program that runs JavaScript outside a browser. npm is the tool that installs JavaScript packages, and it comes with Node.js.

### The online editor

Go to [mjml.io/try-it-live](https://mjml.io/try-it-live). Type MJML on the left. The preview on the right updates as you type. Click **View HTML** to see the compiled code, then copy it. The top bar has a phone icon and a desktop icon to switch the preview size.

### Install MJML with npm

Open a terminal in your project folder and run:

```
npm install mjml
```

### Run MJML from the command line

These commands come from the MJML command line documentation on GitHub:

```
# Compile one file into an HTML file
mjml input.mjml -o output.html

# Print the HTML in the terminal instead of a file
mjml input.mjml -s

# Recompile every time you save the file
mjml -w input.mjml

# Check the code for errors without writing HTML
mjml --validate input.mjml

# Make the output smaller
mjml input.mjml -o output.html --config.minify true
```

If you installed MJML inside one project, put `npx` before each command, as in `npx mjml input.mjml -o output.html`. npx runs a package that is installed in the current project.

### Use MJML inside Node.js code

In MJML 5, the `mjml2html` function returns its result asynchronously, so the README example waits for it with `await`:

```
import mjml2html from 'mjml'

const { html, errors } = await mjml2html(mjmlString, { validationLevel: 'soft' })
```

The `validationLevel` option has three settings, according to the documentation:

- **`soft`** (default): checks the code, reports errors, and still writes the HTML.
- **`strict`**: stops and throws an error if the code is not valid.
- **`skip`**: does not check the code at all.

### Editor plugins and the MJML API

The README lists a [Visual Studio Code plugin](https://marketplace.visualstudio.com/items?itemName=mjmlio.vscode-mjml), which includes MJML, and a Sublime Text plugin, which needs MJML installed separately. The [community page](https://mjml.io/community) lists more tools made by other developers. Examples are a Vim plugin, a Webpack plugin, and packages for Rails, Django and Ruby.

MJML also offers an [API](https://mjml.io/api). An API lets another program send MJML to MJML's servers and get HTML back. The page says it is free to use. You request access with your email address.

## Main MJML components

Components are the MJML tags. Each one becomes a block of email-safe HTML. The documentation lists these as the standard components:

| Component | What it does |
|---|---|
| `mj-section` | A full-width row of the email |
| `mj-column` | A block inside a section. Columns stack on phones |
| `mj-group` | Keeps columns side by side, even on phones |
| `mj-wrapper` | Groups several sections, for a shared background or border |
| `mj-text` | A block of text. It accepts normal HTML inside |
| `mj-image` | An image, with width, link and alt text |
| `mj-button` | A link styled as a button |
| `mj-divider` | A horizontal line |
| `mj-spacer` | Empty vertical space |
| `mj-hero` | A large top block with a background image |
| `mj-social` | A row of social media icons and links |
| `mj-navbar` | A row of menu links |
| `mj-table` | A data table, written in plain HTML |
| `mj-accordion` | Sections the reader can open and close |
| `mj-carousel` | A set of images the reader can click through |
| `mj-raw` | Raw HTML that MJML does not change |

The head part has its own tags. `mj-title` sets the email title. `mj-preview` sets the preview text, the short line many inboxes show after the subject. `mj-font` loads a web font. `mj-style` adds your own CSS. `mj-attributes` sets default values, such as one font for every `mj-text`.

### Reusing parts with mj-include

`mj-include` pulls another file into your email, such as a shared header or footer. The documentation says includes are turned off by default in MJML 5. To turn them on in the command line, add `--config.allowIncludes true`. In Node.js, set `ignoreIncludes: false`.

## How MJML handles Outlook

Classic Outlook for Windows needs special code. MJML writes it for you. The compiled example above contained these Outlook-only parts:

- **Conditional comments.** Code such as `<!--[if mso | IE]> ... <![endif]-->` looks like a comment to most email apps. Outlook for Windows reads the code inside. MJML uses this to give Outlook a fixed 600-pixel table, because Outlook ignores the CSS `max-width` property.
- **Outlook-only CSS.** Properties that start with `mso-`, such as `mso-padding-alt`, are read by Microsoft Office programs. Other email apps ignore them. MJML uses them to set spacing in Outlook.
- **Office settings.** The head includes an `<o:OfficeDocumentSettings>` block with `AllowPNG` and `PixelsPerInch` set to 96. These are Office settings for images. Only Outlook reads them.
- **Layout tables marked for screen readers.** Every layout table has `role="presentation"`. A screen reader is software that reads the screen aloud for blind readers. This attribute tells it not to read the table as a data table.

![Table of what MJML added to a 281-character email: nested tables, inline styles, Outlook conditional comments, mso properties, role presentation, a 480px media query and a Google Fonts link](/blog/fig-mjml-compiled-output.webp)

MJML does not fix everything. The documentation notes that `mj-button` "won't be fully clickable because of client support". In some apps only the text of the button is a link, not the whole colored box. The documentation also lists background image limits for `mj-section` in Outlook desktop.

## Limits of MJML

These limits come from the MJML documentation:

- **Strict nesting.** A section cannot sit inside another section. A column or section cannot sit inside a column.
- **Column widths.** The widths of the columns in a section cannot add up to more than the section width.
- **Ending tags.** Tags such as `mj-text`, `mj-button` and `mj-table` hold plain HTML. They cannot hold other MJML tags.
- **Interactive parts.** The documentation says the `mj-navbar` hamburger menu works only in Apple Mail, below the breakpoint.
- **Template tags.** If you add tags for your email platform, such as `{{first_name}}`, check the output. The documentation warns that `mj-html-attributes` can break template tags such as EJS.

MJML also does not test your email. The HTML can still look different in each app, so test it before you send. See our guide to [email testing](/glossary/email-testing).

![Timeline of the MJML workflow: write MJML, validate, compile to HTML, test in email apps, send through an email platform](/blog/fig-mjml-workflow.webp)

## Using MJML with your email platform

Your [email service provider](/glossary/esp), or ESP, is the platform that sends your campaigns. Most ESPs accept your own HTML. So the usual workflow is:

1. Write and preview the email in MJML.
2. Compile it to HTML.
3. Paste or upload the HTML into your ESP as a custom code template.
4. Send test emails from the ESP, then schedule the campaign.

If your ESP uses merge tags such as `{{ first_name }}`, write them inside `mj-text` in your MJML. The documentation says MJML leaves the content of `mj-text` unprocessed. Merge tags inside CSS are different. The `sanitizeStyles` option protects them when MJML minifies CSS, and `templateSyntax` sets which delimiters it looks for. The default covers `{{ }}` and `[[ ]]`. Check the compiled HTML to confirm the tags came through unchanged.

Some platforms accept MJML directly. Customer.io's [MJML documentation](https://docs.customer.io/journeys/transformer-mjml/) says its code editor supports MJML. You turn it on under **Transformers** > **Framework**, or give the message file a `.mjml` extension. The same page says its visual editor does not fully support MJML.

## Alternatives to MJML

Other tools solve the same problem in different ways. The descriptions below come from each tool's own website.

| Tool | How its website describes it | You write |
|---|---|---|
| [Maizzle](https://maizzle.com/) | "The modern email development framework", with Vue and Tailwind CSS | Vue templates with Tailwind CSS classes |
| [React Email](https://react.email/) | A "collection of unstyled components" for building emails with React, Tailwind and TypeScript | React components |
| [Foundation for Emails](https://get.foundation/emails.html) | "Quickly create responsive HTML emails that work", using the Inky template language | Inky tags such as `<row>` and `<columns>` |
| Hand-coded HTML | Not a tool | Tables and inline CSS yourself |
| ESP drag-and-drop editors | Varies by platform | Nothing. You build with blocks in the browser |

MJML suits people who want short, readable code and do not use a JavaScript framework. React Email suits teams that already build in React. Drag-and-drop editors suit people who do not want to write code.

## Questions people ask

### Is MJML free?

Yes. MJML is released under the MIT license, so you can use it for free, including in commercial work. The online editor and the MJML API are free to use as well.

### What does MJML stand for?

The MJML FAQ says it stands for Mailjet Markup Language. The MJML homepage says Mailjet developers created it in early 2015.

### Does MJML work in Outlook?

MJML writes Outlook-specific code into its output, such as conditional comments and `mso-` styles. Some features still have limits in Outlook desktop, such as section background images. Send a test to Outlook before every new template.

### Is MJML the same as HTML?

No. MJML is a separate language that compiles into HTML. Email apps never read MJML. They read the HTML that the MJML engine writes.

### Can I edit the HTML after MJML compiles it?

You can, but your changes are lost the next time you compile. Keep the `.mjml` file as the source and make changes there.

### Do I need to know HTML to use MJML?

It helps. MJML hides the tables, but `mj-text` holds normal HTML, such as `<strong>` and `<a>` tags. You also need to read the compiled HTML when something looks wrong.

## MJML and email verification

MJML controls how your email looks. It does not decide whether the email arrives. If an address on your list does not exist, the email bounces and nobody sees your design. A high bounce rate can also hurt your sender reputation.

Before you send a new template to a list, check the list with a [bulk email verifier](/bulk-email-verifier). Giggal.ai checks the syntax, the domain's DNS and MX records, catch-all status, and whether each mailbox exists. It does this without sending an email.
