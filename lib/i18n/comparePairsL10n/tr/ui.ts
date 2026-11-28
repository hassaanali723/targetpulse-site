// tr labels for the compare page (writer A).
import type { CompareL10nUi } from '@/lib/i18n/comparePairsL10n/types'

export const UI: CompareL10nUi | null = {
  topLabel: "Karşılaştırılacak üçüncü bir seçenek",
  topHeading: "Giggal.ai: catch-all ve ağ geçidi arkasındaki adresler için mail doğrulama aracı",
  topFallback:
    "Listeniz zaten elinizdeyse ve onu kontrol etmeniz gerekiyorsa Giggal.ai listenizi 10.000 e-posta için $9,90'a doğrular. Abonelik yoktur.",
  topBullets: [
    "Catch-all adreslerde teslim edilebilir ya da teslim edilemez sonucu, adres başına 1 kredi",
    "Proofpoint ve Mimecast gibi 15 güvenli e-posta ağ geçidinin arkasındaki adresleri kontrol eder",
    "10.000 e-posta için $9,90, kullandıkça ödersiniz. Kredilerin süresi hiç dolmaz",
    "Kredi kartı gerekmeden 1.000 ücretsiz kredi, toplu yüklemede de kullanılabilir",
  ],
  topCta: "1.000 e-posta adresini ücretsiz doğrulayın",
  promoHeading: "Listenizi Giggal.ai ile doğrulayın",
  promo:
    "Giggal.ai catch-all adreslerde adres başına 1 krediyle teslim edilebilir ya da teslim edilemez sonucu verir. 15 güvenli e-posta ağ geçidinin arkasında doğrulama yapar. 10.000 e-posta için fiyatı $9,90'dır ve kredilerin süresi hiç dolmaz.",
  categories: {
    'Pure verifier': "Yalnızca doğrulama aracı",
    'Catch-all specialist': "Catch-all doğrulama uzmanı",
    'Enterprise suite': "Kurumsal yazılım paketi",
    'ESP auto-cleaner': "ESP için otomatik liste temizleme aracı",
    'Finder & outreach platform': "Adres bulma ve e-posta gönderim platformu",
    'Sales intelligence platform': "Satış zekâsı platformu",
  },
}
