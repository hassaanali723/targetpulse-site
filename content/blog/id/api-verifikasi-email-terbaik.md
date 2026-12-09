---
title: "API Verifikasi Email Terbaik di 2026: 11 API Dibandingkan berdasarkan Harga, Batas Pemakaian dan Catch-All"
seoTitle: "API Verifikasi Email Terbaik 2026: Bandingkan 11 API"
description: "Bandingkan 11 API verifikasi email: harga per 1.000 pengecekan, rate limit, ukuran batch, penanganan catch-all dan biaya hasil unknown, dari dokumen vendor."
slug: api-verifikasi-email-terbaik
date: 2026-12-10
updated: 2026-12-10
keyword: api verifikasi email terbaik
image: /blog/covers/id/api-verifikasi-email-terbaik.webp
imageAlt: "Sampul perbandingan API verifikasi email terbaik: 11 API, US$0,45 sampai US$3,20 per 1.000 pengecekan di volume 1 juta, fakta dicek pada Desember 2026"
cta: "Coba API verifikasi email Giggal.ai dengan 1.000 kredit gratis"
---

API verifikasi email terbaik bergantung pada apa yang Anda kirim lewat API itu. Formulir pendaftaran butuh pengecekan tunggal yang cepat. Tim cold email butuh jawaban untuk alamat catch-all. Penyedia data butuh rate limit yang tinggi dan harga yang rendah untuk jutaan pengecekan. Tidak ada satu API pun yang unggul di ketiganya.

Panduan ini membandingkan 11 API verifikasi email berdasarkan fakta yang bisa dicek oleh developer atau pembeli: harga untuk 10.000, 100.000 dan 1 juta pengecekan, rate limit (batas jumlah permintaan), ukuran batch, cara hasil massal dikembalikan, SDK, penanganan catch-all, dan apakah hasil unknown memakai kredit. Setiap fakta berasal dari dokumentasi API dan halaman harga milik setiap vendor, yang kami baca pada 9 dan 10 Desember 2026.

Ada dua hal yang perlu Anda ketahui sebelum membaca. Pertama, Giggal.ai membuat salah satu API ini, jadi kami juga mencantumkannya. Kami menyebut kelemahannya sejelas kelebihannya. Kedua, kami tidak menjalankan uji akurasi, dan kami tidak mengulang klaim akurasi dari vendor. Setiap vendor mengukur akurasi dengan caranya sendiri, jadi angka-angka itu tidak bisa dibandingkan. Bagian terakhir menjelaskan cara menguji akurasi sendiri dengan data Anda.

## API verifikasi email terbaik untuk setiap kebutuhan

Pilihan ini diambil langsung dari tabel di bawah. Setiap pilihan menyebut fakta yang mendasarinya.

- **Harga terendah untuk 10.000 dan 100.000 pengecekan:** Giggal.ai, yaitu US$9,90 dan US$76. Reoon berikutnya dengan US$11,90 dan US$116,40.
- **Harga terendah untuk 1 juta pengecekan:** MillionVerifier, yaitu US$449. DeBounce seharga US$750 dan Giggal.ai US$680.
- **Rate limit tertinggi yang dipublikasikan:** ZeroBounce, yaitu 80.000 permintaan setiap 10 detik pada endpoint validate.
- **SDK resmi terbanyak:** ZeroBounce, dengan library untuk 13 bahasa dan platform.
- **Batch tunggal terbesar:** Kickbox, hingga 1 juta alamat per permintaan batch.
- **Hasil valid atau invalid untuk alamat catch-all:** Giggal.ai dan BounceBan. BounceBan menagih 1 kredit. Giggal.ai menagih 1 kredit pada pengecekan tunggal, dan 1 kredit tambahan per alamat catch-all dalam tugas batch. Sebagian besar API lain mengembalikan status catch-all atau risky sebagai gantinya.
- **Hasil massal dikirim ke server Anda lewat callback:** ZeroBounce, NeverBounce, Kickbox, Emailable, Bouncer dan BounceBan. API lainnya mengharuskan Anda melakukan polling untuk mengambil hasil.

