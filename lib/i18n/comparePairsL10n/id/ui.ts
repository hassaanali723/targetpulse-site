// id labels for the compare page (writer A).
import type { CompareL10nUi } from '@/lib/i18n/comparePairsL10n/types'

export const UI: CompareL10nUi | null = {
  topLabel: 'Opsi ketiga untuk dibandingkan',
  topHeading: 'Giggal.ai: alat verifikasi email untuk alamat catch-all dan alamat di balik gateway',
  topFallback:
    'Jika Anda sudah punya daftar dan perlu mengeceknya, Giggal.ai memverifikasinya seharga US$9,90 per 10.000 email, tanpa langganan.',
  topBullets: [
    'Hasil dapat dikirim atau tidak dapat dikirim untuk alamat catch-all, dengan 1 kredit per alamat',
    'Mengecek alamat di balik 15 secure email gateway, seperti Proofpoint dan Mimecast',
    'US$9,90 per 10.000 email, bayar sesuai pemakaian. Kredit tidak pernah kedaluwarsa',
    '1.000 kredit gratis tanpa kartu kredit, bisa dipakai untuk unggahan massal',
  ],
  topCta: 'Verifikasi 1.000 email gratis',
  promoHeading: 'Verifikasi daftar Anda dengan Giggal.ai',
  promo:
    'Giggal.ai memberi hasil dapat dikirim atau tidak dapat dikirim untuk alamat catch-all, dengan 1 kredit per alamat. Giggal.ai memverifikasi di balik 15 secure email gateway. Harganya US$9,90 per 10.000 email, dan kreditnya tidak pernah kedaluwarsa.',
  categories: {
    'Pure verifier': 'Alat verifikasi murni',
    'Catch-all specialist': 'Spesialis catch-all',
    'Enterprise suite': 'Rangkaian alat enterprise',
    'ESP auto-cleaner': 'Pembersih otomatis untuk ESP',
    'Finder & outreach platform': 'Platform email finder dan outreach',
    'Sales intelligence platform': 'Platform sales intelligence',
  },
}
