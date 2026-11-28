// de labels for the compare page (writer A).
import type { CompareL10nUi } from '@/lib/i18n/comparePairsL10n/types'

export const UI: CompareL10nUi | null = {
  topLabel: 'Eine dritte Option zum Vergleich',
  topHeading: 'Giggal.ai: ein E-Mail-Verifizierer für Catch-all- und Gateway-Adressen',
  topFallback:
    'Wenn Sie Ihre Liste schon haben und sie nur prüfen müssen, verifiziert Giggal.ai sie für 9,90 $ pro 10.000 E-Mails, ohne Abo.',
  topBullets: [
    'Ein Ergebnis zustellbar oder unzustellbar für Catch-all-Adressen, für 1 Credit pro Adresse',
    'Prüft Adressen hinter 15 Secure Email Gateways wie Proofpoint und Mimecast',
    '9,90 $ pro 10.000 E-Mails, Pay-as-you-go. Credits verfallen nie',
    '1.000 Gratis-Credits ohne Karte, auch für einen Massen-Upload',
  ],
  topCta: '1.000 E-Mails gratis prüfen',
  promoHeading: 'Prüfen Sie Ihre Liste mit Giggal.ai',
  promo:
    'Giggal.ai liefert für Catch-all-Adressen ein Ergebnis zustellbar oder unzustellbar, für 1 Credit pro Adresse. Es verifiziert hinter 15 Secure Email Gateways. Es kostet 9,90 $ pro 10.000 E-Mails, und die Credits verfallen nie.',
  categories: {
    'Pure verifier': 'Reiner Verifizierer',
    'Catch-all specialist': 'Catch-all-Spezialist',
    'Enterprise suite': 'Enterprise-Suite',
    'ESP auto-cleaner': 'Automatische Listenbereinigung im ESP',
    'Finder & outreach platform': 'Such- und Outreach-Plattform',
    'Sales intelligence platform': 'Sales-Intelligence-Plattform',
  },
}
