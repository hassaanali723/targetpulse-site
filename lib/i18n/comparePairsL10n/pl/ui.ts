// pl labels for the compare page (writer A).
import type { CompareL10nUi } from '@/lib/i18n/comparePairsL10n/types'

const K = ' '

export const UI: CompareL10nUi | null = {
  topLabel: 'Trzecia opcja do porównania',
  topHeading: 'Giggal.ai: weryfikator e-mail do adresów catch-all i adresów za bramkami bezpieczeństwa',
  topFallback: `Jeśli masz już listę i chcesz ją sprawdzić, Giggal.ai zweryfikuje ją za 9,90 USD za 10${K}000 adresów e-mail, bez subskrypcji.`,
  topBullets: [
    'Wynik dostarczalny albo niedostarczalny dla adresów catch-all, po 1 kredycie za adres',
    'Sprawdza adresy za 15 bramkami bezpieczeństwa poczty (secure email gateway), takimi jak Proofpoint i Mimecast',
    `9,90 USD za 10${K}000 adresów e-mail, płatność za użycie. Kredyty nigdy nie wygasają`,
    '1000 darmowych kredytów bez karty, także do masowego importu',
  ],
  topCta: 'Zweryfikuj 1000 adresów za darmo',
  promoHeading: 'Zweryfikuj swoją listę w Giggal.ai',
  promo: `Giggal.ai zwraca wynik dostarczalny albo niedostarczalny dla adresów catch-all, po 1 kredycie za adres. Weryfikuje adresy za 15 bramkami bezpieczeństwa poczty (secure email gateway). Kosztuje 9,90 USD za 10${K}000 adresów e-mail, a kredyty nigdy nie wygasają.`,
  categories: {
    'Pure verifier': 'Wyspecjalizowany weryfikator',
    'Catch-all specialist': 'Weryfikator wyspecjalizowany w catch-all',
    'Enterprise suite': 'Pakiet dla dużych firm',
    'ESP auto-cleaner': 'Narzędzie do automatycznego czyszczenia list w ESP',
    'Finder & outreach platform': 'Platforma do wyszukiwania adresów i outreachu',
    'Sales intelligence platform': 'Platforma sales intelligence',
  },
}
