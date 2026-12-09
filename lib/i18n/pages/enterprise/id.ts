import type { EnterpriseStrings } from './types'

// Indonesian. Translated from en.ts, which is the binding source.
export const id: EnterpriseStrings = {
  metaTitle: 'Verifikasi Email Enterprise untuk Volume Besar | Giggal.ai',
  description:
    'Verifikasi email enterprise untuk agensi, penyedia data, dan tim sales. Hasil valid atau tidak valid untuk alamat catch-all dan SEG, dengan harga volume.',
  ogTitle: 'Verifikasi Email Enterprise untuk Volume Besar | Giggal.ai',
  ogAlt: 'Verifikasi email enterprise Giggal.ai',
  crumb: 'Enterprise',

  h1Lead: 'Verifikasi email enterprise untuk',
  h1Highlight: 'daftar bervolume besar',
  heroIntro:
    'Giggal.ai memverifikasi daftar B2B berukuran besar untuk agensi, penyedia data, platform SaaS, dan tim sales. Kebanyakan alat verifikasi menandai alamat catch-all sebagai berisiko, dan alamat di balik secure email gateway (gateway keamanan email) sebagai tidak diketahui. Giggal memberi hasil valid atau tidak valid untuk keduanya, seharga 1 kredit per alamat.',
  ctaQuote: 'Minta penawaran harga volume',
  ctaFree: 'Uji 1.000 email gratis',
  heroChecks: [
    'Akurasi 98,5% pada daftar bisnis',
    '15 secure email gateway terdeteksi',
    '1 kredit per alamat, termasuk catch-all',
    'Kredit tidak pernah kedaluwarsa',
  ],

  teamsTitle: 'Siapa yang memakai verifikasi email bervolume besar',
  teamsIntro: 'Paket volume Giggal.ai dibuat untuk empat jenis tim. Setiap tim memverifikasi daftar besar dengan jadwal rutin.',
  teams: [
    {
      title: 'Agensi lead generation dan cold email',
      body: 'Anda membersihkan daftar untuk banyak klien setiap minggu. Verifikasi daftar setiap klien sebelum dipakai di domain pengirim, agar satu daftar yang buruk tidak merusak domain itu. Kredit tidak pernah kedaluwarsa, jadi Anda tidak rugi apa pun di bulan yang sepi.',
    },
    {
      title: 'Penyedia data B2B dan database leads',
      body: 'Pelanggan Anda menilai data Anda dari bounce rate-nya. Verifikasi data sebelum Anda menjual atau memperbaruinya. API menerima tugas batch hingga 50.000 alamat per tugas.',
    },
    {
      title: 'Platform SaaS',
      body: 'Cek alamat saat pendaftaran atau di dalam produk Anda sendiri dengan REST API. Setiap panggilan mengembalikan status, skor dari 0 sampai 100, dan tanda kotak masuk dalam satu respons JSON.',
    },
    {
      title: 'Tim sales dan marketing dengan CRM besar',
      body: 'Jaga database kontak yang besar tetap akurat. Verifikasi kontak HubSpot secara langsung, atau hubungkan Salesforce dan alat lain melalui Zapier atau n8n.',
    },
  ],

  whyTitle: 'Kenapa hasil catch-all dan SEG penting pada volume besar',
  whyParas: [
    'Alat verifikasi biasa bertanya kepada server email penerima apakah sebuah kotak masuk ada. Domain catch-all menjawab ya untuk setiap alamat, baik asli maupun palsu. Secure email gateway, seperti Proofpoint, Mimecast, atau Barracuda, menerima setiap alamat di tepi jaringan dan menyaring emailnya belakangan.',
    'Karena itu, kebanyakan alat verifikasi menandai alamat catch-all sebagai berisiko atau accept-all, dan menandai alamat di balik gateway sebagai tidak diketahui. Di daftar B2B, alamat ini sering berupa alamat perusahaan, yaitu kontak yang paling dicari tim sales.',
    'Dengan daftar kecil, Anda bisa mengecek kontak ini secara manual. Dengan satu juta kontak, Anda hanya punya dua pilihan buruk. Anda bisa mengirim ke kontak itu dan mengambil risiko hard bounce, atau menghapusnya dan kehilangan pembeli sungguhan.',
    'Giggal.ai juga mengecek alamat ini dan memberi hasil valid atau tidak valid. Baca cara kerjanya untuk [verifikasi catch-all](/catch-all-verification) dan untuk [alamat di balik secure email gateway](/seg-email-verification).',
  ],

  pricingTitle: 'Harga verifikasi email enterprise berdasarkan volume',
  pricingIntro:
    'Harga ini berasal dari daftar harga publik kami. Langganan bulanan mendapat potongan {monthlyPct}% dari harga paket sekali bayar. Langganan tahunan mendapat potongan {yearlyPct}%, dan kredit untuk 12 bulan penuh ditambahkan sekaligus.',
  pricingCols: ['Kredit per bulan', 'Paket sekali bayar', 'Langganan bulanan', 'Langganan tahunan, per bulan', 'Biaya tahunan per 1.000 email'],
  customRowLabel: 'Lebih dari 1.000.000',
  customRowText: 'Paket khusus.',
  customRowLink: 'Minta penawaran harga volume',
  pricingNote: 'Harga dalam dolar AS. Setiap paket sudah termasuk verifikasi catch-all dan SEG. Lihat semua paket di [halaman harga](/pricing).',

  includedTitle: 'Yang didapat akun bervolume besar',
  includedIntro: 'Setiap fitur tersedia di setiap paket. Akun besar juga mendapat volume khusus, batas yang lebih tinggi, dan IP pool tersendiri.',
  included: [
    {
      title: 'Volume kredit khusus',
      body: 'Paket di atas daftar harga publik, disesuaikan dengan volume bulanan Anda. Sebutkan volume Anda, lalu kami memberi penawaran harga.',
    },
    {
      title: 'IP pool verifikasi tersendiri',
      body: 'Akun bervolume besar bisa mendapat pool alamat IP verifikasi yang terpisah, yang disiapkan berdasarkan permintaan.',
    },
    {
      title: 'Batas permintaan API yang lebih tinggi',
      body: 'API key standar mengizinkan 300 permintaan setiap 15 menit. Untuk akun bervolume besar, kami menaikkan batas ini di akun Anda sesuai lalu lintas Anda.',
    },
    {
      title: 'Integrasi',
      body: 'Integrasi HubSpot langsung, Zapier, n8n, dan server MCP untuk Claude, ChatGPT, Cursor, dan VS Code.',
    },
    {
      title: 'Kredit tidak pernah kedaluwarsa',
      body: 'Kredit tetap ada di akun Anda sampai Anda memakainya, di setiap paket. Beli sekali, lalu pakai selama berbulan-bulan atau bertahun-tahun.',
    },
    {
      title: 'Lebih banyak file massal sekaligus',
      body: 'Akun standar bisa mengantrekan 2 file massal sekaligus di aplikasi. Akun bervolume besar bisa menjalankan lebih banyak file secara bersamaan. Setiap file berisi hingga 50.000 alamat.',
    },
  ],
  apiNote: 'Ingin memasang verifikasi di produk Anda sendiri? Baca halaman [API verifikasi email](/email-verification-api).',

  stepsTitle: 'Cara memverifikasi daftar email besar dengan Giggal.ai',
  steps: [
    {
      title: 'Uji pada data Anda sendiri',
      body: 'Buat akun dan dapatkan 1.000 kredit gratis tanpa kartu kredit. Jalankan sampel dari daftar asli Anda, termasuk kontak catch-all.',
    },
    {
      title: 'Unggah atau hubungkan',
      body: 'Unggah file CSV atau Excel, kirim tugas batch melalui API, atau verifikasi kontak langsung di dalam HubSpot.',
    },
    {
      title: 'Baca hasilnya',
      body: 'Setiap baris mendapat hasil valid atau tidak valid, ditambah tanda untuk alamat catch-all, email sekali pakai, alamat berbasis peran, dan webmail gratis.',
    },
    {
      title: 'Ekspor atau sinkronkan',
      body: 'Unduh CSV, Excel, atau JSON, atau baca hasilnya dari properti kontak Giggal di HubSpot.',
    },
  ],

  dataTitle: 'Cara kami menangani data Anda',
  dataIntro: 'Pembeli besar sering bertanya bagaimana daftar mereka ditangani sebelum mereka menandatangani kontrak. Berikut hal yang berlaku untuk setiap akun saat ini.',
  dataItems: [
    'Giggal.ai dikelola oleh TargetPulse Ltd. Kebijakan privasi kami menjelaskan dasar hukum pemrosesan data berdasarkan GDPR.',
    'Data dienkripsi saat dikirim dan saat disimpan.',
    'Pembayaran dengan kartu diproses melalui Stripe. Kami tidak menyimpan data kartu.',
    'Kami menyimpan data pribadi hanya selama dibutuhkan untuk tujuan yang tercantum di kebijakan privasi. Setelah itu, kami menghapus atau menganonimkannya.',
    'Jika tim keamanan Anda punya kuesioner, kirimkan bersama formulir penawaran di bawah.',
  ],
  dataNote: 'Detail lengkap ada di [kebijakan privasi](/privacy-policy).',

  quoteTitle: 'Minta penawaran harga untuk volume email Anda',
  quoteIntro: 'Beri tahu kami berapa banyak email yang Anda verifikasi setiap bulan dan bagaimana cara kerja Anda. Kami membalas melalui email dengan paket dan harga.',
  quoteItems: [
    'Harga khusus di atas 1 juta kredit per bulan',
    'Batas permintaan API yang lebih tinggi dan lebih banyak file massal sekaligus',
    'IP pool verifikasi tersendiri berdasarkan permintaan',
    'Pengaturan untuk file massal, API, atau HubSpot',
    'Jawaban untuk tim keamanan Anda',
  ],

  faqTitle: 'Pertanyaan tentang verifikasi email enterprise',
  faqs: [
    {
      q: 'Apa itu verifikasi email enterprise?',
      a: 'Ini adalah verifikasi email untuk volume yang besar dan rutin, sering ratusan ribu atau jutaan alamat per bulan. Biasanya layanan ini disertai harga khusus, akses API dalam skala besar, dan kontak langsung di pihak vendor.',
    },
    {
      q: 'Berapa biaya verifikasi email bervolume besar di Giggal.ai?',
      a: 'Paket 1.000.000 kredit seharga {pay} untuk pembelian sekali bayar. Dengan langganan tahunan, volume bulanan yang sama seharga {yearMonthly} per bulan, atau {perThousand} per 1.000 email. Di atas 1 juta kredit per bulan, kami memberi penawaran harga khusus.',
    },
    {
      q: 'Apakah alamat catch-all dan alamat yang dilindungi SEG dikenai biaya tambahan?',
      a: 'Tidak. Di aplikasi dan pada pemeriksaan API tunggal, setiap alamat seharga 1 kredit, termasuk alamat catch-all, accept-all, dan alamat yang dilindungi SEG. Pada tugas batch API, alamat catch-all dicek dalam tugas kedua, seharga 1 kredit untuk setiap alamat catch-all.',
    },
    {
      q: 'Bisakah kami memverifikasi daftar besar melalui API?',
      a: 'Bisa. REST API menerima tugas batch hingga 50.000 alamat per tugas. Anda mengirim tugas dengan satu panggilan, lalu mengecek statusnya sampai selesai. Pemeriksaan tunggal secara real-time juga tersedia.',
    },
    {
      q: 'Berapa batas permintaan API?',
      a: 'API key standar mengizinkan 300 permintaan setiap 15 menit. API key ini juga bisa membuat 30 tugas batch dan melakukan 600 pengecekan status tugas setiap 15 menit. Setiap tugas batch berisi hingga 50.000 alamat. Untuk akun bervolume besar, kami menaikkan batas permintaan di akun sesuai lalu lintas Anda.',
    },
    {
      q: 'Berapa banyak file massal yang bisa kami unggah sekaligus?',
      a: 'Akun standar bisa mengantrekan 2 file massal sekaligus di aplikasi, dengan hingga 50.000 alamat di setiap file. Akun bervolume besar bisa menjalankan lebih banyak file sekaligus. Tugas batch yang dikirim melalui API punya batas sendiri, yaitu 30 tugas setiap 15 menit.',
    },
    {
      q: 'Apakah kredit bisa kedaluwarsa?',
      a: 'Tidak. Kredit tetap ada di akun Anda sampai Anda memakainya, baik pada paket sekali bayar, langganan bulanan, maupun langganan tahunan.',
    },
    {
      q: 'Bisakah kami menguji Giggal.ai sebelum membeli paket volume?',
      a: 'Bisa. Setiap akun baru mendapat 1.000 kredit gratis tanpa kartu kredit, dan kredit ini bisa dipakai untuk file massal. Pakai kredit itu pada sampel dari daftar Anda sendiri.',
    },
    {
      q: 'Apakah Giggal.ai menyediakan IP pool verifikasi tersendiri?',
      a: 'Ya, untuk akun bervolume besar, berdasarkan permintaan. Sebutkan di formulir penawaran, lalu kami memasukkannya ke paket Anda.',
    },
  ],

  ctaHeadline: 'Uji Giggal.ai pada daftar Anda sendiri terlebih dulu',
  ctaSupporting: '1.000 kredit gratis, tanpa kartu kredit. Kredit ini bisa dipakai untuk file massal.',
  ctaButton: 'Mulai dengan 1.000 kredit gratis',

  form: {
    name: 'Nama *',
    email: 'Email kantor *',
    company: 'Perusahaan *',
    volume: 'Volume bulanan *',
    volumeChoose: 'Pilih rentang',
    volumes: [
      'Kurang dari 100.000 email per bulan',
      '100.000 sampai 500.000 email per bulan',
      '500.000 sampai 1 juta email per bulan',
      '1 juta sampai 5 juta email per bulan',
      'Lebih dari 5 juta email per bulan',
    ],
    team: 'Tim Anda *',
    teamChoose: 'Pilih salah satu',
    teams: [
      'Agensi lead generation atau cold email',
      'Penyedia data B2B atau database leads',
      'Platform SaaS (pengecekan saat pendaftaran atau verifikasi di dalam produk)',
      'Tim sales atau marketing',
      'Lainnya',
    ],
    verifier: 'Alat verifikasi email saat ini',
    verifierPlaceholder: 'Misalnya, belum ada atau alat lain',
    tools: 'CRM atau alat pengiriman email',
    toolsPlaceholder: 'Misalnya, HubSpot atau Salesforce',
    notes: 'Apa yang Anda butuhkan?',
    notesPlaceholder: 'Batas API lebih tinggi, lebih banyak file massal sekaligus, IP pool tersendiri, tagihan tahunan',
    submit: 'Minta penawaran',
    sending: 'Mengirim',
    error: 'Formulir tidak terkirim. Silakan coba lagi, atau gunakan halaman kontak.',
    sentTitle: 'Terima kasih, permintaan Anda sudah kami terima',
    sentBody: 'Kami akan membalas melalui email dengan paket untuk volume Anda. Anda bisa mulai menguji sekarang dengan 1.000 kredit gratis.',
  },
}