## Apa yang dilakukan API verifikasi email

API verifikasi email mengecek apakah sebuah alamat email bisa menerima email. Kode Anda mengirim sebuah alamat, lalu API mengembalikan status seperti valid, invalid atau unknown, ditambah flag yang menjelaskan alamat itu.

Pengecekan berjalan dalam beberapa langkah. API mengecek sintaks lebih dulu. Lalu API mencari MX record domain itu untuk menemukan server emailnya. Lalu API terhubung ke server itu dan menanyakan apakah kotak masuknya ada. API menutup koneksi sebelum email apa pun dikirim, jadi pemilik alamat itu tidak pernah menerima apa pun.

Sebagian besar API menawarkan dua cara pemanggilan:

- **Pengecekan tunggal (real time).** Anda mengirim satu alamat dan mendapat hasilnya dalam respons yang sama. Cara ini cocok untuk formulir pendaftaran, formulir lead capture, dan impor CRM yang berisi sedikit data.
- **Tugas massal atau batch.** Anda mengirim satu daftar dalam satu permintaan. API memprosesnya di latar belakang, dan Anda mengambil hasilnya nanti. Cara ini cocok untuk membersihkan daftar email dan impor dalam jumlah besar.

## API verifikasi email vs API validasi email

Orang memakai kedua nama itu untuk hal yang sama. Vendor juga mencampurnya. ZeroBounce menyebut produknya "email validation API", sedangkan Kickbox menyebut produk sejenis "verification API".

Jika keduanya dibedakan, perbedaannya seperti ini. Validasi sering berarti pengecekan yang tidak butuh server email, seperti pengecekan sintaks, domain dan domain email sekali pakai. Pengecekan ini cepat, jadi cocok untuk formulir. Verifikasi berarti pengecekan penuh, termasuk koneksi ke server email untuk memastikan kotak masuknya ada. Setiap API di panduan ini melakukan pengecekan penuh. Jika kebutuhan utama Anda adalah mengecek alamat saat pengguna mengetiknya, lihat [API validasi email](/email-validation-api) kami untuk pengecekan di formulir.

## Cara memilih API verifikasi email: 9 hal yang perlu dibandingkan

### 1. Status hasil

Setiap API mengembalikan satu status utama. Namanya berbeda-beda. Kickbox, Emailable, Bouncer dan BounceBan memakai deliverable, undeliverable, risky dan unknown. ZeroBounce memakai valid, invalid, catch-all, unknown, spamtrap, abuse dan do_not_mail. NeverBounce memakai valid, invalid, disposable, catchall dan unknown.

Baca dokumentasi untuk setiap status sebelum Anda menulis kode. Kode Anda butuh aturan untuk masing-masing status: kirim, hapus, atau cek lagi nanti.

### 2. Cara API menangani alamat catch-all

Domain catch-all menerima email untuk setiap alamat, nyata atau tidak. Karena itu, pengecekan biasa tidak bisa membedakan kotak masuk yang nyata dari alamat yang salah ketik. Sebagian besar API mengembalikan status seperti catch-all, accept-all atau risky untuk alamat ini dan menyerahkan keputusannya kepada Anda.

Hal ini paling penting untuk daftar B2B. Banyak domain perusahaan berjalan sebagai catch-all, jadi bagian yang besar dari daftar sales bisa kembali tanpa jawaban yang jelas. Beberapa API melakukan lebih dari itu. API tersebut mengecek apakah kotak masuknya ada, lalu mengembalikan valid atau invalid. Cek dua hal di dokumentasi: apakah API memberi jawaban pasti untuk alamat catch-all, dan apakah itu memakan biaya tambahan. Panduan kami tentang [apa itu alamat email catch-all](/blog/what-is-a-catch-all-email-address) menjelaskan cara kerjanya.

### 3. Apakah hasil unknown memakai kredit

