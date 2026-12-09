---
title: "2026'nın en iyi email doğrulama API'si: fiyat, limit ve catch-all açısından 11 API karşılaştırması"
seoTitle: "En iyi email doğrulama API'si: 11 API kıyaslandı"
description: "11 email doğrulama API'si, sağlayıcı dokümanlarına göre: 1.000 doğrulama başına fiyat, hız sınırı, toplu iş boyutu, catch-all sonucu ve bilinmiyor sonuç ücreti."
slug: en-iyi-email-dogrulama-api
date: 2026-12-10
updated: 2026-12-10
keyword: en iyi email doğrulama api
image: /blog/covers/tr/en-iyi-email-dogrulama-api.webp
imageAlt: "En iyi email doğrulama API'si karşılaştırma kapağı: 11 API, 1 milyonda 1.000 doğrulama başına $0,45 ila $3,20, bilgiler Aralık 2026'da kontrol edildi"
cta: "Giggal.ai email doğrulama API'sini 1.000 ücretsiz krediyle test edin"
---

En iyi email doğrulama API'si, API'ye ne gönderdiğinize bağlıdır. Bir kayıt formu hızlı tekli doğrulamalara ihtiyaç duyar. Bir soğuk e-posta ekibi catch-all adresler için net yanıtlara ihtiyaç duyar. Bir veri sağlayıcısı yüksek hız sınırlarına ve milyonlarca doğrulamada düşük fiyata ihtiyaç duyar. Hiçbir API üçünde birden önde değildir.

Bu rehber 11 email doğrulama API'sini bir geliştiricinin veya alıcının kontrol edebileceği bilgilere göre karşılaştırıyor: 10.000, 100.000 ve 1 milyon doğrulamadaki fiyat, hız sınırları (rate limit), toplu iş (batch) boyutu, toplu sonuçların nasıl geri geldiği, SDK'lar, catch-all adreslerin nasıl ele alındığı ve bilinmiyor sonuçlarının kredi harcayıp harcamadığı. Her bilgi, sağlayıcının kendi API dokümanlarından ve fiyat sayfasından alındı. Bu sayfalar 9 ve 10 Aralık 2026'da okundu.

Okumadan önce bilmeniz gereken iki şey var. Birincisi, bu API'lerden birini Giggal.ai yapıyor, bu yüzden onu da listeliyoruz. Zayıf yönlerini de güçlü yönleri kadar açık yazıyoruz. İkincisi, bir doğruluk testi yapmadık ve sağlayıcıların doğruluk iddialarını tekrarlamıyoruz. Her sağlayıcı doğruluğu kendi yöntemiyle ölçer, bu yüzden bu sayılar karşılaştırılamaz. Son bölüm, doğruluğu kendi verilerinizle nasıl test edeceğinizi anlatıyor.

## Her ihtiyaç için en iyi email doğrulama API'si

Bu seçimler doğrudan aşağıdaki tablolardan geliyor. Her biri, dayandığı bilgiyi belirtiyor.

- **10.000 ve 100.000 doğrulamada en düşük fiyat:** Giggal.ai, $9,90 ve $76 ile. Ardından $11,90 ve $116,40 ile Reoon geliyor.
- **1 milyon doğrulamada en düşük fiyat:** MillionVerifier, $449 ile. DeBounce $750, Giggal.ai ise $680.
- **En yüksek yayımlanmış hız sınırı:** ZeroBounce, validate uç noktasında 10 saniyede 80.000 istek ile.
- **En fazla resmî SDK:** ZeroBounce, 13 dil ve platform için kütüphanelerle.
- **Tek seferde en büyük toplu iş:** Kickbox, tek bir toplu istekte 1 milyona kadar adresle.
- **Catch-all adreslerde geçerli veya geçersiz sonuç:** Giggal.ai ve BounceBan. BounceBan 1 kredi alır. Giggal.ai tekli doğrulamalarda 1 kredi, toplu işlerde ise catch-all adres başına 1 ek kredi alır. Diğer API'lerin çoğu bunun yerine catch-all veya risky durumu döndürür.
- **Toplu sonuçların callback ile sunucunuza gönderilmesi:** ZeroBounce, NeverBounce, Kickbox, Emailable, Bouncer ve BounceBan. Diğerlerinde sonuçlar için polling yapmanız gerekir.

