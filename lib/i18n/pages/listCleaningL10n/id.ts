import type { ListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'

// Indonesian additions to the email list cleaning page (December 2026 update).
// Merged over the id block in listCleaningStrings.ts. English source: the en block there.
// removesRows and faqs replace the whole arrays of the id block.
export const l10n: Partial<ListCleaningStrings> = {
  largeTitle: 'Layanan verifikasi daftar email untuk daftar besar',
  largeParas: [
    'Setiap file yang Anda unggah bisa berisi hingga 50.000 alamat. Akun standar bisa mengantrekan 2 file sekaligus, jadi daftar berisi 500.000 kontak diunggah sebagai 10 file. Hasilnya dikembalikan per file, dan Anda bisa mengunduh setiap file sebagai CSV, Excel, atau JSON.',
    'Untuk daftar yang berubah setiap hari, pakai API, bukan file. Satu tugas batch berisi hingga 50.000 alamat, dan API key standar bisa memulai 30 tugas batch setiap 15 menit.',
    'Pada volume besar, harga per alamat turun. Paket 1.000.000 kredit seharga US$680. Dengan langganan tahunan, volume bulanan yang sama seharga US$408 per bulan, atau sekitar US$0,41 per 1.000 email.',
    'Membersihkan lebih dari 1 juta email per bulan, atau menjalankan agensi atau bisnis data? Paket [verifikasi email enterprise](/enterprise) kami menambahkan harga volume khusus, batas API yang lebih tinggi, lebih banyak file sekaligus, dan IP pool verifikasi tersendiri.',
  ],

  chooseTitle: 'Cara memilih layanan membersihkan daftar email terbaik',
  chooseIntro:
    'Setiap layanan membersihkan daftar email mengklaim akurasi tinggi. Tujuh pengecekan ini menunjukkan perbedaan yang sebenarnya. Uji dua atau tiga layanan pada sampel yang sama dari daftar Anda sendiri sebelum membeli.',
  chooseCols: ['Yang perlu dicek', 'Kenapa ini penting', 'Giggal.ai'],
  chooseRows: [
    ['Hasil catch-all', 'Di daftar B2B, banyak alamat berada di domain catch-all. Layanan yang menandainya berisiko membuat Anda harus menebak.', 'Valid atau tidak valid untuk setiap alamat catch-all'],
    ['Hasil secure email gateway', 'Proofpoint, Mimecast, dan gateway serupa menyembunyikan kotak masuk. Banyak layanan memberi hasil tidak diketahui untuk alamat ini.', 'Valid atau tidak valid, dengan 15 gateway yang terdeteksi'],
    ['Harga per alamat pada volume Anda', 'Bandingkan biaya untuk ukuran daftar Anda yang sebenarnya, bukan untuk paket terkecil.', 'Dari US$0,0017 turun hingga US$0,0007 per kredit'],
    ['Biaya tambahan untuk alamat yang sulit dicek', 'Beberapa layanan memotong lebih banyak kredit untuk pengecekan catch-all.', '1 kredit untuk setiap alamat'],
    ['Masa berlaku kredit', 'Kredit yang kedaluwarsa memaksa Anda membeli lagi untuk daftar berikutnya.', 'Kredit tidak pernah kedaluwarsa'],
    ['Ukuran dan format file', 'Daftar besar butuh file besar atau API.', 'CSV atau Excel hingga 50.000 per file, ditambah API'],
    ['Uji gratis', 'Anda sebaiknya menguji pada data Anda sendiri sebelum membayar.', '1.000 kredit gratis, tanpa kartu kredit'],
  ],

  removesRows: [
    {
      result: 'Tidak valid',
      meaning: 'Kotak masuk atau domainnya tidak ada. Mengirim ke alamat ini menyebabkan hard bounce.',
      action: 'Hapus',
    },
    {
      result: 'Email sekali pakai',
      meaning: 'Kotak masuk sementara dari layanan seperti Mailinator atau 10MinuteMail. Alamat ini akan segera hilang.',
      action: 'Hapus',
    },
    {
      result: 'Alamat berbasis peran',
      meaning: 'Kotak masuk bersama seperti info@, sales@, atau support@. Jarang milik pengambil keputusan.',
      action: 'Hapus untuk outreach, simpan untuk daftar dukungan pelanggan',
    },
    {
      result: 'Alamat ganda',
      meaning: 'Alamat yang sama muncul lebih dari satu kali.',
      action: 'Simpan satu salinan',
    },
    {
      result: 'Catch-all, sudah dicek',
      meaning: 'Domain ini menerima semua alamat. Giggal mengecek kotak masuk di baliknya.',
      action: 'Simpan jika valid, hapus jika tidak valid',
    },
    {
      result: 'Webmail gratis',
      meaning: 'Alamat pribadi Gmail, Outlook, atau Yahoo, bukan alamat kantor.',
      action: 'Simpan untuk daftar B2C, tinjau untuk outreach B2B',
    },
  ],

  faqs: [
    {
      q: 'Apa yang dilakukan layanan membersihkan daftar email?',
      a: 'Layanan ini mengecek setiap alamat di daftar Anda dan menghapus alamat yang akan bounce atau merusak deliverability (tingkat keterkiriman email): alamat tidak valid, email sekali pakai, alamat ganda, dan alamat berbasis peran. Giggal juga memberi hasil valid atau tidak valid untuk alamat catch-all, bukan menandainya berisiko.',
    },
    {
      q: 'Berapa biaya membersihkan daftar email?',
      a: 'Satu kredit per alamat, termasuk pemeriksaan catch-all. 10.000 alamat seharga US$9,90, dan 1.000 kredit pertama Anda gratis. Kredit tidak pernah kedaluwarsa.',
    },
    {
      q: 'Bisakah saya membersihkan daftar email secara gratis?',
      a: 'Bisa, hingga 1.000 alamat. Setiap akun baru mendapat 1.000 kredit gratis, tanpa kartu kredit, dan kredit itu tidak pernah kedaluwarsa. Setelah itu, 10.000 alamat seharga US$9,90.',
    },
    {
      q: 'Berapa lama proses membersihkan daftar email?',
      a: 'Sebagian besar daftar selesai dalam beberapa menit.',
    },
    {
      q: 'Apakah kontak saya akan menerima email?',
      a: 'Tidak. Pemeriksaan berkomunikasi dengan server email penerima dan berhenti sebelum ada pesan yang dikirim. Kontak Anda tidak melihat apa pun.',
    },
    {
      q: 'Apa yang terjadi pada alamat catch-all?',
      a: 'Setiap alamat catch-all dicek dan mendapat hasil valid atau tidak valid, seharga 1 kredit yang sama. Anda menyimpan kontak asli dan membuang alamat yang sudah mati.',
    },
    {
      q: 'File apa yang bisa saya unggah?',
      a: 'CSV atau Excel, hingga 50.000 alamat per file. Anda mengunduh daftar yang bersih sebagai file CSV.',
    },
    {
      q: 'Apakah email scrubbing sama dengan membersihkan daftar email?',
      a: 'Ya. Email scrubbing, membersihkan daftar, dan email hygiene semuanya berarti pekerjaan yang sama: menghapus alamat yang tidak akan menerima email Anda.',
    },
    {
      q: 'Bisakah Giggal membersihkan daftar berisi 1 juta email?',
      a: 'Bisa. Unggah daftar itu sebagai beberapa file berisi hingga 50.000 alamat, atau kirim melalui API dalam tugas batch dengan ukuran yang sama. Untuk lebih dari 1 juta email per bulan, lihat paket enterprise kami untuk harga volume dan batas yang lebih tinggi.',
    },
    {
      q: 'Apa layanan membersihkan daftar email terbaik?',
      a: 'Layanan terbaik adalah layanan yang memberi hasil jelas pada daftar Anda sendiri, dengan harga yang sesuai dengan volume Anda. Cek cara layanan itu menangani alamat catch-all dan alamat di balik gateway, apakah kreditnya bisa kedaluwarsa, dan berapa biayanya untuk ukuran daftar Anda. Lalu uji dua atau tiga layanan pada sampel yang sama.',
    },
  ],
}
