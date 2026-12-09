import type { ListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'

// Turkish additions to the email list cleaning page (December 2026 update).
// Merged over the tr block in listCleaningStrings.ts. English source: the en block there.
// removesRows and faqs replace the whole arrays of the tr block.
export const l10n: Partial<ListCleaningStrings> = {
  largeTitle: 'Büyük listeler için mail listesi doğrulama hizmeti',
  largeParas: [
    'Yüklediğiniz her dosya en fazla 50.000 adres içerebilir. Standart bir hesap aynı anda 2 dosyayı sıraya alabilir. Örneğin 500.000 kişilik bir liste 10 dosya hâlinde yüklenir. Sonuçlar dosya bazında gelir ve her birini CSV, Excel veya JSON olarak indirebilirsiniz.',
    'Her gün değişen listeler için dosya yerine API kullanın. Bir toplu iş en fazla 50.000 adres içerir ve standart bir API anahtarı 15 dakikada 30 toplu iş başlatabilir.',
    'Yüksek hacimde adres başına fiyat düşer. 1.000.000 kredilik bir paket $680 tutar. Yıllık planda aynı aylık hacim ayda $408 tutar. Bu da 1.000 e-posta başına yaklaşık $0,41 demektir.',
    'Ayda 1 milyondan fazla e-posta temizliyor veya bir ajans ya da veri şirketi yönetiyor musunuz? [Kurumsal mail doğrulama](/enterprise) planlarımız özel hacim fiyatlandırması, daha yüksek API sınırları, aynı anda daha fazla dosya ve size ayrılmış bir doğrulama IP havuzu ekler.',
  ],

  chooseTitle: 'En iyi mail listesi temizleme hizmeti nasıl seçilir',
  chooseIntro:
    'Her mail listesi temizleme hizmeti yüksek doğruluk iddia eder. Aşağıdaki yedi kontrol gerçek farkları gösterir. Satın almadan önce iki veya üç hizmeti kendi listenizden aynı örnek üzerinde test edin.',
  chooseCols: ['Neyi kontrol etmeli', 'Neden önemli', 'Giggal.ai'],
  chooseRows: [
    ['Catch-all sonuçları', 'B2B listelerinde birçok adres catch-all alan adlarındadır. Bunları riskli olarak işaretleyen bir hizmet tahmin yürütmeyi size bırakır.', 'Her catch-all adreste geçerli ya da geçersiz'],
    ['Güvenli e-posta ağ geçidi sonuçları', 'Proofpoint, Mimecast ve benzeri ağ geçitleri posta kutusunu gizler. Birçok hizmet bu adresler için "bilinmiyor" sonucu döndürür.', 'Geçerli ya da geçersiz, 15 ağ geçidi tespit edilir'],
    ['Hacminizde adres başına fiyat', 'En küçük paketin değil, gerçek liste boyutunuzun maliyetini karşılaştırın.', "Kredi başına $0,0017'den $0,0007'ye kadar"],
    ['Zor adresler için ek ücret', 'Bazı hizmetler catch-all kontrolleri için daha fazla kredi alır.', 'Her adres için 1 kredi'],
    ['Kredilerin süresi', 'Süresi dolan krediler, bir sonraki liste için yeniden satın almanızı gerektirir.', 'Kredilerin süresi dolmaz'],
    ['Dosya boyutu ve biçimleri', 'Büyük listeler için büyük dosyalar veya bir API gerekir.', 'Dosya başına 50.000 adrese kadar CSV veya Excel, ayrıca bir API'],
    ['Ücretsiz test', 'Ödeme yapmadan önce kendi verilerinizle test edebilmelisiniz.', '1.000 ücretsiz kredi, kredi kartı gerekmez'],
  ],

  removesRows: [
    {
      result: 'Geçersiz',
      meaning: "Posta kutusu veya alan adı yok. Bu adrese göndermek hard bounce'a neden olur.",
      action: 'Çıkarın',
    },
    {
      result: 'Geçici',
      meaning: 'Mailinator veya 10MinuteMail gibi bir servisten alınmış geçici bir gelen kutusu. Kısa süre içinde kapanır.',
      action: 'Çıkarın',
    },
    {
      result: 'Rol tabanlı',
      meaning: 'info@, sales@ veya support@ gibi ortak bir gelen kutusu. Nadiren gerçek bir karar vericiye aittir.',
      action: 'Satış e-postalarında çıkarın, destek listelerinde tutun',
    },
    {
      result: 'Yinelenen',
      meaning: 'Aynı adres listede birden fazla kez geçiyor.',
      action: 'Bir kopyasını tutun',
    },
    {
      result: 'Catch-all, kontrol edildi',
      meaning: 'Alan adı her adresi kabul eder. Giggal arkasındaki posta kutusunu kontrol eder.',
      action: 'Geçerliyse tutun, geçersizse çıkarın',
    },
    {
      result: 'Ücretsiz webmail',
      meaning: 'İş adresi değil, kişisel bir Gmail, Outlook veya Yahoo adresi.',
      action: 'B2C listelerinde tutun, B2B satış e-postalarında gözden geçirin',
    },
  ],

  faqs: [
    {
      q: 'Mail listesi temizleme hizmeti ne yapar?',
      a: 'Listenizdeki her adresi kontrol eder ve geri dönecek ya da teslim edilebilirliğe zarar verecek adresleri çıkarır: geçersiz, geçici, yinelenen ve rol tabanlı adresler. Giggal ayrıca catch-all adresleri riskli olarak işaretlemek yerine geçerli ya da geçersiz olarak sonuçlandırır.',
    },
    {
      q: 'Mail listesi temizlemenin maliyeti nedir?',
      a: 'Adres başına bir kredi, catch-all kontrolleri dahil. 10.000 adres $9,90 tutar ve ilk 1.000 krediniz ücretsizdir. Kredilerin süresi dolmaz.',
    },
    {
      q: 'Mail listemi ücretsiz temizleyebilir miyim?',
      a: 'Evet, 1.000 adrese kadar. Her yeni hesap 1.000 ücretsiz kredi alır. Kredi kartı gerekmez ve kredilerin süresi dolmaz. Bundan sonra 10.000 adres $9,90 tutar.',
    },
    {
      q: 'Mail listesi temizleme ne kadar sürer?',
      a: 'Çoğu liste birkaç dakika içinde tamamlanır.',
    },
    {
      q: 'Kişilerime mail gider mi?',
      a: 'Hayır. Kontroller alıcının e-posta sunucusuyla konuşur ve herhangi bir mesaj gönderilmeden önce durur. Kişileriniz hiçbir şey görmez.',
    },
    {
      q: 'Catch-all adreslere ne olur?',
      a: 'Her biri kontrol edilir ve aynı 1 kredi karşılığında geçerli ya da geçersiz olarak döner. Gerçek kişileri tutar, kapanmış adresleri çıkarırsınız.',
    },
    {
      q: 'Hangi dosyaları yükleyebilirim?',
      a: 'CSV veya Excel, dosya başına en fazla 50.000 adres. Temiz listeyi CSV olarak indirirsiniz.',
    },
    {
      q: 'Email scrubbing ile mail listesi temizleme aynı şey mi?',
      a: 'Evet. E-posta scrubbing, liste temizleme ve e-posta hijyeni aynı işi anlatır: e-postanızı almayacak adresleri çıkarmak.',
    },
    {
      q: '1 milyon mail adresi içeren bir listeyi temizleyebilir misiniz?',
      a: 'Evet. Listeyi en fazla 50.000 adreslik dosyalar hâlinde yükleyin veya aynı boyuttaki toplu işlerle API üzerinden gönderin. Ayda 1 milyondan fazla e-posta için hacme göre fiyatlandırma ve daha yüksek sınırlar sunan kurumsal planlarımıza bakın.',
    },
    {
      q: 'En iyi mail listesi temizleme hizmeti hangisidir?',
      a: 'En iyisi, kendi listenizde net sonuçlar veren ve hacminize uygun bir fiyatı olan hizmettir. Hizmetin catch-all ve ağ geçidi adreslerini nasıl işlediğine, kredilerin süresinin dolup dolmadığına ve liste boyutunuzdaki maliyete bakın. Ardından iki veya üç hizmeti aynı örnek üzerinde test edin.',
    },
  ],
}