## Email doğrulama API'si ne yapar?

Bir email doğrulama API'si, bir e-posta adresinin posta alıp alamayacağını kontrol eder. Kodunuz bir adres gönderir. API de valid, invalid veya unknown gibi bir durum ve adresi tanımlayan işaretler (flag) döndürür.

Kontrol adım adım ilerler. API önce söz dizimini (syntax) kontrol eder. Ardından e-posta sunucusunu bulmak için alan adının MX kayıtlarına bakar. Sonra bu sunucuya bağlanır ve posta kutusunun var olup olmadığını sorar. Herhangi bir e-posta gönderilmeden önce bağlantıyı kapatır, bu yüzden kişiye hiçbir şey ulaşmaz.

Çoğu API iki çağırma yolu sunar:

- **Tekli (gerçek zamanlı) doğrulamalar.** Tek bir adres gönderirsiniz ve sonucu aynı yanıtta alırsınız. Bu yöntem kayıt formlarına, potansiyel müşteri formlarına ve birkaç kayıtlık CRM içe aktarmalarına uygundur.
- **Toplu işler (bulk veya batch).** Bir listeyi tek istekte gönderirsiniz. API listeyi arka planda işler ve sonuçları daha sonra alırsınız. Bu yöntem liste temizlemeye ve büyük içe aktarmalara uygundur.

## Email doğrulama API'si: verification ve validation farkı

İnsanlar iki adı aynı şey için kullanır. Sağlayıcılar da bunları karıştırır. ZeroBounce ürününe "email validation API" der. Kickbox ise aynı türden bir ürüne "verification API" der.