Hasil unknown (tidak diketahui) berarti server email tidak memberi jawaban yang jelas. Sebagian besar API di panduan ini tidak menagihnya, atau mengembalikan kreditnya. Beberapa API tidak menyebutkannya. Jika daftar Anda punya banyak hasil unknown, hal ini mengubah biaya nyata Anda per jawaban yang berguna.

### 4. Harga di volume Anda

Harga per 1.000 pengecekan turun saat Anda membeli lebih banyak, dan penurunannya berbeda di setiap vendor. Selisihnya besar. Untuk 1 juta pengecekan, harga API di panduan ini berkisar dari US$449 sampai US$3.199. Bandingkan harga di volume yang benar-benar akan Anda pakai, bukan harga awalnya.

### 5. Rate limit

Rate limit membatasi berapa banyak permintaan yang bisa Anda kirim dalam satu jangka waktu. Formulir pendaftaran hanya butuh beberapa permintaan per detik. Platform yang memverifikasi jutaan data per hari butuh jauh lebih banyak. Cek batas untuk pengecekan tunggal dan untuk tugas batch secara terpisah, karena banyak API menetapkan batas keduanya secara terpisah. Tanyakan apakah vendor menaikkan batas untuk akun bervolume tinggi.

### 6. Ukuran batch dan cara hasil dikembalikan

Ukuran batch yang dipublikasikan di panduan ini berkisar dari 50.000 alamat per permintaan sampai 1 juta, dan API file ZeroBounce tidak menyebutkan batas. Hasil dikembalikan dengan salah satu dari dua cara. Dengan callback (disebut juga webhook), API mengirim hasil ke URL di server Anda saat tugas selesai. Dengan polling, kode Anda menanyakan status tugas ke API setiap beberapa detik sampai tugas selesai. Callback butuh lebih sedikit kode untuk dijalankan. Polling tidak butuh URL publik di sisi Anda.

### 7. SDK dan autentikasi

SDK resmi membuat Anda tidak perlu menulis kode HTTP. ZeroBounce mencantumkan 13. Beberapa API tidak mencantumkan satu pun, dan Anda memanggilnya sebagai endpoint REST biasa. Itu tidak sulit, tetapi cek cara API key (kunci API) dikirim. Beberapa API menerimanya di query string URL. API key di URL bisa tercatat di log server, jadi header lebih aman.

### 8. Kredit gratis dan mode uji

Sebagian besar vendor memberi 100 sampai 1.000 kredit gratis. Beberapa juga menawarkan sandbox atau test key (kunci uji) yang tidak memakai kredit. Test key memungkinkan Anda membangun dan menguji integrasi tanpa membayar setiap kali menjalankannya.

### 9. Apakah kredit kedaluwarsa

Sebagian besar vendor di panduan ini menyatakan bahwa kredit pay-as-you-go mereka tidak pernah kedaluwarsa. Kredit NeverBounce kedaluwarsa 12 bulan setelah pembelian. Hal ini penting jika Anda membeli paket besar untuk mendapatkan harga per 1.000 yang lebih rendah.

## Perbandingan harga API verifikasi email

Harga pay-as-you-go (bayar sesuai pemakaian) reguler dari halaman harga setiap vendor, dibaca pada 9 dan 10 Desember 2026. Ini adalah paket kredit sekali beli, bukan paket bulanan. Harga promo yang berlaku dalam waktu terbatas tidak dimasukkan.

