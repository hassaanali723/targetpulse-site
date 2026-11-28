// Content of an English checker landing page built on the free email checker
// (/bounce-email-checker, /active-email-checker, /fake-email-checker).
// Rendered by components/pages/CheckerLanding/CheckerLanding.tsx.
//
// Inline markup in every text field: **bold** and [label](/english-path).
// Internal links only; one link per target per page.

export interface LandingCard {
  title: string
  text: string
}

export interface LandingFigure {
  src: string // file in public/, e.g. /blog/fig-bounce-checker-results.webp
  alt: string
  caption?: string
}

export type LandingSection =
  // Reading prose: paragraphs and an optional bullet list. Rendered at max-w-3xl.
  | { kind: 'prose'; heading: string; paragraphs: string[]; bullets?: string[]; figure?: LandingFigure }
  // Numbered steps in a 2-column grid. Rendered at max-w-6xl.
  | { kind: 'steps'; heading: string; intro?: string; steps: LandingCard[] }
  // Cards in a 3-column grid. Rendered at max-w-6xl.
  | { kind: 'cards'; heading: string; intro?: string; cards: LandingCard[] }
  // A table. Rendered at max-w-6xl. `note` sits under it.
  | { kind: 'table'; heading: string; intro?: string; cols: string[]; rows: string[][]; note?: string }

export interface CheckerLandingContent {
  path: string // '/bounce-email-checker'
  metaTitle: string // 64 characters or fewer, ends with " | Giggal.ai"
  description: string // 120 to 160 characters
  ogTitle: string
  crumb: string // breadcrumb label
  h1: string
  h1Accent: string // second part of the H1, shown in the brand gradient
  heroIntro: string // one or two sentences under the H1
  consoleHeader: string // label in the checker's title bar, e.g. 'Bounce email checker'
  toolNote: string // one line under the checker
  sections: LandingSection[]
  faqs: { q: string; a: string }[]
  ctaBand: string // headline of the sign-up band
  related: { href: string; label: string }[] // 3 or 4 internal links
  updated: string // YYYY-MM-DD, for the sitemap
}
