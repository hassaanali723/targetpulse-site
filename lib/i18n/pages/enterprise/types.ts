// Text of the enterprise page (/enterprise and its translations).
// One file per language in this folder; index.ts picks the right one.
//
// Inline markup in strings marked "rich": **bold** and [label](/english-path).
// Links use the English path; the page routes them to the language's own page.
//
// Placeholders, filled in by the page with numbers from the public price list:
//   {monthlyPct} {yearlyPct}         discount percentages, e.g. 25 and 40
//   {pay} {yearMonthly} {perThousand} formatted USD prices for 1,000,000 credits

export interface EnterpriseCard {
  title: string
  body: string
}

export interface EnterpriseFormStrings {
  name: string
  email: string
  company: string
  volume: string
  volumeChoose: string
  /** Five ranges, same order as English. Shown to the visitor only; sales gets English. */
  volumes: [string, string, string, string, string]
  team: string
  teamChoose: string
  /** Five team types, same order as English. */
  teams: [string, string, string, string, string]
  verifier: string
  verifierPlaceholder: string
  tools: string
  toolsPlaceholder: string
  notes: string
  notesPlaceholder: string
  submit: string
  sending: string
  error: string
  sentTitle: string
  sentBody: string
}

export interface EnterpriseStrings {
  metaTitle: string
  description: string
  ogTitle: string
  ogAlt: string
  /** Breadcrumb name, also the footer link label. */
  crumb: string

  h1Lead: string
  h1Highlight: string
  heroIntro: string
  ctaQuote: string
  ctaFree: string
  /** Four short check-mark lines under the hero buttons. */
  heroChecks: [string, string, string, string]

  teamsTitle: string
  teamsIntro: string
  /** Agencies, data providers, SaaS platforms, sales teams (same order). */
  teams: [EnterpriseCard, EnterpriseCard, EnterpriseCard, EnterpriseCard]

  whyTitle: string
  /** Paragraphs; rich. The last one links /catch-all-verification and /seg-email-verification. */
  whyParas: string[]

  pricingTitle: string
  /** Uses {monthlyPct} and {yearlyPct}. */
  pricingIntro: string
  /** Credits a month, one-time pack, monthly plan, yearly plan per month, yearly cost per 1,000. */
  pricingCols: [string, string, string, string, string]
  customRowLabel: string
  customRowText: string
  customRowLink: string
  /** Rich, links /pricing. */
  pricingNote: string

  includedTitle: string
  includedIntro: string
  /** Custom volume, dedicated IP pool, rate limits, integrations, credits never expire, more bulk files. */
  included: [EnterpriseCard, EnterpriseCard, EnterpriseCard, EnterpriseCard, EnterpriseCard, EnterpriseCard]
  /** Rich, links /email-verification-api. */
  apiNote: string

  stepsTitle: string
  steps: [EnterpriseCard, EnterpriseCard, EnterpriseCard, EnterpriseCard]

  dataTitle: string
  dataIntro: string
  dataItems: string[]
  /** Rich, links /privacy-policy. */
  dataNote: string

  quoteTitle: string
  quoteIntro: string
  quoteItems: string[]

  faqTitle: string
  /** Answers may use {pay}, {yearMonthly} and {perThousand}. */
  faqs: { q: string; a: string }[]

  ctaHeadline: string
  ctaSupporting: string
  ctaButton: string

  form: EnterpriseFormStrings
}