| API | 10.000 pengecekan | 100.000 pengecekan | 1.000.000 pengecekan | Per 1.000 di 1 juta | Pembelian terkecil |
|---|---|---|---|---|---|
| Giggal.ai | US$9,90 | US$76 | US$680 | US$0,68 | 3.000 kredit seharga US$5 |
| MillionVerifier | US$39 | US$149 | US$449 | US$0,45 | 10.000 kredit seharga US$39 |
| DeBounce | US$25 | US$135 | US$750 | US$0,75 | 5.000 kredit seharga US$15 |
| Reoon | US$11,90 | US$116,40 | US$972 | US$0,97 | 10.000 kredit seharga US$11,90 |
| Clearout | US$65 | US$400 | US$1.400 | US$1,40 | 5.000 kredit seharga US$40 |
| BounceBan | sekitar US$40 | sekitar US$300 | sekitar US$1.700 | sekitar US$1,70 | 10.000 kredit |
| Bouncer | US$60 | US$400 | US$2.000 | US$2,00 | 1.000 kredit seharga US$8 |
| Emailable | US$60 | US$420 | US$2.100 | US$2,10 | 5.000 kredit |
| NeverBounce | US$50 | US$400 | US$2.500 | US$2,50 | 1.000 kredit seharga US$8 |
| Kickbox | US$70 | US$500 | US$2.999 | US$3,00 | 500 kredit seharga US$5 |
| ZeroBounce | US$129 | US$649 | US$3.199 | US$3,20 | 2.000 kredit seharga US$39 |

BounceBan memublikasikan harga per kredit untuk setiap volume pada sebuah slider, jadi total di atas adalah hitungan kami sendiri dari tarif tersebut. Clearout menampilkan harganya sebagai "onwards" (mulai dari). Jika dokumentasi menyebutkannya, satu pengecekan API standar memakan 1 kredit, sama seperti di aplikasi web vendor.

## Perbandingan penanganan catch-all dan tagihan hasil unknown

Tabel ini menunjukkan apa yang dikembalikan setiap API untuk alamat catch-all dan apakah Anda membayar untuk hasil unknown, sesuai pernyataan dokumentasi dan halaman harga setiap vendor.

| API | Yang dikembalikan API untuk alamat catch-all | Hasil unknown |
|---|---|---|
| Giggal.ai | Valid atau invalid, dengan skor catch-all dari 0 sampai 100. Sudah termasuk dalam 1 kredit pada pengecekan tunggal. Tugas batch mengecek alamat catch-all dalam tugas kedua dengan biaya 1 kredit per alamat. | Kredit dikembalikan |
| BounceBan | Memverifikasi alamat catch-all dan alamat yang dilindungi gateway secara default dengan biaya 1 kredit. Anda bisa mematikan fitur ini, dan alamat tersebut lalu mengembalikan unknown dengan biaya 0 kredit. | Kredit dikembalikan pada pengecekan massal; pengecekan tunggal memakan 1 kredit |
| ZeroBounce | Status catch-all. Opsi Verify+ yang terpisah menjalankan fase kedua pada baris catch-all di file massal; harganya tidak disebutkan di dokumentasi. | Tidak ditagih |
| Clearout | Status catch-all. Fitur Deep Verify-nya bisa mengembalikan jawaban safe to send (aman dikirim) berupa ya atau tidak, dengan biaya 5 kredit untuk ya atau tidak dan 1 kredit untuk risky. | Tidak ditagih |
| MillionVerifier | Hasil catch_all. Halaman utamanya menyatakan verifikasi catch-all sudah termasuk tanpa biaya tambahan. | Kredit dikembalikan |
| Kickbox | Risky, dengan flag accept_all | Tidak ditagih |
| Emailable | Risky, dengan field accept_all. Pengecekan accept-all nonaktif secara default. | Kredit dikembalikan saat daftar selesai diproses |
| Bouncer | Risky, dengan field acceptAll | Tidak ditagih |
| NeverBounce | Status catchall | Tidak disebutkan |
| Reoon | Status catch_all, ditagih 1 kredit | Kredit dikembalikan |
| DeBounce | Opsi gsuite mendeteksi accept-all pada domain Google Workspace. Halaman harganya mencantumkan validasi catch-all seharga 10 kredit per alamat. | Tidak disebutkan |

## Perbandingan rate limit, tugas batch dan SDK

