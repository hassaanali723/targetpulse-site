import type { CrmCleaningStrings } from './types'

// Turkish. Translated from en.ts, which is the binding source.
export const tr: CrmCleaningStrings = {
  metaTitle: 'CRM veri temizleme ve CRM hijyeni rehberi | Giggal.ai',
  description:
    '7 adımda CRM veri temizleme: hatalı kayıtları bulun, her maili doğrulayın, catch-all kişileri tutun. HubSpot, Salesforce veya CSV için CRM hijyen takvimi kurun.',
  ogTitle: 'CRM veri temizleme ve CRM hijyeni rehberi',
  ogAlt: 'Giggal.ai CRM veri temizleme ve CRM hijyeni',
  crumb: 'CRM veri temizleme',

  softwareName: 'Giggal.ai CRM veri temizleme',
  softwareSubCategory: 'CRM veri temizleme ve e-posta doğrulama',
  softwareDescription:
    "CRM'inizdeki her e-posta adresini doğrulayın. HubSpot kişilerini doğrudan, Salesforce'u ve diğer CRM'leri ise CSV, Zapier veya n8n üzerinden temizleyin. Catch-all adresler geçerli ya da geçersiz sonucu alır.",
  softwareFeatures: [
    'Sonuçları beş kişi özelliğine yazan doğrudan HubSpot entegrasyonu',
    'Salesforce, Pipedrive ve diğer CRM dışa aktarımları için CSV ve Excel yükleme',
    'Catch-all ve SEG korumalı adreslerde geçerli ya da geçersiz sonuç',
    'Geçici, rol tabanlı ve ücretsiz webmail adresleri için işaretler',
    'Yeni kayıtları kontrol etmek için Zapier, n8n ve REST API',
    'Kredi kartı olmadan 1.000 ücretsiz kredi',
  ],

  h1Lead: 'CRM veri temizleme ve',
  h1Highlight: 'CRM hijyeni',
  heroIntro:
    "CRM veri temizleme, CRM'inizdeki hatalı kayıtları bulup düzeltmek demektir: artık çalışmayan e-posta adresleri, yinelenen kayıtlar, düzensiz biçimler ve boş alanlar. Bu rehber temizliğin tamamını adım adım gösterir. Giggal.ai işin e-posta kısmını yapar: HubSpot'taki, Salesforce'taki veya bir CSV dosyasındaki her adresi, catch-all kişiler dahil doğrular.",
  ctaPrimary: 'Bir CRM dışa aktarımını ücretsiz temizleyin',
  ctaSteps: '7 adımı görün',
  heroChecks: [
    'Doğrudan HubSpot entegrasyonu',
    'CSV, Zapier veya n8n üzerinden Salesforce',
    'Catch-all kişiler geçerli ya da geçersiz sonucu alır',
    '1.000 ücretsiz kredi, kredi kartı gerekmez',
  ],

  defTitle: 'CRM veri temizleme nedir?',
  defParas: [
    "CRM veri temizleme, CRM'inizdeki yanlış, güncelliğini yitirmiş, yinelenen veya eksik kayıtları bulma ve ardından bunları düzeltme ya da kaldırma sürecidir. Bu süreç CRM temizliği veya CRM veri temizliği olarak da bilinir.",
    'CRM temizliği (cleanup) genellikle tek seferlik bir projedir. Örneğin bir sistem taşımasından veya büyük bir kampanyadan önce veritabanı temizlenir. CRM hijyeni ise bundan sonraki rutindir. Yeni hatalı verilerin girmesini engeller ve eski kayıtları düzenli bir takvimle kontrol eder.',
    'Veri temizleme, veri zenginleştirme ile aynı şey değildir. Temizleme hatalı verileri düzeltir veya kaldırır. Zenginleştirme ise iş unvanı veya şirket büyüklüğü gibi eksik verileri ekler. Çoğu ekibin ikisine de bu sırayla ihtiyacı vardır: önce temizleyin, sonra tutmaya değer kayıtları zenginleştirin.',
    'CRM verileri kendiliğinden bozulur. İnsanlar iş değiştirir, şirketler kapanır veya marka değiştirir, formlar da yazım hatalı veriler toplar. Geçen yıl doğru olan bir kayıt, kimse ona dokunmasa bile bugün bounce olabilir.',
  ],

  badTitle: 'Hatalı CRM verisinin 6 türü',
  badIntro: "Her biri farklı bir çözüm gerektirir. Giggal.ai üç e-posta sorununu çözer. Diğer üçü CRM'inizin içinde düzeltilir.",
  badBadgeGiggal: 'Giggal bunu kontrol eder',
  badBadgeCrm: "CRM'inizde düzeltin",
  bad: [
    {
      title: 'Geçersiz e-posta adresleri',
      body: 'Yazım hataları, uydurma adresler ve e-posta sunucusu olmayan alan adları. Bu adreslere yapılan her gönderim hard bounce olur.',
      fix: 'E-posta doğrulama bunları bulur.',
    },
    {
      title: 'Şirketten ayrılan kişiler',
      body: "Bir kişi ayrıldığında şirket genellikle posta kutusunu kapatır. Kayıt CRM'inizde sorunsuz görünür, ancak adres artık bounce olur.",
      fix: 'E-posta doğrulama kapanmış posta kutularını bulur.',
    },
    {
      title: 'Durumu belirsiz catch-all ve ağ geçidi kişileri',
      body: 'Çoğu doğrulama aracı catch-all adresleri "riskli" veya "accept-all" (her adresi kabul eden), güvenli e-posta ağ geçidinin (SEG) arkasındaki adresleri ise "bilinmiyor" olarak işaretler. Sonra ekipler tahmin yürütür.',
      fix: 'Giggal ikisi için de geçerli ya da geçersiz sonucu döndürür.',
    },
    {
      title: 'Yinelenen kayıtlar',
      body: 'Aynı kişi iki kez kaydedilmiştir. Bu çoğu zaman bir form doldurma ve bir liste içe aktarımı yüzünden olur. Yinelenen kayıtlar etkinlik geçmişini böler ve kişi sayısını olduğundan yüksek gösterir.',
      fix: "Bunları CRM'inizin yinelenen kayıt aracıyla birleştirin.",
    },
    {
      title: 'Tutarsız biçimler',
      body: 'Üç farklı şekilde yazılmış bir ülke, kodlu ve kodsuz telefon numaraları, serbest metin olarak girilmiş iş unvanları. Filtreler ve raporlar bazı kayıtları atlar.',
      fix: "CRM'inizde seçim listeleri tanımlayın ve değerleri düzeltin.",
    },
    {
      title: 'Eksik alanlar',
      body: 'Şirket, iş unvanı veya yaşam döngüsü aşaması yok. Bu kayıtlar yönlendirilemez, puanlanamaz ve segmentlere ayrılamaz.',
      fix: 'Temel alanları zorunlu yapın veya bu alanları zenginleştirin.',
    },
  ],

  stepsTitle: 'CRM verileri 7 adımda nasıl temizlenir',
  stepsIntro:
    'Bu sıra önemlidir. Doğrulamadan önce yinelenen kayıtları birleştirin. Böylece aynı adresi iki kez kontrol etmek için ödeme yapmazsınız. Zenginleştirmeden önce doğrulayın. Böylece artık ulaşılamayan kişileri zenginleştirmek için ödeme yapmazsınız.',
  steps: [
    {
      title: '1. Dışa aktararak yedek alın',
      body: 'Herhangi bir şeyi değiştirmeden önce tüm kişileri, potansiyel müşterileri (lead) ve hesapları dışa aktarın. Bir birleştirme veya içe aktarma yanlış giderse eski değerleri geri yükleyebilirsiniz.',
    },
    {
      title: '2. Kurallarınızı yazılı hâle getirin',
      body: 'Neyin yinelenen kayıt sayılacağına, her kayıtta hangi alanların bulunması gerektiğine ve geçersiz adreslere ne olacağına karar verin. Satış, pazarlama ve operasyon ekiplerinin aynı kurallara uyması için bunları kısa bir belgeye yazın.',
    },
    {
      title: '3. Yinelenen kayıtları birleştirin',
      body: "CRM'inizin yerleşik yinelenen kayıt aracını kullanın. HubSpot'ta bir yinelenen kayıt yönetimi aracı (duplicate management tool) vardır. Salesforce ise eşleştirme kurallarını (matching rules) ve yinelenen kayıt kurallarını (duplicate rules) kullanır. En fazla etkinlik geçmişi olan kaydı tutun.",
    },
    {
      title: '4. Biçimleri düzeltin',
      body: 'Ülkeler, eyaletler, telefon numaraları ve şirket adları için tek bir biçim seçin. Yeni kayıtların bu biçime uyması için mümkün olan yerlerde serbest metin alanlarını seçim listelerine dönüştürün.',
    },
    {
      title: '5. Her e-posta adresini doğrulayın',
      body: "Gönderim alan adınızı koruyan adım budur. HubSpot'ta [Giggal.ai HubSpot entegrasyonunu](/integrations/hubspot) bağlayın, bir liste seçin ve doğrulayın. Sonuç, her kişideki beş Giggal özelliğine yazılır. Salesforce, Pipedrive veya başka bir CRM için bir CSV dosyası dışa aktarın ve bu dosyayı [toplu mail doğrulama aracına](/bulk-email-verifier) yükleyin. Her dosya en fazla 50.000 adres içerebilir.",
    },
    {
      title: '6. Sonuçlara göre işlem yapın',
      body: 'Geçersiz adresleri gönderim dışı bırakın (suppress) veya pazarlama dışı kişi (non-marketing) olarak ayarlayın. Üzerinde anlaşma (deal), arama veya not bulunan bir kaydı silmeyin. Kontrol sonucu geçerli çıkan catch-all kişileri tutun. Aşağıdaki tablo her sonuçla ne yapacağınızı gösterir.',
    },
    {
      title: '7. Yeni hatalı verilerin girmesini önleyin',
      body: "Her yeni adresi CRM'e girdiği anda kontrol edin. Formlarınızı ve liste içe aktarımlarınızı [email doğrulama API'sine](/email-verification-api) bağlayın. Kod yazmıyorsanız Zapier veya n8n kullanın. Ardından bu sayfanın aşağısındaki takvimi izleyin.",
    },
  ],

  resultsTitle: "CRM'inizde her e-posta sonucuyla ne yapmalısınız",
  resultsIntro: 'Giggal.ai her adrese geçerli ya da geçersiz bir sonuç verir. Ayrıca adres türünü gösteren işaretler ekler.',
  resultsCols: ['Sonuç', 'Anlamı', "CRM'de ne yapmalısınız"],
  resultRows: [
    ['Geçerli', 'Posta kutusu var ve e-posta kabul ediyor.', 'Kişiyi tutun. Bu adrese e-posta göndermek güvenlidir.'],
    ['Geçersiz', 'Posta kutusu veya alan adı yok.', 'Bu adrese e-posta göndermeyi bırakın. Adresi gönderim dışı bırakın veya pazarlama dışı olarak ayarlayın. Anlaşma geçmişi varsa kaydı tutun.'],
    ['Catch-all, kontrol sonucu geçerli', 'Alan adı tüm e-postaları kabul eder ve Giggal bu posta kutusunun var olduğunu doğruladı.', 'Tutun. Çoğu araç bu adresi riskli olarak işaretlerdi.'],
    ['Catch-all, kontrol sonucu geçersiz', 'Alan adı tüm e-postaları kabul eder, ancak bu posta kutusu yok.', 'Geçersiz olarak değerlendirin.'],
    ['Geçici', 'Geçici bir gelen kutusu servisi. Adres yakında çalışmayı bırakır.', 'Satış takibi için kullanmayın. İş e-postası isteyin.'],
    ['Rol tabanlı', 'Tek bir kişiye değil, info@ veya sales@ gibi ortak bir gelen kutusuna ait.', 'Destek veya faturalama için tutun. Kişisel satış e-posta dizilerinin dışında bırakın.'],
    ['Ücretsiz webmail', 'Kişisel bir Gmail, Outlook veya Yahoo adresi.', 'Tutun, ancak şirketlere satış yapıyorsanız kişisel adres olarak işaretleyin.'],
  ],
  resultsNote: 'Catch-all kişiler diğer araçlar için neden zordur: [catch-all doğrulama açıklaması](/catch-all-verification).',

  scheduleTitle: 'Uygulayabileceğiniz bir CRM hijyen takvimi',
  scheduleIntro: "Tek seferlik bir temizlik kalıcı olmaz. Aşağıdaki altı görev, temizlikten sonra CRM'i temiz tutar.",
  scheduleCols: ['Görev', 'Ne sıklıkla', 'Araç'],
  scheduleRows: [
    ["Her yeni potansiyel müşteriyi CRM'e girdiği anda doğrulayın", 'Her yeni kayıtta', 'Formlarınızda ve içe aktarımlarınızda Giggal API, Zapier veya n8n'],
    ['Bir segmente e-posta göndermeden önce segmenti doğrulayın', 'Her kampanyadan veya e-posta dizisinden önce', 'HubSpot entegrasyonu veya CSV yükleme'],
    ['Tüm veritabanını doğrulayın', 'Her çeyrekte (bizim önerimiz)', 'HubSpot entegrasyonu veya CSV yükleme'],
    ['Yinelenen kayıtları birleştirin', 'Her ay', "CRM'inizin yinelenen kayıt aracı"],
    ['Temel alanları eksik olan kayıtları gözden geçirin', 'Her ay', 'Kaydedilmiş bir CRM raporu veya görünümü'],
    ['Hard bounce olan adresleri gönderim dışı bırakın', 'Her gönderimden sonra', "CRM'iniz veya e-posta platformunuz"],
  ],

  crmsTitle: "HubSpot, Salesforce ve diğer CRM'lerde CRM veri temizleme",
  crms: [
    {
      title: 'HubSpot',
      paras: [
        "Giggal.ai'ı bir kez bağlayın, tüm kişileri (All contacts) veya bir listeyi seçin ve doğrulayın. Her kişiye Giggal email status ve Giggal verified at gibi beş Giggal özelliği eklenir. Bunları filtrelerde ve aktif listelerde (active lists) kullanın.",
        "İki HubSpot kuralı bu işi yapmaya değer kılar. Ücretli Marketing Hub planlarında pazarlama kişileri (marketing contacts) için ödeme yaparsınız. Bu yüzden geçersiz adresleri pazarlama dışı olarak ayarlamak tasarruf sağlar. HubSpot'un bilgi bankası ayrıca bir ayda %5'lik hard bounce oranının pazarlama e-postası gönderiminin askıya alınmasına yol açabileceğini belirtir.",
      ],
    },
    {
      title: 'Salesforce',
      paras: [
        "Kişiler (contacts) veya potansiyel müşteriler (leads) için bir rapor çalıştırın ve raporu CSV olarak dışa aktarın. Dosyayı Giggal.ai'a yükleyin, ardından sonuç sütununu örneğin Veri İçe Aktarma Sihirbazı (Data Import Wizard) ile geri içe aktarın. Geçersiz adresleri gizleyen bir liste görünümü oluşturun.",
        "Yeni potansiyel müşterileri geldikleri anda kontrol etmek için Salesforce'u Zapier veya n8n üzerinden Giggal.ai'a bağlayın.",
      ],
    },
    {
      title: "Pipedrive, Zoho ve diğer CRM'ler",
      paras: [
        'CSV dışa aktarabilen her CRM uygundur. Dışa aktarın, yükleyin, sonuçları CSV, Excel veya JSON olarak indirin ve sonuç alanını geri içe aktarın.',
        "Sürekli kontroller için [Zapier entegrasyonu](/integrations/zapier), Giggal.ai'ı Pipedrive'a ve diğer birçok uygulamaya bağlar.",
      ],
    },
  ],

  servicesTitle: 'CRM veri temizleme hizmeti mi, yazılım mı?',
  servicesParas: [
    'CRM verilerini iki şekilde temizleyebilirsiniz. Bir CRM veri temizleme hizmeti veya şirketi bu işi sizin yerinize, genellikle ücretli bir proje olarak yapar. Yazılım ise işi kendi ekibinizin yapmasını ve gerektiğinde tekrarlamasını sağlar.',
    "Hizmet, çok sayıda elle karar gerektiren tek seferlik bir temizlik için mantıklıdır. Bir şirket birleşmesinden sonra iki CRM'i birleştirmek buna bir örnektir. Yazılım ise hijyen için mantıklıdır, çünkü kontroller her ay ve her kampanyada tekrarlanır.",
    'Giggal.ai, işin e-posta kısmı için bir yazılımdır. Yüz binlerce veya milyonlarca kişi içeren büyük veritabanları için [kurumsal mail doğrulama](/enterprise) planlarımıza bakın. Bu planlar hacme göre fiyatlandırma, daha yüksek API sınırları ve kurulum desteği içerir.',
  ],

  faqTitle: 'CRM veri temizleme hakkında sık sorulan sorular',
  faqs: [
    {
      q: 'CRM hijyeni nedir?',
      a: 'CRM hijyeni, CRM kayıtlarını doğru ve eksiksiz tutmak için sürekli uygulanan bir alışkanlıktır. E-posta adreslerini kontrol etmeyi, yinelenen kayıtları birleştirmeyi, biçimleri düzeltmeyi ve temel alanları doldurmayı kapsar. Tek bir proje değil, tekrarladığınız bir rutindir.',
    },
    {
      q: 'CRM veri temizleme ile CRM temizliği arasındaki fark nedir?',
      a: 'Neredeyse aynı anlama gelirler. CRM veri temizleme (data cleansing), hatalı kayıtları bulma ve düzeltme sürecidir. CRM temizliği (cleanup) ise genellikle tüm veritabanını tek seferde temizleyen bir projeyi ifade eder. CRM hijyeni, bundan sonra veritabanını temiz tutan rutindir.',
    },
    {
      q: 'CRM verilerini ne sıklıkla temizlemeliyiz?',
      a: "Yeni kayıtları CRM'e girdikleri anda doğrulayın ve her segmenti e-posta göndermeden önce kontrol edin. Ardından tüm veritabanını düzenli bir takvimle doğrulayın. Aktif bir B2B satış ekibi için bunu her çeyrekte yapmanızı öneririz.",
    },
    {
      q: 'CRM veri temizleme HubSpot faturamızı düşürebilir mi?',
      a: 'Düşürebilir. Ücretli Marketing Hub planlarında HubSpot, pazarlama kişileri için ücret alır. Bunlar pazarlama e-postası gönderdiğiniz kişilerdir. HubSpot, pazarlama dışı kişileri toplamda 15 milyon kişiye kadar ücretsiz saklamanıza izin verir. Geçersiz adresleri pazarlama dışı olarak ayarladığınızda bu adresler için ödeme yapmayı bırakırsınız.',
    },
    {
      q: 'Giggal.ai yinelenen CRM kayıtlarını birleştirir mi?',
      a: "Hayır. Giggal.ai e-posta adreslerini doğrular. Bir dosya yüklediğinizde, kontrol etmeden önce o dosyadaki yinelenen e-posta adreslerini kaldırır. Yinelenen kişi kayıtlarını birleştirme işi CRM'inizde, CRM'in kendi yinelenen kayıt aracıyla yapılır.",
    },
    {
      q: "Giggal.ai CRM'imizden kişi siler mi?",
      a: "Hayır. Giggal.ai hiçbir zaman kişi oluşturmaz veya silmez. HubSpot'ta sonucu her kişideki beş Giggal özelliğine yazar. Her sonuçla ne yapacağınıza siz karar verirsiniz.",
    },
    {
      q: 'Giggal.ai ile Salesforce verilerini nasıl temizleriz?',
      a: "Kişilerinizi veya potansiyel müşterilerinizi CSV dosyası olarak dışa aktarın ve Giggal.ai'a yükleyin. Ardından sonuç sütununu örneğin Veri İçe Aktarma Sihirbazı (Data Import Wizard) ile Salesforce'a geri aktarın ve bu sütuna göre filtreleyin. Yeni potansiyel müşterileri geldikleri anda kontrol etmek için Salesforce'u Zapier veya n8n üzerinden bağlayın.",
    },
    {
      q: 'Büyük veritabanları için CRM veri temizleme hizmeti sunuyor musunuz?',
      a: 'Giggal.ai bir yazılımdır ve temizliği kendiniz yaparsınız. Yüz binlerce veya milyonlarca kişi içeren veritabanları için hacme göre fiyatlandırma, daha yüksek sınırlar ve temizliğin kurulumunda destek sunuyoruz. Kurumsal sayfamızdan bize sorun.',
    },
  ],

  ctaHeadline: 'Bir CRM segmentini ücretsiz temizleyin',
  ctaSupporting: 'Bir HubSpot veya Salesforce dışa aktarımını 1.000 ücretsiz krediyle yükleyin. Kredi kartı gerekmez.',
  ctaButton: 'CRM temizliğinize başlayın',
}
