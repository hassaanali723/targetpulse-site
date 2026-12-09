import type { CrmCleaningStrings } from './types'

// Indonesian. Translated from en.ts, which is the binding source.
export const id: CrmCleaningStrings = {
  metaTitle: 'Pembersihan Data CRM: Panduan Kebersihan CRM | Giggal.ai',
  description:
    'Pembersihan data CRM dalam 7 langkah: cari data buruk, cek tiap email, simpan kontak catch-all, dan buat jadwal kebersihan CRM di HubSpot, Salesforce, atau CSV.',
  ogTitle: 'Pembersihan Data CRM: Panduan Kebersihan CRM',
  ogAlt: 'Pembersihan data CRM dan kebersihan CRM dengan Giggal.ai',
  crumb: 'Pembersihan data CRM',

  softwareName: 'Pembersihan Data CRM Giggal.ai',
  softwareSubCategory: 'Pembersihan Data CRM dan Verifikasi Email',
  softwareDescription:
    'Verifikasi setiap alamat email di CRM Anda. Bersihkan kontak HubSpot secara langsung, atau Salesforce dan CRM lain melalui CSV, Zapier, atau n8n. Alamat catch-all mendapat hasil valid atau tidak valid.',
  softwareFeatures: [
    'Integrasi HubSpot langsung yang menulis hasil ke lima properti kontak',
    'Unggah CSV dan Excel untuk ekspor dari Salesforce, Pipedrive, dan CRM lain',
    'Hasil valid atau tidak valid untuk alamat catch-all dan alamat yang dilindungi SEG',
    'Tanda untuk email sekali pakai, alamat berbasis peran, dan webmail gratis',
    'Zapier, n8n, dan REST API untuk mengecek data baru',
    '1.000 kredit gratis tanpa kartu kredit',
  ],

  h1Lead: 'Pembersihan data CRM dan',
  h1Highlight: 'kebersihan CRM',
  heroIntro:
    'Pembersihan data CRM berarti menemukan dan memperbaiki data yang buruk di CRM Anda: alamat email yang sudah mati, data duplikat, format yang berantakan, dan field yang kosong. Panduan ini menunjukkan seluruh proses pembersihan, langkah demi langkah. Giggal.ai mengerjakan bagian email: Giggal.ai memverifikasi setiap alamat di HubSpot, Salesforce, atau file CSV, termasuk kontak catch-all.',
  ctaPrimary: 'Bersihkan ekspor CRM gratis',
  ctaSteps: 'Lihat 7 langkahnya',
  heroChecks: [
    'Integrasi HubSpot langsung',
    'Salesforce melalui CSV, Zapier, atau n8n',
    'Kontak catch-all mendapat hasil valid atau tidak valid',
    '1.000 kredit gratis, tanpa kartu kredit',
  ],

  defTitle: 'Apa itu pembersihan data CRM?',
  defParas: [
    'Pembersihan data CRM (CRM data cleansing) adalah proses menemukan data di CRM Anda yang salah, usang, duplikat, atau tidak lengkap, lalu memperbaiki atau menghapusnya. Anda juga akan melihat istilah CRM cleansing, CRM data cleaning, atau CRM data cleanup.',
    'CRM data cleanup biasanya berupa satu proyek, seperti membersihkan database sebelum migrasi atau sebelum kampanye besar. Kebersihan CRM (CRM hygiene) adalah rutinitas setelahnya. Rutinitas ini mencegah masuknya data buruk yang baru ke CRM dan mengecek data lama sesuai jadwal.',
    'Pembersihan data tidak sama dengan pengayaan data (data enrichment). Pembersihan memperbaiki atau menghapus data yang buruk. Pengayaan menambahkan data yang belum ada, seperti jabatan atau ukuran perusahaan. Kebanyakan tim butuh keduanya, dengan urutan ini: bersihkan dulu, lalu perkaya data yang layak disimpan.',
    'Data CRM menjadi buruk dengan sendirinya. Orang pindah kerja, perusahaan tutup atau berganti merek, dan formulir mengumpulkan salah ketik. Data yang benar tahun lalu bisa bounce hari ini, walaupun tidak ada yang mengubahnya.',
  ],

  badTitle: '6 jenis data CRM yang buruk',
  badIntro: 'Setiap jenis butuh cara perbaikan yang berbeda. Giggal.ai menangani tiga masalah email. Tiga masalah lainnya diperbaiki di dalam CRM Anda.',
  badBadgeGiggal: 'Dicek oleh Giggal',
  badBadgeCrm: 'Perbaiki di CRM Anda',
  bad: [
    {
      title: 'Alamat email tidak valid',
      body: 'Salah ketik, alamat karangan, dan domain tanpa server email. Setiap pengiriman ke alamat ini menjadi hard bounce.',
      fix: 'Verifikasi email menemukannya.',
    },
    {
      title: 'Kontak yang sudah keluar dari perusahaan',
      body: 'Saat seseorang keluar, perusahaan biasanya menutup kotak masuknya. Datanya terlihat baik di CRM Anda, tetapi alamatnya sekarang bounce.',
      fix: 'Verifikasi email menemukan kotak masuk yang sudah ditutup.',
    },
    {
      title: 'Kontak catch-all dan gateway tanpa status yang jelas',
      body: 'Kebanyakan alat verifikasi menandai alamat catch-all sebagai berisiko atau accept-all, dan alamat di balik secure email gateway (gateway keamanan email) sebagai tidak diketahui. Akibatnya, tim harus menebak.',
      fix: 'Giggal memberi hasil valid atau tidak valid untuk keduanya.',
    },
    {
      title: 'Data duplikat',
      body: 'Orang yang sama tersimpan dua kali, sering dari pengisian formulir dan dari impor daftar. Data duplikat memecah riwayat aktivitas dan membuat jumlah kontak terlihat lebih besar dari aslinya.',
      fix: 'Gabungkan dengan alat duplikat di CRM Anda.',
    },
    {
      title: 'Format yang tidak konsisten',
      body: 'Satu negara ditulis dengan tiga cara, nomor telepon ada yang memakai kode dan ada yang tidak, jabatan ditulis sebagai teks bebas. Akibatnya, filter dan laporan melewatkan sebagian data.',
      fix: 'Buat daftar pilihan (picklist) dan perbaiki nilainya di CRM Anda.',
    },
    {
      title: 'Field yang kosong',
      body: 'Tidak ada nama perusahaan, jabatan, atau lifecycle stage. Data ini tidak bisa dirutekan, diberi skor, atau disegmentasi.',
      fix: 'Jadikan field penting wajib diisi, atau perkaya datanya.',
    },
  ],

  stepsTitle: 'Cara membersihkan data CRM dalam 7 langkah',
  stepsIntro:
    'Urutan ini penting. Gabungkan data duplikat sebelum verifikasi, agar Anda tidak membayar dua kali untuk mengecek alamat yang sama. Verifikasi sebelum pengayaan data, agar Anda tidak membayar untuk memperkaya kontak yang sudah mati.',
  steps: [
    {
      title: '1. Ekspor cadangan',
      body: 'Ekspor setiap kontak, lead, dan akun sebelum Anda mengubah apa pun. Jika penggabungan atau impor gagal, Anda bisa mengembalikan nilai lama.',
    },
    {
      title: '2. Tulis aturan Anda',
      body: 'Tentukan apa yang dihitung sebagai duplikat, field apa yang wajib ada di setiap data, dan apa yang terjadi pada alamat tidak valid. Tulis semuanya dalam satu dokumen singkat agar tim sales, marketing, dan operasional mengikuti aturan yang sama.',
    },
    {
      title: '3. Gabungkan data duplikat',
      body: 'Pakai alat duplikat bawaan CRM Anda. HubSpot punya alat pengelolaan duplikat (duplicate management tool), dan Salesforce memakai aturan pencocokan (matching rules) dan aturan duplikat (duplicate rules). Simpan data yang punya riwayat aktivitas paling banyak.',
    },
    {
      title: '4. Perbaiki format',
      body: 'Pilih satu format untuk negara, provinsi, nomor telepon, dan nama perusahaan. Ubah field teks bebas menjadi daftar pilihan jika bisa, agar data baru mengikuti format itu.',
    },
    {
      title: '5. Verifikasi setiap alamat email',
      body: 'Langkah ini melindungi domain pengirim Anda. Di HubSpot, hubungkan [integrasi HubSpot Giggal.ai](/integrations/hubspot), pilih sebuah daftar, lalu verifikasi. Hasilnya ditulis ke lima properti Giggal di setiap kontak. Untuk Salesforce, Pipedrive, atau CRM lain, ekspor file CSV dan unggah ke [alat verifikasi email massal](/bulk-email-verifier). Setiap file bisa berisi hingga 50.000 alamat.',
    },
    {
      title: '6. Tindak lanjuti hasilnya',
      body: 'Blokir pengiriman ke alamat tidak valid, atau jadikan alamat itu kontak non-pemasaran (non-marketing contacts). Jangan hapus data yang punya deal, panggilan, atau catatan. Simpan kontak catch-all yang hasil ceknya valid. Tabel di bawah menunjukkan tindakan untuk setiap hasil.',
    },
    {
      title: '7. Cegah data buruk yang baru',
      body: 'Cek setiap alamat baru saat masuk ke CRM. Hubungkan formulir dan impor daftar Anda ke [API verifikasi email](/email-verification-api), atau pakai Zapier atau n8n jika Anda tidak menulis kode. Lalu ikuti jadwal di bagian bawah halaman ini.',
    },
  ],

  resultsTitle: 'Yang perlu dilakukan dengan setiap hasil email di CRM Anda',
  resultsIntro: 'Giggal.ai memberi setiap alamat hasil valid atau tidak valid, ditambah tanda untuk jenis alamatnya.',
  resultsCols: ['Hasil', 'Artinya', 'Yang perlu dilakukan di CRM'],
  resultRows: [
    ['Valid', 'Kotak masuk ada dan menerima email.', 'Simpan kontak ini. Aman untuk dikirimi email.'],
    ['Tidak valid', 'Kotak masuk atau domain tidak ada.', 'Berhenti mengirim email ke alamat ini. Blokir pengirimannya atau jadikan kontak non-pemasaran. Simpan datanya jika punya riwayat deal.'],
    ['Catch-all, hasil cek valid', 'Domain menerima semua email, dan Giggal memastikan kotak masuk ini ada.', 'Simpan. Kebanyakan alat akan menandainya berisiko.'],
    ['Catch-all, hasil cek tidak valid', 'Domain menerima semua email, tetapi kotak masuk ini tidak ada.', 'Perlakukan sebagai tidak valid.'],
    ['Email sekali pakai', 'Layanan kotak masuk sementara. Alamat ini akan segera berhenti berfungsi.', 'Jangan pakai untuk follow-up sales. Minta email kantor.'],
    ['Alamat berbasis peran', 'Kotak masuk bersama seperti info@ atau sales@, bukan milik satu orang.', 'Simpan untuk dukungan pelanggan atau tagihan. Jangan masukkan ke rangkaian email sales (sequence) yang personal.'],
    ['Webmail gratis', 'Alamat pribadi Gmail, Outlook, atau Yahoo.', 'Simpan, tetapi tandai sebagai pribadi jika Anda menjual ke perusahaan.'],
  ],
  resultsNote: 'Kenapa kontak catch-all sulit bagi alat lain: [penjelasan verifikasi catch-all](/catch-all-verification).',

  scheduleTitle: 'Jadwal kebersihan CRM yang bisa Anda ikuti',
  scheduleIntro: 'Pembersihan sekali saja tidak bertahan lama. Enam tugas ini menjaga CRM tetap bersih setelahnya.',
  scheduleCols: ['Tugas', 'Seberapa sering', 'Alat'],
  scheduleRows: [
    ['Verifikasi setiap lead baru saat masuk ke CRM', 'Setiap data baru', 'API Giggal, Zapier, atau n8n di formulir dan impor Anda'],
    ['Verifikasi sebuah segmen sebelum Anda mengirim email ke segmen itu', 'Sebelum setiap kampanye atau rangkaian email', 'Integrasi HubSpot atau unggah CSV'],
    ['Verifikasi seluruh database', 'Setiap kuartal (saran kami)', 'Integrasi HubSpot atau unggah CSV'],
    ['Gabungkan data duplikat', 'Setiap bulan', 'Alat duplikat di CRM Anda'],
    ['Tinjau data yang tidak punya field penting', 'Setiap bulan', 'Laporan atau tampilan CRM yang disimpan'],
    ['Blokir pengiriman ke alamat yang mengalami hard bounce', 'Setelah setiap pengiriman', 'CRM atau platform email Anda'],
  ],

  crmsTitle: 'Pembersihan data CRM di HubSpot, Salesforce, dan CRM lain',
  crms: [
    {
      title: 'HubSpot',
      paras: [
        'Hubungkan Giggal.ai satu kali, pilih All contacts atau sebuah daftar, lalu verifikasi. Setiap kontak mendapat lima properti Giggal, seperti Giggal email status dan Giggal verified at. Pakai properti ini di filter dan daftar aktif (active lists).',
        'Ada dua aturan HubSpot yang membuat langkah ini layak dilakukan. Pada paket Marketing Hub berbayar, Anda membayar untuk kontak pemasaran (marketing contacts), jadi menjadikan alamat tidak valid sebagai kontak non-pemasaran menghemat biaya. Knowledge base HubSpot juga menyebutkan bahwa hard bounce rate 5% dalam sebulan bisa menyebabkan pengiriman email marketing Anda ditangguhkan.',
      ],
    },
    {
      title: 'Salesforce',
      paras: [
        'Jalankan laporan kontak atau lead, lalu ekspor sebagai CSV. Unggah file itu ke Giggal.ai, lalu impor kembali kolom hasilnya, misalnya dengan wizard impor data (Data Import Wizard). Buat tampilan daftar (list view) yang menyembunyikan alamat tidak valid.',
        'Untuk mengecek lead baru saat masuk, hubungkan Salesforce ke Giggal.ai melalui Zapier atau n8n.',
      ],
    },
    {
      title: 'Pipedrive, Zoho, dan CRM lain',
      paras: [
        'CRM apa pun yang bisa mengekspor CSV bisa dipakai. Ekspor data, unggah, unduh hasilnya sebagai CSV, Excel, atau JSON, lalu impor kembali field hasilnya.',
        'Untuk pengecekan berkelanjutan, [integrasi Zapier](/integrations/zapier) menghubungkan Giggal.ai ke Pipedrive dan banyak aplikasi lain.',
      ],
    },
  ],

  servicesTitle: 'Jasa pembersihan data CRM atau software?',
  servicesParas: [
    'Ada dua cara membersihkan data CRM. Jasa atau perusahaan pembersihan data CRM mengerjakannya untuk Anda, biasanya sebagai proyek berbayar. Software memungkinkan tim Anda sendiri mengerjakannya, dan mengulanginya kapan pun dibutuhkan.',
    'Jasa cocok untuk pembersihan sekali jalan yang butuh banyak keputusan manual, seperti menggabungkan dua CRM setelah merger perusahaan. Software cocok untuk kebersihan CRM, karena pengecekannya berulang setiap bulan dan setiap kampanye.',
    'Giggal.ai adalah software untuk bagian email dari pekerjaan ini. Untuk database besar, dengan ratusan ribu atau jutaan kontak, lihat paket [verifikasi email enterprise](/enterprise) kami. Paket ini mencakup harga volume, batas API yang lebih tinggi, dan bantuan pengaturan.',
  ],

  faqTitle: 'Pertanyaan tentang pembersihan data CRM',
  faqs: [
    {
      q: 'Apa itu kebersihan CRM (CRM hygiene)?',
      a: 'Kebersihan CRM adalah kebiasaan berkelanjutan untuk menjaga data CRM tetap akurat dan lengkap. Kebiasaan ini mencakup mengecek alamat email, menggabungkan data duplikat, memperbaiki format, dan mengisi field penting. Ini adalah rutinitas yang Anda ulangi, bukan satu proyek.',
    },
    {
      q: 'Apa beda CRM data cleansing dan CRM data cleanup?',
      a: 'Artinya hampir sama. CRM data cleansing (pembersihan data CRM) adalah proses menemukan dan memperbaiki data yang buruk. CRM data cleanup biasanya berarti satu proyek untuk membersihkan seluruh database sekaligus. Kebersihan CRM adalah rutinitas yang menjaga database tetap bersih setelah itu.',
    },
    {
      q: 'Seberapa sering kami harus membersihkan data CRM?',
      a: 'Verifikasi data baru saat masuk ke CRM, dan cek setiap segmen sebelum Anda mengirim email ke segmen itu. Lalu verifikasi seluruh database dengan jadwal rutin. Kami menyarankan setiap kuartal untuk tim sales B2B yang aktif.',
    },
    {
      q: 'Bisakah pembersihan data CRM menurunkan tagihan HubSpot kami?',
      a: 'Bisa. Pada paket Marketing Hub berbayar, HubSpot menagih biaya untuk kontak pemasaran, yaitu kontak yang Anda kirimi email marketing. HubSpot mengizinkan Anda menyimpan kontak non-pemasaran secara gratis, hingga total 15 juta kontak. Saat Anda menjadikan alamat tidak valid sebagai kontak non-pemasaran, Anda tidak lagi membayar untuk alamat itu.',
    },
    {
      q: 'Apakah Giggal.ai menggabungkan data CRM yang duplikat?',
      a: 'Tidak. Giggal.ai memverifikasi alamat email. Saat Anda mengunggah file, Giggal.ai menghapus alamat email ganda di dalam file itu sebelum pengecekan. Penggabungan data kontak duplikat dilakukan di CRM Anda, dengan alat duplikat milik CRM itu.',
    },
    {
      q: 'Apakah Giggal.ai menghapus kontak dari CRM kami?',
      a: 'Tidak. Giggal.ai tidak pernah membuat atau menghapus kontak. Di HubSpot, Giggal.ai menulis hasilnya ke lima properti Giggal di setiap kontak. Anda yang memutuskan tindakan untuk setiap hasil.',
    },
    {
      q: 'Bagaimana cara membersihkan data Salesforce dengan Giggal.ai?',
      a: 'Ekspor kontak atau lead Anda sebagai file CSV, lalu unggah ke Giggal.ai. Setelah itu, impor kembali kolom hasil ke Salesforce, misalnya dengan Data Import Wizard, lalu filter berdasarkan kolom itu. Untuk mengecek lead baru saat masuk, hubungkan Salesforce melalui Zapier atau n8n.',
    },
    {
      q: 'Apakah Giggal.ai menyediakan jasa pembersihan data CRM untuk database besar?',
      a: 'Giggal.ai adalah software, dan Anda menjalankan pembersihannya sendiri. Untuk database dengan ratusan ribu atau jutaan kontak, kami menyediakan harga volume, batas yang lebih tinggi, dan bantuan mengatur pembersihan. Tanyakan di halaman enterprise.',
    },
  ],

  ctaHeadline: 'Bersihkan satu segmen CRM secara gratis',
  ctaSupporting: 'Unggah ekspor HubSpot atau Salesforce dengan 1.000 kredit gratis. Tanpa kartu kredit.',
  ctaButton: 'Mulai bersihkan CRM Anda',
}