| API | Rate limit yang dipublikasikan | Ukuran batch | Hasil massal | SDK resmi |
|---|---|---|---|---|
| ZeroBounce | 80.000 permintaan per 10 detik pada validate | Tidak ada batas yang disebutkan pada API file | Callback atau polling | 13, termasuk Python, JavaScript, Java, PHP, Go, C# dan Ruby |
| Kickbox | 8.000 permintaan per menit, dan 25 permintaan paralel per IP | Hingga 1 juta alamat | Callback atau polling | Node.js, PHP, Python, Ruby |
| Emailable | 25 per detik pada verify, 5 per detik pada batch | 50.000 alamat | Callback atau polling | Ruby, Node.js, Python, dan sebuah CLI |
| Bouncer | 1.000 per menit pada pengecekan real time | 100.000 alamat | Callback atau polling | Java |
| BounceBan | 25 per detik pada pengecekan tunggal, 3 per detik pada pengecekan massal | Sekitar 500.000 disarankan; CSV hingga 25 MB | Webhook atau polling | Tidak ada |
| NeverBounce | 10 tugas sekaligus dan 50 kali proses per hari; batas per detik tidak disebutkan | 25 MB per permintaan | Callback atau polling | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Clearout | 45 sampai 190 permintaan per menit, tergantung ukuran paket | Tidak disebutkan | Polling | Node.js |
| DeBounce | 5 panggilan sekaligus | 200.000 alamat, satu tugas massal dalam satu waktu | Polling | Tidak ada yang disebutkan |
| Reoon | 5 thread sekaligus pada pengecekan tunggal | 50.000 alamat, satu tugas dalam satu waktu | Polling | Tidak ada |
| MillionVerifier | Tidak disebutkan | Tidak disebutkan | Polling | Tidak ada |
| Giggal.ai | 300 permintaan per 15 menit; 30 tugas batch per 15 menit; dinaikkan per akun atas permintaan | 50.000 alamat | Polling | Tidak ada; server MCP, Zapier dan n8n |

## 11 API verifikasi email, satu per satu

### Giggal.ai

Giggal.ai adalah produk kami sendiri. [API verifikasi email](/email-verification-api) miliknya punya endpoint untuk pengecekan tunggal dan endpoint batch untuk hingga 50.000 alamat per tugas. Untuk alamat catch-all dan alamat yang dilindungi gateway, API ini mengecek apakah kotak masuknya ada dan mengembalikan valid atau invalid dengan skor, bukan status risky. Kredit untuk hasil unknown dikembalikan, dan kredit tidak pernah kedaluwarsa. Akun baru mendapat 1.000 kredit gratis tanpa kartu kredit.

Kelemahannya ada pada rate limit dan perangkat pendukung. Batas standar 300 permintaan setiap 15 menit adalah yang terendah di panduan ini. Batas ini dinaikkan per akun untuk pengguna bervolume tinggi, tetapi Anda harus memintanya. Tidak ada SDK resmi dan tidak ada callback untuk batch, jadi kode Anda melakukan polling untuk mengambil hasil. Hasil batch disimpan selama 48 jam.

**Cocok untuk:** daftar sales B2B dan cold email dengan banyak alamat catch-all, serta pembeli yang menginginkan harga rendah untuk 10.000 sampai 1 juta pengecekan.

### ZeroBounce

ZeroBounce punya rate limit tertinggi yang dipublikasikan dan SDK terbanyak di panduan ini. Endpoint tunggalnya menerima timeout dari 3 sampai 60 detik. API file-nya tidak menyebutkan batas ukuran daftar dan bisa mengirim hasil ke URL callback. API ini mengembalikan catch-all sebagai status tersendiri. Opsi Verify+ mengecek baris catch-all dalam fase kedua pada file massal. ZeroBounce tidak menagih hasil unknown. ZeroBounce juga API termahal di sini di setiap volume yang kami bandingkan.

**Cocok untuk:** tim yang menginginkan daftar SDK yang panjang dan volume permintaan yang sangat tinggi, dan sanggup membayarnya.

### NeverBounce

