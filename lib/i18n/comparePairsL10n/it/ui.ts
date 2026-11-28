// it labels for the compare page (writer A).
import type { CompareL10nUi } from '@/lib/i18n/comparePairsL10n/types'

export const UI: CompareL10nUi | null = {
  topLabel: 'Una terza opzione da confrontare',
  topHeading: 'Giggal.ai: un verificatore email per indirizzi catch-all e protetti da gateway',
  topFallback:
    'Se hai già la tua lista e ti serve verificarla, Giggal.ai la verifica a 9,90 $ per 10.000 email, senza abbonamento.',
  topBullets: [
    'Un risultato consegnabile o non consegnabile sugli indirizzi catch-all, a 1 credito ciascuno',
    'Verifica gli indirizzi dietro 15 secure email gateway, come Proofpoint e Mimecast',
    '9,90 $ per 10.000 email, a consumo. I crediti non scadono mai',
    '1.000 crediti gratis senza carta, utilizzabili su un caricamento in blocco',
  ],
  topCta: 'Verifica 1.000 email gratis',
  promoHeading: 'Verifica la tua lista con Giggal.ai',
  promo:
    'Giggal.ai restituisce un risultato consegnabile o non consegnabile sugli indirizzi catch-all, a 1 credito ciascuno. Verifica dietro 15 secure email gateway. Costa 9,90 $ per 10.000 email, e i crediti non scadono mai.',
  categories: {
    'Pure verifier': 'Verificatore puro',
    'Catch-all specialist': 'Specialista del catch-all',
    'Enterprise suite': 'Suite enterprise',
    'ESP auto-cleaner': 'Pulizia automatica per ESP',
    'Finder & outreach platform': 'Piattaforma di ricerca email e outreach',
    'Sales intelligence platform': 'Piattaforma di sales intelligence',
  },
}
