// tr clearout-vs-kickbox. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: "Clearout vs Kickbox: fiyatlar ve catch-all | Giggal.ai",
  metaDescription:
    "Clearout vs Kickbox: 10.000, 100.000 ve 1.000.000 mailde fiyatlar, catch-all durumu, ücretsiz krediler, kredi süresi ve ek araçlar. Ayrıca Giggal.ai.",
  ogTitle: "Clearout vs Kickbox: doğrulama paketi mi, geliştirici API'si mi",
  intro:
    "Clearout, bir e-posta adresi bulma aracı ve telefon numarası doğrulama ile birlikte sunulan bir mail doğrulama aracıdır. Kickbox, bir geliştirici API'si ve Sendex puanı üzerine kurulu, yalnızca doğrulama yapan bir araçtır. İkisi de aylık paket yerine bir kez satın aldığınız krediler satar. Bu Clearout vs Kickbox sayfası fiyatları, catch-all sonuçlarını, ücretsiz kredileri ve her birinin sunduğu ek araçları karşılaştırır.",
  giggalTop:
    "Clearout bir Catch-All durumu döndürür, Kickbox ise bir accept_all işareti koyar. İkisi de ağ geçidi arkasında doğrulama yaptığını belirtmez. Giggal.ai bu adresler için teslim edilebilir ya da teslim edilemez sonucu verir ve adı belirtilen 15 ağ geçidinin arkasındaki adresleri kontrol eder. Fiyatı 10.000 e-posta için $9,90'dan başlar.",
  sections: [
    {
      heading: "Clearout adres bulma ve telefon kontrolü ekler, Kickbox doğrulamada kalır",
      paragraphs: [
        "Clearout, e-posta kontrolünden fazlasını kapsar. Bir e-posta adresi bulma aracı ve telefon numarası doğrulama da içerir. Geniş bir entegrasyon listesi ve iyi belgelenmiş bir API'si vardır.",
        "Kickbox yalnızca doğrulama yapan bir araçtır. Adresleri güçlü dokümantasyonu olan, gerçek zamanlı bir API ile kontrol eder ve bir Sendex teslim edilebilirlik puanı ekler.",
        "Clearout %99 doğruluk iddia eder ve ücretsiz yeniden doğrulama sunar. Bu iddia sağlayıcının kendisine aittir. Kickbox bir doğruluk rakamı yayınlamaz.",
      ],
    },
    {
      heading: "Clearout ve Kickbox catch-all adresleri nasıl bildirir",
      paragraphs: [
        "Catch-all bir alan adında sunucu her adresi kabul eder. Basit bir kontrol, adı geçen posta kutusunun var olup olmadığını anlayamaz.",
        "Clearout dört durum döndürür: Valid (geçerli), Invalid (geçersiz), Catch-All ve Unknown (bilinmiyor). Catch-All sonuçları riskli olarak işaretlenir ve posta kutusu doğrulanmaz.",
        "Kickbox bir teslim edilebilirlik sonucunu bir accept_all alanıyla birlikte döndürür. Bu işaret konduğunda posta kutusu doğrulanmaz.",
        "İki araç da güvenli e-posta ağ geçitlerinin arkasında kontrol yaptığını belirtmez.",
      ],
      giggalEdgeLabel: "Giggal.ai'da catch-all.",
      giggalEdge:
        "Giggal.ai, catch-all adreslere adres başına 1 krediyle teslim edilebilir ya da teslim edilemez sonucu verir. Mimecast ve Proofpoint gibi adı belirtilen 15 ağ geçidini de kapsar.",
    },
    {
      heading: "Clearout vs Kickbox fiyatları",
      paragraphs: [
        "Clearout kullandıkça öde modelidir ve birim fiyatı miktar arttıkça düşer. 10.000 e-posta $65, 100.000 e-posta $400 ve bir milyon e-posta $1.400 tutar. İlk paketi 5.000 e-posta için $40'dır.",
        "Kickbox sabit, tek seferlik paketler satar: 10.000 e-posta için $70, 100.000 e-posta için $500 ve 1.000.000 e-posta için $2.999. 500 e-postalık bir paket $5 tutar.",
        "Clearout ve Kickbox, Unknown sonuçlarını ücretlendirmez.",
      ],
      giggalEdgeLabel: "Giggal.ai fiyat listesi.",
      giggalEdge:
        "Giggal.ai'da 10.000 e-posta $9,90, 100.000 e-posta $76 ve 1.000.000 e-posta $680 tutar. Abonelik ve aylık ücret yoktur.",
    },
    {
      heading: "Clearout vs Kickbox: ücretsiz krediler ve kredilerin süresi",
      paragraphs: [
        "Clearout 100 ücretsiz kredi verir. Kickbox 100 ücretsiz doğrulama verir. Yani başlangıç miktarı aynıdır.",
        "Clearout kredilerinin süresi hiç dolmaz ve krediler sonraki döneme aktarılır. Kickbox, kredilerinin süresinin dolup dolmadığını yayınlamaz.",
      ],
      giggalEdgeLabel: "Giggal.ai'ı ücretsiz deneyin.",
      giggalEdge:
        "Kredi kartı gerekmeden 1.000 ücretsiz kredi alırsınız ve bu krediler toplu bir dosyada çalışır. Ücretli kredilerin süresi de hiç dolmaz.",
    },
    {
      heading: "Clearout mu, Kickbox mu: ekibinize hangisi uygun",
      paragraphs: [
        "Adres bulma, telefon doğrulama ve e-posta doğrulamayı tek bir hesapta istiyorsanız Clearout'u seçin.",
        "Geliştiricileriniz doğrulamayı uygulamanızdan veya kayıt formunuzdan çağıracaksa Kickbox'u seçin.",
        "Liste zaten elinizdeyse ve yalnızca kontrol edilmesi gerekiyorsa basit bir doğrulama aracı yeterlidir. [Kickbox alternatifi](/kickbox-alternative) sayfası, Giggal.ai'ın accept-all satırlarını nasıl ele aldığını gösterir.",
      ],
    },
  ],
  faqs: [
    {
      q: "Clearout, Kickbox'tan daha mı iyi?",
      a: "Clearout, doğrulamanın yanında bir e-posta adresi bulma aracı ve telefon doğrulama sunar. Kickbox bir geliştirici API'sine ve Sendex puanına odaklanır. 10.000 e-posta Clearout'ta $65, Kickbox'ta $70 tutar.",
    },
    {
      q: "Clearout ve Kickbox 1.000.000 mail için ne kadar tutar?",
      a: "Bir milyon e-posta Clearout'ta $1.400, Kickbox'ta $2.999 tutar. Giggal.ai'da $680 tutar.",
    },
    {
      q: "Clearout veya Kickbox catch-all mailler için sonuç verir mi?",
      a: "İkisi de posta kutusunu doğrulamaz. Clearout, riskli olarak işaretlenen bir Catch-All durumu döndürür. Kickbox bir accept_all işareti koyar.",
    },
    {
      q: "Clearout ve Kickbox kredilerinin süresi dolar mı?",
      a: "Clearout kredilerinin süresi dolmaz ve kullanılmayan krediler sonraki döneme aktarılır. Kickbox bir süre politikası yayınlamamıştır. Giggal.ai kredilerinin süresi hiç dolmaz.",
    },
    {
      q: "Clearout ve Kickbox kaç ücretsiz kredi verir?",
      a: "Clearout 100 ücretsiz kredi, Kickbox 100 ücretsiz doğrulama verir. Giggal.ai 1.000 ücretsiz kredi verir.",
    },
    {
      q: "Listemi Giggal.ai'da ücretsiz kontrol edebilir miyim?",
      a: "Evet. Giggal.ai, kredi kartı istemeden 1.000 ücretsiz kredi verir ve bu krediler toplu yüklemede çalışır. Catch-all sonuçlarını Clearout'un veya Kickbox'un verdiği sonuçlarla karşılaştırın.",
    },
  ],
}

export default content