NeverBounce menawarkan pengecekan tunggal dan tugas massal dengan URL callback, ditambah SDK untuk 7 bahasa. Dokumentasinya membatasi akun pada 10 tugas sekaligus dan 50 kali proses per hari. Alamat catch-all dikembalikan dengan status catchall. Kreditnya kedaluwarsa 12 bulan setelah pembelian, hal yang tidak biasa di kelompok ini.

**Cocok untuk:** tim yang bekerja dengan salah satu bahasa SDK-nya dan memakai kredit dalam satu tahun.

### Kickbox

Kickbox menerima hingga 1 juta alamat dalam satu permintaan batch, yang terbanyak di panduan ini. Endpoint tunggalnya punya timeout default 6 detik yang bisa Anda naikkan sampai 30. Alamat catch-all dikembalikan sebagai risky dengan flag accept_all. Hasil unknown tidak memakai kredit, dan sandbox key memungkinkan Anda menguji tanpa memakai kredit sama sekali.

**Cocok untuk:** tugas batch besar dan tim yang menginginkan sandbox gratis untuk pengujian.

### Emailable

Endpoint tunggal Emailable menerima timeout dari 2 sampai 10 detik. Jika pengecekan belum selesai tepat waktu, API mengembalikan kode status yang meminta Anda mencoba lagi, jadi formulir Anda tidak macet. Tugas batch menampung 50.000 alamat, dan batch yang lebih besar tersedia untuk akun enterprise. Pengecekan accept-all nonaktif secara default karena memperlambat respons. Test key tidak memakai kredit, dan kredit tidak pernah kedaluwarsa.

**Cocok untuk:** formulir pendaftaran yang paling membutuhkan waktu respons yang cepat dan bisa diperkirakan.

### MillionVerifier

MillionVerifier adalah API dengan harga terendah di panduan ini untuk 1 juta pengecekan, yaitu US$449. Endpoint tunggalnya menerima timeout dari 2 sampai 60 detik. Pengecekan massal berjalan dengan mengunggah file CSV, dan Anda melakukan polling untuk mengambil laporannya. API ini mengembalikan alamat catch-all sebagai catch_all. MillionVerifier tidak mencantumkan SDK dan tidak memublikasikan rate limit.

**Cocok untuk:** membersihkan daftar bervolume tinggi saat harga per 1.000 lebih penting daripada perangkat pendukung.

### Bouncer

Bouncer menerima batch hingga 100.000 alamat dan bisa mengirim hasil ke URL callback. Bouncer menyarankan batch berisi 1.000 sampai 10.000 alamat. Alamat catch-all dikembalikan sebagai risky dengan field acceptAll. Bouncer tidak menagih hasil unknown, dan sandbox memungkinkan Anda menguji secara gratis. Bouncer mencantumkan SDK Java.

**Cocok untuk:** pekerjaan batch berukuran menengah dengan callback.

### Clearout

Rate limit Clearout naik sesuai ukuran paket yang Anda beli, dari 45 permintaan per menit pada paket 10.000 sampai 190 pada paket 1 juta. Fitur Deep Verify-nya bisa mengembalikan jawaban safe to send berupa ya atau tidak untuk alamat catch-all, dengan biaya 5 kredit untuk jawaban pasti. Batas daftar Deep Verify adalah 1.000 alamat secara default. Clearout mencantumkan SDK Node.js.

**Cocok untuk:** tim yang butuh jawaban pasti untuk sekumpulan kecil alamat catch-all dan menerima biaya per pengecekan yang lebih tinggi untuk itu.

### Reoon

Reoon punya harga terendah kedua untuk 10.000 dan 100.000 pengecekan. Reoon punya dua mode pengecekan tunggal. Quick mode (mode cepat) menjawab dalam waktu kurang dari setengah detik. Power mode (mode lengkap) melakukan pengecekan penuh dan bisa memakan waktu dari beberapa detik sampai lebih dari satu menit. Tugas batch menampung 50.000 alamat dan berjalan satu per satu. Alamat catch-all dikembalikan sebagai catch_all dan memakan 1 kredit. API live-nya membutuhkan peninjauan akun lebih dulu.

