// id facts for hunter and apollo (writer A), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  apollo: {
    freeTier: 'Paket gratis dengan kredit bulanan yang terbatas',
    creditsExpire: 'Kredit paket diatur ulang setiap bulan, tidak terbawa ke bulan berikutnya',
    catchAllCreditCost: 'Mengklaim bisa membedakan valid dan tidak valid pada catch-all (91%)',
    claimedAccuracy: 'Mengklaim 91%',
    notes: { 'Per seat': 'Per pengguna' },
  },
  hunter: {
    freeTier: '50 kredit per bulan, gratis',
    creditsExpire: 'Kredit paket diatur ulang setiap bulan',
    catchAllCreditCost: 'Ditandai accept-all, tidak diselesaikan',
    notes: { Enterprise: 'Enterprise' },
  },
}
