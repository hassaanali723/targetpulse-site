import type { VerificationApiStrings } from '@/lib/i18n/pages/verificationApiStrings'

// Turkish additions to the email verification API page (December 2026 update).
// Merged over the tr block in verificationApiStrings.ts. English source: the en block there.
// faqs replaces the whole array of the tr block.
export const l10n: Partial<VerificationApiStrings> = {
  platformsTitle: "Platformlar ve veri sağlayıcıları için email doğrulama API'si",
  platformsIntro:
    "Bazı ekipler API üzerinden milyonlarca adres gönderir: B2B veri sağlayıcıları, potansiyel müşteri veritabanları, SaaS platformları ve müşterileri için liste doğrulayan ajanslar. Email doğrulama API'sinin bu hacimde sunduğu özellikler aşağıdadır.",
  platformsCards: [
    {
      title: 'Yüksek hacimde toplu işler',
      body: 'Bir toplu iş en fazla 50.000 adres içerir. Standart bir API anahtarı 15 dakikada 30 toplu iş oluşturabilir. Bu da her 15 dakikalık sürede en fazla 1,5 milyon adres demektir.',
    },
    {
      title: 'Talep üzerine daha yüksek hız sınırları',
      body: 'Genel sınır, hesap başına 15 dakikada 300 istektir. Yüksek hacimli hesaplarda bu sınırı hesabınızda yükseltiriz. Kodunuz değişmez.',
    },
    {
      title: 'Verileri satmadan önce doğrulayın',
      body: 'Veri sağlayıcıları kayıtları her teslimattan veya güncellemeden önce doğrulayabilir. Catch-all ve ağ geçidi kişileri geçerli ya da geçersiz sonucu alır. Böylece veriyi satın alanlar çok sayıda riskli satır almaz.',
    },
    {
      title: 'Ürününüzün içinde doğrulama',
      body: "SaaS platformları, kullanıcılar kişi içe aktardığında veya kaydolduğunda email kontrol API'sini kendi arka uçlarından çağırabilir. Her sonuç bir durum, bir puan ve işaretlerle birlikte JSON olarak döner.",
    },
    {
      title: 'Hacme göre fiyatlandırma',
      body: '1.000.000 kredilik bir paket $680 tutar. Yıllık planda aynı aylık hacim ayda $408 tutar. Ayda 1 milyon kredinin üzerinde özel bir fiyat teklif ederiz.',
    },
    {
      title: 'Anlaşmayla yeniden satış ve white label',
      body: 'Koşullarımıza göre doğrulama hizmeti, iznimiz olmadan yeniden satılamaz. Hizmeti yeniden satmak veya kendi markanızla sunmak istiyorsanız önce bizimle iletişime geçin. Koşulları birlikte belirleriz.',
    },
  ],
  platformsNote: 'Hacme göre fiyatlandırma, daha yüksek sınırlar ve size ayrılmış bir doğrulama IP havuzu için [kurumsal mail doğrulama](/enterprise) sayfasını ziyaret edin.',

  faqs: [
    {
      q: "Ücretsiz bir email doğrulama API'si var mı?",
      a: 'Evet. Her yeni hesap kayıttan hemen sonra 1.000 ücretsiz kredi alır. Kredi kartı gerekmez. Geliştirici panelinizde bir API anahtarı oluşturabilir ve hemen doğrulama istekleri göndermeye başlayabilirsiniz. Ücretsiz kredilerin süresi dolmaz. Bu krediler, tam posta kutusu kontrolleri ve derin catch-all kontrolü dahil her uç noktaya tam erişim sağlar.',
    },
    {
      q: 'API, mail göndermeden bir adresi nasıl kontrol eder?',
      a: 'API, posta kutusunun var olup olmadığını kontrol eder. DNS ve MX sorguları yapar, hedef e-posta sunucusuna bağlanır ve ilgili posta kutusunun var olup olmadığını ve e-posta alıp alamayacağını kontrol eder. Bağlantı herhangi bir mesaj iletilmeden önce düzgün şekilde kapatılır. Bu yüzden alıcınıza hiçbir e-posta gitmez.',
    },
    {
      q: 'Catch-all adresler nasıl işlenir?',
      a: 'Catch-all alan adlarında standart bir e-posta sunucusu her adresin kabul edilebilir olduğunu bildirir. Bu yüzden sıradan araçlar "riskli" veya "bilinmiyor" sonucu döndürür. Giggal posta kutusunun var olup olmadığını kontrol eder ve 0 ila 100 arasında bir catch_all_score ile geçerli ya da geçersiz bir sonuç döndürür. Böylece gerçek kişileri silmek zorunda kalmazsınız.',
    },
    {
      q: '"Bilinmiyor" ne anlama gelir ve bunun için ücret alınır mı?',
      a: 'Bilinmiyor durumu, hedef e-posta sunucusu zaman aşımı süremiz içinde net bir yanıt vermediğinde oluşur. Bunun nedeni genellikle sıkı greylisting veya geçici sunucu kesintileridir. Kesin olmayan yanıtlar için hiçbir zaman ücret alınmaz. Bilinmiyor sonucu veren her doğrulamada kullanılan krediler otomatik olarak hesap bakiyenize iade edilir.',
    },
    {
      q: 'Bir istekte kaç mail doğrulayabilirim?',
      a: 'Tekli doğrulama istekleri her çağrıda bir e-postayı eşzamanlı olarak kontrol eder ve doğrudan bir JSON yanıtı döndürür. Liste doğrulama için toplu API uç noktamız, toplu iş başına en fazla 50.000 e-posta adresini eşzamansız olarak kabul eder. İlerlemeyi iş durumu sorgulamasıyla izleyebilir ve işlem bitince sonuçları sayfalar hâlinde alabilirsiniz.',
    },
    {
      q: "Email doğrulama API'si milyonlarca maili işleyebilir mi?",
      a: 'Evet. Bunları her biri en fazla 50.000 adres içeren toplu işler olarak gönderin. Standart bir API anahtarı 15 dakikada 30 toplu iş oluşturabilir. Daha büyük veya sürekli hacimler için hesabınızdaki hız sınırını yükseltir ve hacme göre fiyat teklifi veririz.',
    },
    {
      q: 'Claude, ChatGPT veya Cursor içinden mail doğrulayabilir miyim?',
      a: 'Evet. Giggal.ai, https://mcp.giggal.ai/mcp adresinde resmi bir uzak MCP (Model Context Protocol) sunucusu barındırır. Claude ve ChatGPT bu sunucuya OAuth ile bağlanır ve API anahtarı gerekmez. Cursor, VS Code ve diğer istemcilerdeki yerel geliştirici iş akışları için yerel giggal-mcp sunucusunu API anahtarınızla yapılandırabilir ve adresleri doğrudan düzenleyicinizden doğrulayabilirsiniz.',
    },
    {
      q: "Email doğrulama API'si ile email validasyon API'si arasındaki fark nedir?",
      a: "Email doğrulama API'si, hedef e-posta sunucularıyla doğrudan iletişim kurarak, DNS kayıtlarını kontrol ederek ve catch-all adresleri sonuçlandırarak gerçek bir posta kutusunun var olup olmadığını değerlendirir. Satış listelerinde ve müşteri veritabanlarında kullanılır. Email validasyon API'si ise kayıt formlarındaki gerçek zamanlı kontrollere odaklanır. Biçimi doğrular, geçici alan adlarını belirler ve form gönderilirken sahte hesapları engeller. Form koruması gerekiyorsa email validasyon API'mize göz atın.",
    },
    {
      q: "Bir email doğrulama API'sinde nelere bakmalıyım?",
      a: 'Üç önemli noktaya bakın. Birincisi gerçek bir catch-all kontrolüdür. Böylece B2B kişilerinizin %30\'a varan kısmını "riskli" grubuna kaybetmezsiniz. İkincisi, bilinmiyor sonuçlarını otomatik olarak iade eden şeffaf bir faturalandırma politikasıdır. Üçüncüsü, gizli tekrarlayan ücret veya aylık minimum olmadan doğrulama başına açık bir fiyattır.',
    },
  ],
}