**Cocok untuk:** anggaran kecil, dan formulir yang hanya butuh quick mode yang cepat.

### DeBounce

DeBounce menerima daftar hingga 200.000 alamat, tetapi hanya menjalankan satu tugas massal per akun dalam satu waktu. Pengecekan tunggal mengizinkan 5 panggilan sekaligus. Validasi catch-all tercantum di halaman harganya seharga 10 kredit per alamat. Dokumentasinya tidak menyebutkan cara hasil unknown ditagih.

**Cocok untuk:** pengecekan berbiaya rendah pada daftar yang tidak butuh jawaban untuk alamat catch-all.

### BounceBan

BounceBan mengecek alamat catch-all dan alamat yang dilindungi gateway secara default, dengan biaya normal 1 kredit. Anda bisa mematikannya dengan satu parameter, dan alamat tersebut lalu mengembalikan unknown tanpa biaya. Endpoint tunggal standarnya menunggu 15 detik, lalu beralih ke hasil async. BounceBan mengirim hasil lewat webhook atau membiarkan Anda melakukan polling. BounceBan tidak punya SDK, dan kredit uji diberikan atas permintaan lewat email.

**Cocok untuk:** daftar B2B dengan banyak alamat catch-all, untuk tim yang tidak butuh SDK.

## API verifikasi email yang cocok untuk kebutuhan Anda

### Formulir pendaftaran dan lead capture

Anda butuh endpoint tunggal yang cepat dengan timeout yang Anda kendalikan. Formulir tidak boleh menunggu 30 detik. Kickbox (default 6 detik) dan Emailable (2 sampai 10 detik, dengan kode retry) mendokumentasikan hal ini dengan jelas. Cek juga flag untuk email sekali pakai dan alamat berbasis peran, agar Anda bisa memblokir alamat buangan.

### Daftar cold email dan sales B2B

Anda butuh jawaban untuk alamat catch-all, karena banyak domain perusahaan berjenis catch-all. API yang mengembalikan risky untuk alamat itu membuat Anda harus menebak, atau menghapus calon pembeli yang nyata. Bandingkan apa yang dikembalikan setiap API untuk alamat catch-all dan berapa biayanya, dengan memakai tabel catch-all di atas.

### Pembersihan CRM dan impor data

Anda butuh tugas batch, dan hasil yang bisa Anda cocokkan kembali dengan data Anda. Callback menghemat kode polling. Cek berapa lama hasil disimpan, agar tugas sinkronisasi Anda bisa mengambilnya tepat waktu. Jika CRM Anda adalah HubSpot atau Salesforce, cek apakah sudah ada integrasi siap pakai sebelum Anda menulis kode.

### Penyedia data dan platform SaaS

Anda butuh rate limit yang tinggi, batch yang besar, dan harga yang rendah untuk jutaan pengecekan. Minta harga volume dan rate limit yang lebih tinggi secara tertulis sebelum Anda membangun integrasi. Jika Anda berencana menjual kembali hasil verifikasi atau menampilkannya di dalam produk Anda, cek syarat dan ketentuan vendor. Beberapa vendor, termasuk kami, tidak mengizinkan penjualan kembali tanpa perjanjian. Untuk harga volume Giggal.ai dan batas yang lebih tinggi, lihat [verifikasi email enterprise](/enterprise).

## Cara menguji API verifikasi email sebelum Anda memutuskan

Klaim akurasi vendor tidak bisa dibandingkan, jadi ujilah dengan data Anda sendiri.

