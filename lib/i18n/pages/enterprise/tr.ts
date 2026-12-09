import type { EnterpriseStrings } from './types'

// Turkish. Translated from en.ts, which is the binding source.
export const tr: EnterpriseStrings = {
  metaTitle: 'Yüksek hacimli listeler için kurumsal mail doğrulama | Giggal.ai',
  description:
    'Ajanslar, veri sağlayıcıları ve satış ekipleri için kurumsal mail doğrulama. Catch-all ve SEG adreslerinde geçerli ya da geçersiz sonuç, hacme göre fiyat.',
  ogTitle: 'Yüksek hacimli listeler için kurumsal mail doğrulama | Giggal.ai',
  ogAlt: 'Giggal.ai kurumsal mail doğrulama',
  crumb: 'Kurumsal',

  h1Lead: 'Yüksek hacimli listeler için',
  h1Highlight: 'kurumsal mail doğrulama',
  heroIntro:
    'Giggal.ai, ajanslar, veri sağlayıcıları, SaaS platformları ve satış ekipleri için büyük B2B listelerini doğrular. Çoğu doğrulama aracı catch-all adresleri "riskli", güvenli e-posta ağ geçidinin (SEG) arkasındaki adresleri ise "bilinmiyor" olarak işaretler. Giggal ikisi için de adres başına 1 kredi karşılığında geçerli ya da geçersiz sonucu döndürür.',
  ctaQuote: 'Hacminize özel teklif alın',
  ctaFree: '1.000 e-postayı ücretsiz test edin',
  heroChecks: [
    'Kurumsal listelerde %98,5 doğruluk',
    '15 güvenli e-posta ağ geçidi tespit edilir',
    'Adres başına 1 kredi, catch-all dahil',
    'Kredilerin süresi dolmaz',
  ],

  teamsTitle: 'Yüksek hacimli mail doğrulamayı kimler kullanır',
  teamsIntro: 'Giggal.ai hacim planları dört tür ekip için hazırlanmıştır. Bu ekiplerin her biri büyük listeleri düzenli bir takvimle doğrular.',
  teams: [
    {
      title: 'Lead generation ve soğuk e-posta ajansları',
      body: 'Her hafta birçok müşteri için liste temizlersiniz. Her müşteri listesini bir gönderim alan adına ulaşmadan önce doğrulayın. Böylece tek bir kötü liste o alan adına zarar vermez. Kredilerin süresi dolmaz, bu yüzden işlerin az olduğu bir ay size hiçbir maliyet getirmez.',
    },
    {
      title: 'B2B veri sağlayıcıları ve potansiyel müşteri veritabanları',
      body: 'Müşterileriniz verinizi bounce oranına göre değerlendirir. Kayıtları satmadan veya güncellemeden önce doğrulayın. API, her biri en fazla 50.000 adres içeren toplu işleri kabul eder.',
    },
    {
      title: 'SaaS platformları',
      body: 'Adresleri kayıt sırasında veya kendi ürününüzün içinde REST API ile kontrol edin. Her çağrı tek bir JSON yanıtında bir durum, 0 ila 100 arasında bir puan ve posta kutusu işaretleri döndürür.',
    },
    {
      title: 'Büyük CRM veritabanına sahip satış ve pazarlama ekipleri',
      body: "Büyük bir kişi veritabanını doğru tutun. HubSpot kişilerini doğrudan doğrulayın veya Salesforce'u ve diğer araçları Zapier ya da n8n üzerinden bağlayın.",
    },
  ],

  whyTitle: 'Yüksek hacimde catch-all ve SEG sonuçları neden önemlidir',
  whyParas: [
    'Standart bir doğrulama aracı, alıcının e-posta sunucusuna bir posta kutusunun var olup olmadığını sorar. Catch-all bir alan adı, gerçek ya da sahte her adres için evet yanıtını verir. Proofpoint, Mimecast veya Barracuda gibi güvenli bir e-posta ağ geçidi, her adresi ağın girişinde kabul eder ve e-postayı daha sonra filtreler.',
    'Bu yüzden çoğu doğrulama aracı catch-all adresleri "riskli" veya "accept-all" (her adresi kabul eden), ağ geçidinin arkasındaki adresleri ise "bilinmiyor" olarak işaretler. Bir B2B listesinde bunlar çoğu zaman şirket adresleridir, yani satış ekiplerinin en çok istediği kişilerdir.',
    'Küçük bir listede bu kişileri elle kontrol edebilirsiniz. Bir milyon kişilik bir listede ise iki kötü seçeneğiniz vardır. Bu adreslere gönderip hard bounce riskini alabilir ya da bu kişileri silip gerçek müşteri adaylarını kaybedebilirsiniz.',
    'Giggal.ai bu adresleri de kontrol eder ve geçerli ya da geçersiz sonucunu döndürür. [Catch-all doğrulamanın](/catch-all-verification) ve [güvenli e-posta ağ geçitlerinin arkasındaki adreslerin](/seg-email-verification) nasıl kontrol edildiğini okuyun.',
  ],

  pricingTitle: 'Hacme göre kurumsal mail doğrulama fiyatları',
  pricingIntro:
    'Bu fiyatlar herkese açık fiyat listemizden alınmıştır. Aylık planlar paket fiyatından %{monthlyPct} indirimlidir. Yıllık planlar %{yearlyPct} indirimlidir ve 12 ayın kredilerinin tamamı tek seferde eklenir.',
  pricingCols: ['Aylık kredi', 'Tek seferlik paket', 'Aylık plan', 'Yıllık plan, aylık', 'Yıllık planda 1.000 e-posta başına maliyet'],
  customRowLabel: "1.000.000'dan fazla",
  customRowText: 'Özel plan.',
  customRowLink: 'Hacminize özel teklif alın',
  pricingNote: 'Fiyatlar ABD doları cinsindendir. Her plana catch-all ve SEG doğrulaması dahildir. Tüm paketleri [fiyatlar sayfasında](/pricing) görün.',

  includedTitle: 'Yüksek hacimli hesaplar neler alır',
  includedIntro: 'Her özellik her planda çalışır. Büyük hesaplar ayrıca özel hacim, daha yüksek sınırlar ve size ayrılmış bir IP havuzu alır.',
  included: [
    {
      title: 'Özel kredi hacmi',
      body: 'Herkese açık fiyat listesinin üzerindeki planlar, aylık hacminize göre belirlenir. Hacminizi bize söyleyin, biz de bir fiyat teklifi verelim.',
    },
    {
      title: 'Size ayrılmış doğrulama IP havuzu',
      body: 'Yüksek hacimli hesaplar, talep üzerine kurulan ayrı bir doğrulama IP adresi havuzuna sahip olabilir.',
    },
    {
      title: 'Daha yüksek API hız sınırları',
      body: 'Standart bir API anahtarı 15 dakikada 300 isteğe izin verir. Yüksek hacimli hesaplarda bu sınırı, trafiğinize uygun olacak şekilde hesabınızda yükseltiriz.',
    },
    {
      title: 'Entegrasyonlar',
      body: 'Doğrudan HubSpot entegrasyonu, Zapier, n8n ve Claude, ChatGPT, Cursor ile VS Code için bir MCP sunucusu.',
    },
    {
      title: 'Kredilerin süresi dolmaz',
      body: 'Her planda krediler, siz kullanana kadar hesabınızda kalır. Bir kez satın alın ve aylar ya da yıllar boyunca kullanın.',
    },
    {
      title: 'Aynı anda daha fazla toplu dosya',
      body: 'Standart bir hesap uygulamada aynı anda 2 toplu dosyayı sıraya alabilir. Yüksek hacimli hesaplar daha fazla dosyayı eş zamanlı çalıştırabilir. Her dosya en fazla 50.000 adres içerir.',
    },
  ],
  apiNote: "Doğrulamayı kendi ürününüze mi ekliyorsunuz? [Email doğrulama API'si](/email-verification-api) sayfasını okuyun.",

  stepsTitle: 'Giggal.ai ile büyük bir mail listesi nasıl doğrulanır',
  steps: [
    {
      title: 'Kendi verilerinizle test edin',
      body: 'Bir hesap oluşturun ve kredi kartı olmadan 1.000 ücretsiz kredi alın. Catch-all kişiler dahil, gerçek listenizden bir örneği doğrulayın.',
    },
    {
      title: 'Yükleyin veya bağlayın',
      body: 'CSV veya Excel dosyaları yükleyin, API üzerinden toplu işler gönderin ya da kişileri HubSpot içinde doğrulayın.',
    },
    {
      title: 'Sonuçları okuyun',
      body: 'Her satır geçerli ya da geçersiz bir sonuç alır. Catch-all, geçici, rol tabanlı ve ücretsiz webmail adresleri için ayrıca işaretler eklenir.',
    },
    {
      title: 'Dışa aktarın veya eşitleyin',
      body: "Sonuçları CSV, Excel veya JSON olarak indirin ya da HubSpot'taki Giggal kişi özelliklerinden okuyun.",
    },
  ],

  dataTitle: 'Verilerinizi nasıl işliyoruz',
  dataIntro: 'Büyük müşteriler, sözleşme imzalamadan önce listelerinin nasıl işlendiğini sık sık sorar. Bugün her hesap için geçerli olan kurallar şunlardır.',
  dataItems: [
    'Giggal.ai, TargetPulse Ltd tarafından işletilir. Gizlilik politikamız, GDPR kapsamında veri işlemenin hukuki dayanağını açıklar.',
    'Veriler aktarım sırasında ve depolanırken şifrelenir.',
    'Kart ödemeleri Stripe üzerinden yapılır. Kart bilgilerini saklamayız.',
    'Kişisel verileri yalnızca gizlilik politikasındaki amaçlar için gerektiği süre boyunca saklarız. Ardından bu verileri siler veya anonim hâle getiririz.',
    'Güvenlik ekibinizin bir soru formu varsa, aşağıdaki teklif formuyla birlikte gönderin.',
  ],
  dataNote: 'Tüm ayrıntılar [gizlilik politikasında](/privacy-policy) yer alır.',

  quoteTitle: 'Mail hacminiz için teklif alın',
  quoteIntro: 'Her ay kaç e-posta doğruladığınızı ve nasıl çalıştığınızı bize anlatın. E-postayla yanıt verir, size bir plan ve fiyat sunarız.',
  quoteItems: [
    'Ayda 1 milyon kredinin üzerinde özel fiyat',
    'Daha yüksek API hız sınırları ve aynı anda daha fazla toplu dosya',
    'Talep üzerine size ayrılmış doğrulama IP havuzu',
    'Toplu dosyalar, API veya HubSpot için kurulum',
    'Güvenlik ekibinizin sorularına yanıtlar',
  ],

  faqTitle: 'Kurumsal mail doğrulama hakkında sık sorulan sorular',
  faqs: [
    {
      q: 'Kurumsal mail doğrulama nedir?',
      a: 'Büyük ve düzenli hacimler için yapılan e-posta doğrulamadır. Bu hacim çoğu zaman ayda yüz binlerce veya milyonlarca adrestir. Genellikle özel fiyatlandırma, yüksek hacimde API erişimi ve hizmet sağlayıcıda doğrudan bir iletişim kişisiyle birlikte gelir.',
    },
    {
      q: "Giggal.ai'da yüksek hacimli mail doğrulama ne kadar tutar?",
      a: '1.000.000 kredilik bir paket, tek seferlik satın alımda {pay} tutar. Yıllık planda aynı aylık hacim ayda {yearMonthly} tutar. Bu da 1.000 e-posta başına {perThousand} demektir. Ayda 1 milyon kredinin üzerinde özel bir fiyat teklif ederiz.',
    },
    {
      q: 'Catch-all ve SEG korumalı adresler için ek ücret alınır mı?',
      a: 'Hayır. Uygulamada ve tekli API kontrollerinde catch-all, accept-all ve SEG korumalı adresler dahil her adres 1 kredidir. API toplu işlerinde catch-all adresler ikinci bir işte kontrol edilir ve her catch-all adres için 1 kredi kullanılır.',
    },
    {
      q: 'Büyük listeleri API üzerinden doğrulayabilir miyiz?',
      a: 'Evet. REST API, her biri en fazla 50.000 adres içeren toplu işleri kabul eder. Bir işi tek bir çağrıyla gönderir ve iş tamamlanana kadar durumunu kontrol edersiniz. Gerçek zamanlı tekli kontroller de kullanılabilir.',
    },
    {
      q: 'API hız sınırları nelerdir?',
      a: 'Standart bir API anahtarı 15 dakikada 300 isteğe izin verir. Aynı anahtar 15 dakikada 30 toplu iş oluşturabilir ve 600 iş durumu kontrolü yapabilir. Her toplu iş en fazla 50.000 adres içerir. Yüksek hacimli hesaplarda istek sınırını, trafiğinize uygun olacak şekilde hesapta yükseltiriz.',
    },
    {
      q: 'Aynı anda kaç toplu dosya yükleyebiliriz?',
      a: 'Standart bir hesap uygulamada aynı anda 2 toplu dosyayı sıraya alabilir. Her dosyada en fazla 50.000 adres olabilir. Yüksek hacimli hesaplar aynı anda daha fazla dosya çalıştırabilir. API üzerinden gönderilen toplu işler için ayrı bir sınır geçerlidir: 15 dakikada 30 iş.',
    },
    {
      q: 'Kredilerin süresi dolar mı?',
      a: 'Hayır. Tek seferlik paketlerde, aylık planlarda ve yıllık planlarda krediler, siz kullanana kadar hesabınızda kalır.',
    },
    {
      q: "Hacim planı satın almadan önce Giggal.ai'ı test edebilir miyiz?",
      a: 'Evet. Her yeni hesap kredi kartı olmadan 1.000 ücretsiz kredi alır ve bu krediler toplu dosyalarda kullanılabilir. Bu kredileri kendi listenizden bir örnekte kullanın.',
    },
    {
      q: 'Hesabımıza ayrılmış bir doğrulama IP havuzu sunuyor musunuz?',
      a: 'Evet, yüksek hacimli hesaplara talep üzerine sunuyoruz. Teklif formunda belirtin, planınıza ekleyelim.',
    },
  ],

  ctaHeadline: "Giggal.ai'ı önce kendi listenizde test edin",
  ctaSupporting: '1.000 ücretsiz kredi, kredi kartı gerekmez. Krediler toplu dosyalarda kullanılabilir.',
  ctaButton: '1.000 ücretsiz krediyle başlayın',

  form: {
    name: 'Ad soyad *',
    email: 'İş e-postası *',
    company: 'Şirket *',
    volume: 'Aylık hacim *',
    volumeChoose: 'Bir aralık seçin',
    volumes: [
      'Ayda 100.000 e-postanın altında',
      'Ayda 100.000 ila 500.000 e-posta',
      'Ayda 500.000 ila 1 milyon e-posta',
      'Ayda 1 milyon ila 5 milyon e-posta',
      'Ayda 5 milyondan fazla e-posta',
    ],
    team: 'Ekibiniz *',
    teamChoose: 'Birini seçin',
    teams: [
      'Lead generation veya soğuk e-posta ajansı',
      'B2B veri sağlayıcısı veya potansiyel müşteri veritabanı',
      'SaaS platformu (kayıt kontrolleri veya ürüne yerleşik doğrulama)',
      'Satış veya pazarlama ekibi',
      'Diğer',
    ],
    verifier: 'Şu an kullandığınız doğrulama aracı',
    verifierPlaceholder: 'Örneğin yok ya da başka bir araç',
    tools: 'CRM veya gönderim aracı',
    toolsPlaceholder: 'Örneğin HubSpot veya Salesforce',
    notes: 'Neye ihtiyacınız var?',
    notesPlaceholder: 'Daha yüksek API sınırları, aynı anda daha fazla toplu dosya, size ayrılmış bir IP havuzu, yıllık faturalandırma',
    submit: 'Teklif isteyin',
    sending: 'Gönderiliyor',
    error: 'Form gönderilemedi. Lütfen tekrar deneyin veya iletişim sayfasını kullanın.',
    sentTitle: 'Teşekkürler, talebinizi aldık',
    sentBody: 'Hacminize uygun bir planla e-postayla yanıt vereceğiz. 1.000 ücretsiz krediyle hemen test etmeye başlayabilirsiniz.',
  },
}
