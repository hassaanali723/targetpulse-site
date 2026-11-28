// id facts for the verifier brands (writer B), used by the compare table. Numbers never live here.
import type { AltFacts } from '@/lib/i18n/altBrands/types'

export const FACTS: Record<string, AltFacts> = {
  briteverify: {
    freeTier: 'Tidak dipublikasikan',
    creditsExpire: 'Kredit kedaluwarsa 12 bulan setelah pembelian',
    catchAllCreditCost: 'Dikelompokkan sebagai Accept-All (berisiko), tidak dipastikan',
    notes: { 'Quote only': 'Harga atas permintaan' },
  },
  emailable: {
    freeTier: '250 kredit',
    creditsExpire: 'Kredit tidak pernah kedaluwarsa',
    catchAllCreditCost: 'Ditandai Accept-All / Risky, tidak diselesaikan',
    claimedAccuracy: 'Mengklaim 99%',
  },
  kickbox: {
    freeTier: '100 verifikasi',
    creditsExpire: 'Tidak dipublikasikan',
    catchAllCreditCost: 'Ditandai lewat field accept_all, tidak diselesaikan',
  },
  clearout: {
    freeTier: '100 kredit',
    creditsExpire: 'Kredit tidak pernah kedaluwarsa, dan sisa kredit terbawa',
    catchAllCreditCost: 'Diberi status Catch-All, tidak dipastikan',
    claimedAccuracy: 'Mengklaim 99%',
  },
  millionverifier: {
    freeTier: '100 kredit',
    creditsExpire: 'Kredit tidak pernah kedaluwarsa',
    catchAllCreditCost: 'Catch-All Verifier menyelesaikan 30 sampai 40%, sisanya Risky',
    claimedAccuracy: 'Mengklaim 99%+',
  },
  debounce: {
    freeTier: '100 kredit',
    creditsExpire: 'Kredit tidak pernah kedaluwarsa, dan duplikat gratis',
    catchAllCreditCost: '10 kredit, sebagai produk terpisah',
    claimedAccuracy: 'Mengklaim jaminan deliverability 97,5%',
  },
  bouncer: {
    freeTier: '100 kredit',
    creditsExpire: 'Kredit tidak pernah kedaluwarsa',
    catchAllCreditCost: 'Deep Catch-All Verification, menyelesaikan alamat di penyedia email besar',
    claimedAccuracy: 'Mengklaim lebih dari 99%',
  },
}