1. **Daftar untuk mendapatkan kredit gratis** di dua atau tiga API dari tabel di atas.
2. **Buat daftar uji berisi 100 sampai 200 alamat** yang jawabannya sudah Anda ketahui. Ambil alamat yang bounce di kampanye sebelumnya, alamat yang pernah membalas, dan sekumpulan alamat dari domain perusahaan yang Anda tahu berjenis catch-all. Pakai hanya data yang berhak Anda proses.
3. **Jalankan daftar yang sama di setiap API.** Pakai jenis panggilan yang sama dengan yang akan Anda pakai di produksi, tunggal atau batch.
4. **Hitung hasilnya.** Untuk setiap API, hitung berapa alamat yang diketahui baik kembali sebagai valid, berapa alamat yang diketahui bounce kembali sebagai invalid, dan berapa yang kembali sebagai unknown, risky atau catch-all.
5. **Ukur waktu pengecekan tunggal.** Catat respons yang paling lambat, bukan hanya rata-ratanya. Di formulir, respons yang lambat itulah yang terasa.
6. **Cek kredit yang terpakai.** Bandingkan kredit yang terpakai dengan jumlah jawaban yang berguna. API yang lebih murah per kredit tetapi mengembalikan banyak hasil yang tidak jelas bisa lebih mahal per jawaban yang berguna.

## Pertanyaan yang sering diajukan tentang API verifikasi email

### Apakah ada API verifikasi email gratis?

Sebagian besar API di panduan ini memberi kredit gratis untuk memulai, biasanya 100 sampai 1.000. Giggal.ai memberi 1.000 kredit gratis tanpa kartu kredit. Kickbox, Emailable dan Bouncer juga menawarkan test key atau sandbox yang tidak memakai kredit. Tidak ada vendor di sini yang menawarkan pengecekan gratis tanpa batas lewat API.

### Berapa biaya API verifikasi email?

Untuk 10.000 pengecekan, API di panduan ini berharga dari US$9,90 sampai US$129. Untuk 1 juta pengecekan, harganya dari US$449 sampai US$3.199, atau US$0,45 sampai US$3,20 per 1.000. Sebagian besar menagih 1 kredit per alamat. Beberapa menagih biaya tambahan untuk pengecekan catch-all, dan beberapa tidak menagih hasil unknown.

### Seberapa cepat API verifikasi email?

Kecepatannya bergantung pada server email yang dicek, bukan hanya pada API. Dokumentasi ZeroBounce menyebutkan satu pengecekan tunggal memakan waktu 1 sampai 30 detik. Quick mode Reoon menjawab dalam waktu kurang dari setengah detik, tetapi melewati pengecekan kotak masuk secara penuh. Untuk formulir, atur timeout dan tentukan apa yang dilakukan saat waktunya habis.

### Bisakah API verifikasi email mengecek alamat catch-all?

Sebagian besar API mendeteksi domain catch-all dan mengembalikan status catch-all, accept-all atau risky. Lebih sedikit API yang mengecek kotak masuknya sendiri dan mengembalikan valid atau invalid. Di panduan ini, BounceBan melakukannya dengan biaya 1 kredit. Giggal.ai melakukannya dengan biaya 1 kredit pada pengecekan tunggal, dan 1 kredit tambahan per alamat catch-all dalam tugas batch. Clearout melakukannya dengan Deep Verify, dengan biaya 5 kredit per jawaban pasti.

### Apakah verifikasi email menjamin nol bounce?

Tidak. Kotak masuk bisa dihapus setelah Anda mengeceknya, dan beberapa server menerima email lalu baru mengirim bounce belakangan. Verifikasi menghapus sebagian besar alamat yang buruk sebelum Anda mengirim. Cek ulang daftar sebelum setiap pengiriman besar, karena alamat bisa menjadi tidak aktif seiring waktu.

### Apakah aman mengirim alamat email ke API verifikasi?

Anda mengirim data pribadi ke perusahaan lain, jadi cek kebijakan privasinya, di mana perusahaan itu memproses data, dan berapa lama hasil disimpan. Berdasarkan GDPR, tanyakan apakah vendor mau menandatangani perjanjian pemrosesan data (data processing agreement). Kirim hanya alamat yang perlu Anda cek, dan simpan API key Anda di server, jangan pernah di kode browser.
