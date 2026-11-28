// fr labels for the compare page (writer A).
import type { CompareL10nUi } from '@/lib/i18n/comparePairsL10n/types'

const K = '\u202f'

export const UI: CompareL10nUi | null = {
  topLabel: 'Une troisième option à comparer',
  topHeading: "Giggal.ai : un vérificateur d'emails pour les adresses catch-all et protégées par une passerelle",
  topFallback: `Si vous avez déjà votre liste et devez la vérifier, Giggal.ai le fait pour 9,90 $ les 10${K}000 emails, sans abonnement.`,
  topBullets: [
    'Un résultat distribuable ou non distribuable sur les adresses catch-all, à 1 crédit par adresse',
    'Vérifie les adresses derrière 15 secure email gateways, comme Proofpoint et Mimecast',
    `9,90 $ les 10${K}000 emails, à l'usage. Les crédits n'expirent jamais`,
    `1${K}000 crédits gratuits sans carte, utilisables sur un import en masse`,
  ],
  topCta: `Vérifier 1${K}000 emails gratuitement`,
  promoHeading: 'Vérifiez votre liste avec Giggal.ai',
  promo: `Giggal.ai renvoie un résultat distribuable ou non distribuable sur les adresses catch-all, à 1 crédit par adresse. Il vérifie derrière 15 secure email gateways. Il coûte 9,90 $ les 10${K}000 emails, et les crédits n'expirent jamais.`,
  categories: {
    'Pure verifier': 'Vérificateur pur',
    'Catch-all specialist': 'Spécialiste du catch-all',
    'Enterprise suite': 'Suite pour grands comptes',
    'ESP auto-cleaner': "Nettoyage automatique dans l'ESP",
    'Finder & outreach platform': 'Plateforme de recherche et de prospection',
    'Sales intelligence platform': "Plateforme d'intelligence commerciale",
  },
}