Bir ayrım yapıldığında, ayrım şudur. Validation çoğu zaman e-posta sunucusu gerektirmeyen kontroller anlamına gelir: söz dizimi, alan adı ve geçici e-posta alan adı kontrolleri gibi. Bunlar hızlıdır, bu yüzden formlara uygundur. Verification ise posta kutusunun var olduğunu doğrulamak için e-posta sunucusuna bağlanmayı da içeren tam kontrol anlamına gelir. Bu rehberdeki her API tam kontrolü yapar. Asıl ihtiyacınız adresleri kullanıcılar yazarken kontrol etmekse, form kontrolleri için [email validasyon API'mize](/email-validation-api) bakın.

## Email doğrulama API'si nasıl seçilir: karşılaştırmanız gereken 9 şey

### 1. Sonuç durumları

Her API bir ana durum döndürür. Durumların adları farklıdır. Kickbox, Emailable, Bouncer ve BounceBan deliverable, undeliverable, risky ve unknown kullanır. ZeroBounce valid, invalid, catch-all, unknown, spamtrap, abuse ve do_not_mail kullanır. NeverBounce valid, invalid, disposable, catchall ve unknown kullanır.

Kod yazmadan önce dokümanlarda her durumun açıklamasını okuyun. Kodunuzun her durum için bir kuralı olmalıdır: göndermek, listeden çıkarmak veya daha sonra yeniden kontrol etmek.

### 2. Catch-all adresleri nasıl ele aldığı

Catch-all alan adı, gerçek olsun olmasın her adrese gelen e-postayı kabul eder. Bu yüzden normal bir kontrol, gerçek bir posta kutusunu bir yazım hatasından ayıramaz. Çoğu API bu adresler için catch-all, accept-all veya risky gibi bir durum döndürür ve kararı size bırakır.

Bu en çok B2B listeleri için önemlidir. Birçok şirket alan adı catch-all olarak çalışır, bu yüzden bir satış listesinin büyük bir kısmı net bir yanıt olmadan dönebilir. Bazı API'ler bir adım ileri gider. Posta kutusunun var olup olmadığını kontrol eder ve ardından valid veya invalid döndürür. Dokümanlarda iki şeyi kontrol edin: API catch-all adresler için kesin bir yanıt döndürüyor mu ve bunun ek bir maliyeti var mı? [Catch-all e-posta adresinin ne olduğunu](/blog/what-is-a-catch-all-email-address) anlatan rehberimiz işleyişi açıklıyor.

### 3. Bilinmiyor sonuçlarının kredi harcayıp harcamadığı

Bilinmiyor (unknown) sonucu, e-posta sunucusunun net bir yanıt vermediği anlamına gelir. Bu rehberdeki API'lerin çoğu bunun için ücret almaz veya krediyi iade eder. Birkaçı bu konuda bilgi vermez. Listenizde çok sayıda bilinmiyor sonucu varsa, bu durum faydalı yanıt başına gerçek maliyetinizi değiştirir.

### 4. Kullanacağınız hacimdeki fiyat

1.000 doğrulama başına fiyatlar daha fazla satın aldıkça düşer ve her sağlayıcıda farklı oranda düşer. Fark büyüktür. 1 milyon doğrulamada bu rehberdeki API'ler $449 ile $3.199 arasında değişir. Giriş fiyatını değil, gerçekten kullanacağınız hacimdeki fiyatı karşılaştırın.

### 5. Hız sınırları

Hız sınırları, belirli bir zaman aralığında kaç istek gönderebileceğinizi sınırlar. Bir kayıt formu saniyede yalnızca birkaç isteğe ihtiyaç duyar. Günde milyonlarca kaydı doğrulayan bir platform çok daha fazlasına ihtiyaç duyar. Tekli doğrulamalar ve toplu işler için sınırı ayrı ayrı kontrol edin, çünkü birçok API bunları ayrı belirler. Sağlayıcının yüksek hacimli hesaplar için sınırları yükseltip yükseltmediğini sorun.

### 6. Toplu iş boyutu ve sonuçların nasıl geri geldiği

Bu rehberde yayımlanmış toplu iş boyutları istek başına 50.000 adres ile 1 milyon adres arasında değişir. ZeroBounce'un dosya API'si ise bir sınır belirtmez. Sonuçlar iki yoldan biriyle geri gelir. Callback (webhook olarak da bilinir) yönteminde API, iş bittiğinde sonuçları sunucunuzdaki bir URL'ye gönderir. Polling yönteminde kodunuz, iş bitene kadar birkaç saniyede bir API'ye işin durumunu sorar. Callback'ler çalıştırmak için daha az kod gerektirir. Polling sizin tarafınızda herkese açık bir URL gerektirmez.

### 7. SDK'lar ve kimlik doğrulama

Resmî bir SDK sizi HTTP kodu yazmaktan kurtarır. ZeroBounce 13 SDK listeler. Birkaç API hiç SDK listelemez ve bunları düz REST uç noktaları olarak çağırırsınız. Bu zor değildir, ancak API anahtarının nasıl gönderildiğini kontrol edin. Bazı API'ler anahtarı URL'nin sorgu dizesinde (query string) alır. URL'lerdeki anahtarlar sunucu günlüklerine (log) düşebilir, bu yüzden bir başlık (header) daha güvenlidir.

### 8. Ücretsiz krediler ve test modu

Çoğu sağlayıcı 100 ila 1.000 ücretsiz kredi verir. Bazıları ayrıca kredi harcamayan bir sandbox (test ortamı) veya test anahtarı sunar. Test anahtarı, her çalıştırma için ödeme yapmadan entegrasyonunuzu kurmanızı ve test etmenizi sağlar.

### 9. Kredilerin süresinin dolup dolmadığı

Bu rehberdeki sağlayıcıların çoğu, kullandıkça öde kredilerinin süresinin hiç dolmadığını belirtiyor. NeverBounce kredilerinin süresi satın alımdan 12 ay sonra dolar. 1.000 başına daha düşük fiyat almak için büyük bir paket satın alıyorsanız bu önemlidir.

## Email doğrulama API'si fiyatlarının karşılaştırması

Her sağlayıcının fiyat sayfasındaki normal kullandıkça öde fiyatları, 9 ve 10 Aralık 2026'da okundu. Bunlar aylık planlar değil, tek seferlik kredi paketleridir. Süreli indirim fiyatları dahil edilmedi.

| API | 10.000 doğrulama | 100.000 doğrulama | 1.000.000 doğrulama | 1 milyonda 1.000 başına | En küçük satın alım |
|---|---|---|---|---|---|
| Giggal.ai | $9,90 | $76 | $680 | $0,68 | 3.000 kredi için $5 |
| MillionVerifier | $39 | $149 | $449 | $0,45 | 10.000 kredi için $39 |
| DeBounce | $25 | $135 | $750 | $0,75 | 5.000 kredi için $15 |
| Reoon | $11,90 | $116,40 | $972 | $0,97 | 10.000 kredi için $11,90 |
| Clearout | $65 | $400 | $1.400 | $1,40 | 5.000 kredi için $40 |
| BounceBan | yaklaşık $40 | yaklaşık $300 | yaklaşık $1.700 | yaklaşık $1,70 | 10.000 kredi |
| Bouncer | $60 | $400 | $2.000 | $2,00 | 1.000 kredi için $8 |
| Emailable | $60 | $420 | $2.100 | $2,10 | 5.000 kredi |
| NeverBounce | $50 | $400 | $2.500 | $2,50 | 1.000 kredi için $8 |
| Kickbox | $70 | $500 | $2.999 | $3,00 | 500 kredi için $5 |
| ZeroBounce | $129 | $649 | $3.199 | $3,20 | 2.000 kredi için $39 |

BounceBan her hacim için kredi başına fiyatı bir kaydırıcıda yayımlıyor, bu yüzden yukarıdaki toplamları bu oranlardan kendimiz hesapladık. Clearout fiyatlarını "onwards" (ve üzeri) olarak gösteriyor. Dokümanlarda belirtildiği durumlarda, standart bir API doğrulaması sağlayıcının web uygulamasındaki gibi 1 kredi tutar.

## Catch-all yönetimi ve bilinmiyor sonuçlarının ücretlendirilmesi

Bu tablo, her API'nin bir catch-all adres için ne döndürdüğünü ve bilinmiyor sonuçları için ödeme yapıp yapmadığınızı gösteriyor. Bilgiler, her sağlayıcının dokümanlarında ve fiyat sayfasında belirtildiği şekliyledir.

| API | API'nin catch-all adres için döndürdüğü sonuç | Bilinmiyor sonuçları |
|---|---|---|
| Giggal.ai | 0 ile 100 arasında bir catch-all puanıyla valid veya invalid. Tekli doğrulamalarda 1 krediye dahildir. Toplu işlerde catch-all adresler ikinci bir işte, her biri 1 krediyle kontrol edilir. | İade edilir |
| BounceBan | Catch-all ve ağ geçidi korumalı adresleri varsayılan olarak 1 krediyle doğrular. Bunu kapatabilirsiniz. Bu durumda bu adresler 0 krediyle unknown döner. | Toplu doğrulamada iade edilir; tekli doğrulamalar 1 kredi tutar |
| ZeroBounce | Bir catch-all durumu. Ayrı bir Verify+ seçeneği, toplu dosyalardaki catch-all satırlarında ikinci bir aşama çalıştırır; fiyatı dokümanlarda belirtilmemiştir. | Ücret alınmaz |
| Clearout | Bir catch-all durumu. Deep Verify özelliği "safe to send" (gönderilmesi güvenli) için evet veya hayır döndürebilir. Evet veya hayır yanıtı 5 kredi, risky sonucu 1 kredi tutar. | Ücret alınmaz |
| MillionVerifier | Bir catch_all sonucu. Ana sayfasında catch-all doğrulamanın ek ücret olmadan dahil olduğu yazıyor. | İade edilir |
| Kickbox | accept_all işaretiyle risky | Ücret alınmaz |
| Emailable | accept_all alanıyla risky. Accept-all kontrolü varsayılan olarak kapalıdır. | Liste tamamlandığında iade edilir |
| Bouncer | acceptAll alanıyla risky | Ücret alınmaz |
| NeverBounce | Bir catchall durumu | Belirtilmemiş |
| Reoon | 1 kredi ücretlendirilen bir catch_all durumu | İade edilir |
| DeBounce | Bir gsuite seçeneği, Google Workspace alan adlarında accept-all durumunu tespit eder. Fiyat sayfasında catch-all doğrulama adres başına 10 kredi olarak listeleniyor. | Belirtilmemiş |

## Hız sınırları, toplu işler ve SDK'ların karşılaştırması

| API | Yayımlanmış hız sınırı | Toplu iş boyutu | Toplu sonuçlar | Resmî SDK'lar |
|---|---|---|---|---|
| ZeroBounce | validate için 10 saniyede 80.000 istek | Dosya API'sinde belirtilmiş bir sınır yok | Callback veya polling | 13; Python, JavaScript, Java, PHP, Go, C# ve Ruby dahil |
| Kickbox | Dakikada 8.000 istek ve IP başına 25 paralel istek | 1 milyona kadar adres | Callback veya polling | Node.js, PHP, Python, Ruby |
| Emailable | verify için saniyede 25, batch için saniyede 5 | 50.000 adres | Callback veya polling | Ruby, Node.js, Python ve bir CLI |
| Bouncer | Gerçek zamanlı doğrulamalarda dakikada 1.000 | 100.000 adres | Callback veya polling | Java |
| BounceBan | Tekli doğrulamalarda saniyede 25, toplu doğrulamada saniyede 3 | Önerilen yaklaşık 500.000; CSV en fazla 25 MB | Webhook veya polling | Yok |
| NeverBounce | Aynı anda 10 iş ve günde 50 çalıştırma; saniye başına sınır belirtilmemiş | İstek başına 25 MB | Callback veya polling | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Clearout | Paket boyutuna göre dakikada 45 ila 190 istek | Belirtilmemiş | Polling | Node.js |
| DeBounce | Aynı anda 5 çağrı | 200.000 adres, aynı anda tek toplu iş | Polling | Belirtilmemiş |
| Reoon | Tekli doğrulamalarda aynı anda 5 iş parçacığı (thread) | 50.000 adres, aynı anda tek görev | Polling | Yok |
| MillionVerifier | Belirtilmemiş | Belirtilmemiş | Polling | Yok |
| Giggal.ai | 15 dakikada 300 istek; 15 dakikada 30 toplu iş; talep üzerine hesap bazında yükseltilir | 50.000 adres | Polling | Yok; bir MCP sunucusu, Zapier ve n8n |

## 11 email doğrulama API'si tek tek

### Giggal.ai

Giggal.ai bizim ürünümüzdür. [Email doğrulama API'sinin](/email-verification-api) tekli doğrulamalar için bir uç noktası ve iş başına en fazla 50.000 adres alan bir toplu iş uç noktası vardır. Catch-all ve ağ geçidi korumalı adreslerde posta kutusunun var olup olmadığını kontrol eder. Risky durumu yerine bir puanla birlikte valid veya invalid döndürür. Bilinmiyor sonuçları iade edilir ve kredilerin süresi hiç dolmaz. Yeni hesaplar kart gerekmeden 1.000 ücretsiz kredi alır.

Zayıf yönleri hız sınırları ve araçlardır. 15 dakikada 300 isteklik standart sınır, bu rehberdeki en düşük sınırdır. Yüksek hacimli kullanıcılar için hesap bazında yükseltilir, ancak bunu talep etmeniz gerekir. Resmî bir SDK ve toplu iş callback'i yoktur, bu yüzden kodunuz sonuçlar için polling yapar. Toplu iş sonuçları 48 saat saklanır.

**Uygun olduğu kullanım:** Çok sayıda catch-all adres içeren B2B satış ve soğuk e-posta listeleri, ayrıca 10.000 ila 1 milyon doğrulamada düşük fiyat isteyen alıcılar.

### ZeroBounce

ZeroBounce, bu rehberdeki en yüksek yayımlanmış hız sınırına ve en fazla SDK'ya sahiptir. Tekli uç noktası 3 ila 60 saniye arasında bir zaman aşımı değeri alır. Dosya API'sinin liste boyutu için belirtilmiş bir sınırı yoktur ve sonuçları bir callback URL'sine gönderebilir. Catch-all'u kendine ait bir durum olarak döndürür. Bir Verify+ seçeneği, toplu dosyalarda catch-all satırlarını ikinci bir aşamada kontrol eder. Bilinmiyor sonuçları için ücret almaz. Ayrıca karşılaştırdığımız her hacimde buradaki en pahalı API'dir.

**Uygun olduğu kullanım:** Uzun bir SDK listesi ve çok yüksek istek hacimleri isteyen ve bunların ücretini ödeyebilen ekipler.

### NeverBounce

NeverBounce tekli doğrulamalar ve callback URL'si destekleyen toplu işler sunar. Ayrıca 7 dil için SDK'ları vardır. Dokümanları hesapları aynı anda 10 iş ve günde 50 çalıştırmayla sınırlar. Catch-all adresler catchall durumuyla döner. Kredilerinin süresi satın alımdan 12 ay sonra dolar. Bu, bu grupta alışılmadık bir durumdur.

**Uygun olduğu kullanım:** SDK dillerinden biriyle çalışan ve kredileri bir yıl içinde kullanan ekipler.

### Kickbox

Kickbox tek bir toplu istekte 1 milyona kadar adres kabul eder. Bu, bu rehberdeki en yüksek sayıdır. Tekli uç noktasının varsayılan zaman aşımı 6 saniyedir ve bunu 30 saniyeye çıkarabilirsiniz. Catch-all adresleri accept_all işaretiyle risky olarak döndürür. Bilinmiyor sonuçları kredi harcamaz. Sandbox anahtarları da hiç kredi harcamadan test yapmanızı sağlar.

**Uygun olduğu kullanım:** Büyük toplu işler ve test için ücretsiz bir sandbox isteyen ekipler.

### Emailable

Emailable'ın tekli uç noktası 2 ila 10 saniye arasında bir zaman aşımı değeri alır. Kontrol zamanında bitmezse yeniden denemenizi söyleyen bir durum kodu döndürür, böylece formunuz takılı kalmaz. Toplu işler 50.000 adres alır. Daha büyük toplu işler kurumsal hesaplara açıktır. Accept-all kontrolü yanıtları yavaşlattığı için varsayılan olarak kapalıdır. Test anahtarları kredi harcamaz ve kredilerin süresi hiç dolmaz.

**Uygun olduğu kullanım:** Hızlı ve öngörülebilir yanıt süresinin en önemli olduğu kayıt formları.

### MillionVerifier

MillionVerifier, 1 milyon doğrulamada $449 ile bu rehberdeki en düşük fiyatlı API'dir. Tekli uç noktası 2 ila 60 saniye arasında bir zaman aşımı değeri alır. Toplu kontroller CSV dosyası yüklenerek yapılır ve rapor için polling yaparsınız. Catch-all adresleri catch_all olarak döndürür. SDK ve yayımlanmış bir hız sınırı listelemez.

**Uygun olduğu kullanım:** 1.000 başına fiyatın araçlardan daha önemli olduğu yüksek hacimli liste temizleme.

### Bouncer

Bouncer 100.000 adrese kadar toplu iş kabul eder ve sonuçları bir callback URL'sine gönderebilir. 1.000 ila 10.000 adreslik toplu işler önerir. Catch-all adresleri acceptAll alanıyla risky olarak döndürür. Bilinmiyor sonuçları için ücret almaz ve bir sandbox ücretsiz test yapmanızı sağlar. Bir Java SDK'sı listeler.

**Uygun olduğu kullanım:** Callback ile orta ölçekli toplu işler.

### Clearout

Clearout'un hız sınırı, satın aldığınız paketin boyutuyla artar. 10.000'lik pakette dakikada 45 istektir, 1 milyonluk pakette 190 istektir. Deep Verify özelliği catch-all adreslerde "safe to send" için evet veya hayır döndürebilir ve kesin bir yanıt 5 kredi tutar. Deep Verify liste sınırı varsayılan olarak 1.000 adrestir. Bir Node.js SDK'sı listeler.

**Uygun olduğu kullanım:** Daha küçük bir catch-all adres grubu için kesin yanıt isteyen ve bu adreslerde doğrulama başına daha yüksek maliyeti kabul eden ekipler.

### Reoon

Reoon, 10.000 ve 100.000 doğrulamada en düşük ikinci fiyata sahiptir. İki tekli modu vardır. Quick mode (hızlı mod) yarım saniyenin altında yanıt verir. Power mode (güçlü mod) tam kontrolü yapar ve birkaç saniyeden bir dakikanın üzerine kadar sürebilir. Toplu görevler 50.000 adres alır ve sırayla çalışır. Catch-all adresler catch_all olarak döner ve 1 kredi tutar. Canlı API'si önce bir hesap incelemesi gerektirir.

**Uygun olduğu kullanım:** Küçük bütçeler ve hızlı quick mode'un yeterli olduğu formlar.

### DeBounce

DeBounce 200.000 adrese kadar listeler kabul eder, ancak hesap başına aynı anda tek bir toplu iş çalıştırır. Tekli doğrulamalar aynı anda 5 çağrıya izin verir. Fiyat sayfasında catch-all doğrulama adres başına 10 kredi olarak listeleniyor. Dokümanları bilinmiyor sonuçlarının nasıl ücretlendirildiğini belirtmez.

**Uygun olduğu kullanım:** Catch-all yanıtına ihtiyaç duymayan listelerde düşük maliyetli kontroller.

### BounceBan

BounceBan catch-all ve ağ geçidi korumalı adresleri varsayılan olarak normal 1 krediyle kontrol eder. Bunu tek bir parametreyle kapatabilirsiniz. Bu durumda bu adresler ücretsiz olarak unknown döner. Standart tekli uç noktası 15 saniye bekler, ardından asenkron bir sonuca geçer. Sonuçları webhook ile gönderir veya polling yapmanıza izin verir. SDK'sı yoktur ve test kredileri e-postayla talep edildiğinde verilir.

**Uygun olduğu kullanım:** SDK'ya ihtiyaç duymayan ekipler için çok sayıda catch-all adres içeren B2B listeleri.

## Kullanım alanınıza hangi email doğrulama API'si uyar?

### Kayıt ve potansiyel müşteri formları

Zaman aşımını sizin belirlediğiniz hızlı bir tekli uç noktaya ihtiyacınız vardır. Bir form asla 30 saniye beklememelidir. Kickbox (varsayılan 6 saniye) ve Emailable (2 ila 10 saniye, yeniden deneme koduyla) bunu açıkça belgeler. Tek kullanımlık adresleri engelleyebilmek için geçici e-posta (disposable) ve rol tabanlı adres işaretlerini de kontrol edin.

### Soğuk e-posta ve B2B satış listeleri

Catch-all adresler için yanıta ihtiyacınız vardır, çünkü birçok şirket alan adı catch-all'dur. Bu adresler için risky döndüren bir API, sizi tahmin etmek veya gerçek müşteri adaylarını silmek zorunda bırakır. Yukarıdaki catch-all tablosunu kullanarak her API'nin catch-all adresler için ne döndürdüğünü ve bunun maliyetini karşılaştırın.

### CRM temizliği ve veri içe aktarmaları

Toplu işlere ve kayıtlarınızla eşleştirebileceğiniz sonuçlara ihtiyacınız vardır. Callback sayesinde polling kodu yazmanız gerekmez. Senkronizasyon işinizin sonuçları zamanında alabilmesi için sonuçların ne kadar süre saklandığını kontrol edin. CRM'iniz HubSpot veya Salesforce ise, kod yazmadan önce hazır bir entegrasyon olup olmadığına bakın.

### Veri sağlayıcıları ve SaaS platformları

Yüksek hız sınırlarına, büyük toplu işlere ve milyonlarca doğrulamada düşük fiyata ihtiyacınız vardır. Geliştirmeye başlamadan önce hacim fiyatlandırmasını ve daha yüksek bir hız sınırını yazılı olarak isteyin. Sonuçları yeniden satmayı veya ürününüzün içinde göstermeyi planlıyorsanız sağlayıcının şartlarını kontrol edin. Bizimki dahil bazı sağlayıcılar, bir sözleşme olmadan yeniden satışa izin vermez. Giggal.ai hacim fiyatlandırması ve daha yüksek sınırlar için [kurumsal mail doğrulama](/enterprise) sayfasına bakın.

## Bir email doğrulama API'sini karar vermeden önce nasıl test edersiniz?

Sağlayıcıların doğruluk iddiaları karşılaştırılamaz, bu yüzden kendi verilerinizle test edin.

1. **Ücretsiz kredi almak için kaydolun.** Yukarıdaki tablolardan iki veya üç API seçin.
2. **Sonucunu zaten bildiğiniz 100 ila 200 adreslik bir test listesi oluşturun.** Geçmiş kampanyalarda bounce olan adresleri, yanıt veren adresleri ve catch-all olduğunu bildiğiniz şirket alan adlarından bir grup adresi alın. Yalnızca işleme hakkınız olan verileri kullanın.
3. **Aynı listeyi her API'de çalıştırın.** Canlı ortamda kullanacağınız çağrı türünü kullanın: tekli veya toplu.
4. **Sonuçları sayın.** Her API için, iyi olduğunu bildiğiniz adreslerden kaçının valid döndüğünü, bounce olduğunu bildiğiniz adreslerden kaçının invalid döndüğünü ve kaçının unknown, risky veya catch-all döndüğünü sayın.
5. **Tekli doğrulamaların süresini ölçün.** Yalnızca ortalamayı değil, en yavaş yanıtı da not edin. Bir formda yavaş yanıtlar hissedilir.
6. **Harcanan kredileri kontrol edin.** Harcanan kredileri faydalı yanıt sayısıyla karşılaştırın. Kredi başına daha ucuz olan ama çok sayıda belirsiz sonuç döndüren bir API, faydalı yanıt başına daha pahalıya gelebilir.

## Email doğrulama API'leri hakkında sık sorulan sorular

### Ücretsiz bir email doğrulama API'si var mı?

Bu rehberdeki API'lerin çoğu başlangıç için ücretsiz kredi verir, genellikle 100 ila 1.000. Giggal.ai kart gerekmeden 1.000 ücretsiz kredi verir. Kickbox, Emailable ve Bouncer da kredi harcamayan test anahtarları veya bir sandbox sunar. Buradaki hiçbir sağlayıcı API üzerinden sınırsız ücretsiz doğrulama sunmaz.

### Email doğrulama API'si ne kadar tutar?

10.000 doğrulamada bu rehberdeki API'lerin fiyatı $9,90 ile $129 arasındadır. 1 milyon doğrulamada fiyat $449 ile $3.199 arasındadır. Bu da 1.000 doğrulama başına $0,45 ila $3,20 demektir. Çoğu adres başına 1 kredi alır. Bazıları catch-all kontrolleri için ek ücret alır, bazıları ise bilinmiyor sonuçları için ücret almaz.

### Email doğrulama API'si ne kadar hızlıdır?

Bu yalnızca API'ye değil, kontrol edilen e-posta sunucusuna da bağlıdır. ZeroBounce'un dokümanlarına göre tekli bir doğrulama 1 ila 30 saniye sürer. Reoon'un quick mode'u yarım saniyenin altında yanıt verir, ancak tam posta kutusu kontrolünü atlar. Formlar için bir zaman aşımı belirleyin ve süre dolduğunda ne yapılacağına karar verin.

### Email doğrulama API'si catch-all adresleri kontrol edebilir mi?

Çoğu API catch-all alan adlarını tespit eder ve catch-all, accept-all veya risky durumu döndürür. Daha azı posta kutusunun kendisini kontrol eder ve valid veya invalid döndürür. Bu rehberde BounceBan bunu 1 krediyle yapar. Giggal.ai bunu tekli doğrulamalarda 1 krediyle, toplu işlerde ise catch-all adres başına 1 ek krediyle yapar. Clearout bunu Deep Verify ile, kesin yanıt başına 5 krediyle yapar.

### Email doğrulama sıfır bounce garantisi verir mi?

Hayır. Bir posta kutusu siz kontrol ettikten sonra silinebilir. Bazı sunucular da e-postayı kabul edip daha sonra geri gönderir (bounce). Doğrulama, gönderimden önce kötü adreslerin çoğunu temizler. Adresler zamanla geçersiz hâle geldiği için her büyük gönderimden önce listeleri yeniden kontrol edin.

### Email adreslerini bir doğrulama API'sine göndermek güvenli mi?

Başka bir şirkete kişisel veri gönderiyorsunuz. Bu yüzden şirketin gizlilik politikasını, verileri nerede işlediğini ve sonuçları ne kadar süre sakladığını kontrol edin. GDPR (AB Genel Veri Koruma Tüzüğü) kapsamında, sağlayıcının bir veri işleme sözleşmesi imzalayıp imzalamadığını sorun. Yalnızca kontrol edilmesi gereken adresleri gönderin. API anahtarınızı tarayıcı kodunda değil, her zaman sunucunuzda tutun.
