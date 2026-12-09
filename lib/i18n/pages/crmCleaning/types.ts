// Text of the CRM data cleansing page (/use-cases/crm-data-cleaning and its
// translations). One file per language in this folder; index.ts picks it.
//
// Inline markup in strings marked "rich": **bold** and [label](/english-path).
// Links use the English path; the page routes them to the language's own page.

export interface CrmCleaningStrings {
  /** Full <title>, including " | Giggal.ai". */
  metaTitle: string
  description: string
  ogTitle: string
  ogAlt: string
  crumb: string

  /** SoftwareApplication JSON-LD. */
  softwareName: string
  softwareSubCategory: string
  softwareDescription: string
  softwareFeatures: string[]

  h1Lead: string
  h1Highlight: string
  heroIntro: string
  ctaPrimary: string
  ctaSteps: string
  heroChecks: [string, string, string, string]

  defTitle: string
  defParas: string[]

  badTitle: string
  badIntro: string
  badBadgeGiggal: string
  badBadgeCrm: string
  /** Six cards in English order. The first three are checked by Giggal, the last three are fixed in the CRM. */
  bad: { title: string; body: string; fix: string }[]

  stepsTitle: string
  stepsIntro: string
  /** Seven steps. Titles keep their number ("1. ..."). Bodies are rich. */
  steps: { title: string; body: string }[]

  resultsTitle: string
  resultsIntro: string
  resultsCols: [string, string, string]
  /** Seven rows: result, what it means, what to do in the CRM. */
  resultRows: [string, string, string][]
  /** Rich, links /catch-all-verification. */
  resultsNote: string

  scheduleTitle: string
  scheduleIntro: string
  scheduleCols: [string, string, string]
  /** Six rows: task, how often, tool. */
  scheduleRows: [string, string, string][]

  crmsTitle: string
  /** HubSpot, Salesforce, other CRMs. Paragraphs are rich. */
  crms: { title: string; paras: string[] }[]

  servicesTitle: string
  /** Rich; the last paragraph links /enterprise. */
  servicesParas: string[]

  faqTitle: string
  faqs: { q: string; a: string }[]

  ctaHeadline: string
  ctaSupporting: string
  ctaButton: string
}
