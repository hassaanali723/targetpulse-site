// Types for the hand-written /compare pairs in other languages
// (lib/i18n/comparePairsL10n/<locale>/). English source: lib/comparePairs/batch3*.ts.
import type { FaqItem } from '@/components/landing/FaqAccordion'
import type { CompareCategory } from '@/lib/compareProfiles'

export interface CompareL10nSection {
  heading: string
  paragraphs: string[] // may carry one internal link as [anchor](/english-path)
  giggalEdgeLabel?: string
  giggalEdge?: string
}

/** One hand-written pair in one language. Same fields as lib/comparePairs/types.ts. */
export interface CompareL10nContent {
  metaTitle: string
  metaDescription: string
  ogTitle: string
  intro: string
  giggalTop: string
  sections: CompareL10nSection[]
  faqs: FaqItem[]
}

/** Labels for the localized compare page (Giggal.ai card, categories, promo band). */
export interface CompareL10nUi {
  topLabel: string // "A third option to compare"
  topHeading: string // "Giggal.ai: an email verifier for catch-all and gateway addresses"
  topFallback: string // card text on pairs without hand-written content
  topBullets: [string, string, string, string]
  topCta: string // "Verify 1,000 emails free"
  promoHeading: string // "Verify your list with Giggal.ai"
  promo: string // Giggal.ai facts only, no claim about the two tools
  categories: Record<CompareCategory, string>
}
