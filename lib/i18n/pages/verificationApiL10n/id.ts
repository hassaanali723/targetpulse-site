import type { VerificationApiStrings } from '@/lib/i18n/pages/verificationApiStrings'

// Indonesian additions to the email verification API page (December 2026 update).
// Merged over the id block in verificationApiStrings.ts. English source: the en block there.
// faqs replaces the whole array of the id block.
export const l10n: Partial<VerificationApiStrings> = {
  platformsTitle: 'API verifikasi email untuk platform dan penyedia data',
  platformsIntro:
    'Beberapa tim mengirim jutaan alamat melalui API: penyedia data B2B, database leads, platform SaaS, dan agensi yang memverifikasi daftar untuk klien. Berikut yang ditawarkan API email verifier ini pada volume sebesar itu.',
  platformsCards: [
    {
      title: 'Tugas batch dalam volume besar',
      body: 'Satu tugas batch berisi hingga 50.000 alamat. API key standar bisa membuat 30 tugas batch setiap 15 menit, atau hingga 1,5 juta alamat di setiap jendela waktu itu.',
    },
    {
      title: 'Batas permintaan lebih tinggi jika Anda memintanya',
      body: 'Batas umum adalah 300 permintaan setiap 15 menit per akun. Untuk akun bervolume besar, kami menaikkan batas ini di akun Anda. Kode Anda tidak perlu diubah.',
    },
    {
      title: 'Verifikasi data sebelum Anda menjualnya',
      body: 'Penyedia data bisa memverifikasi data sebelum setiap pengiriman atau pembaruan. Kontak catch-all dan gateway mendapat hasil valid atau tidak valid, jadi pembeli tidak menerima banyak baris yang berisiko.',
    },
    {
      title: 'Verifikasi di dalam produk Anda',
      body: 'Platform SaaS bisa memanggil API cek email dari backend saat pengguna mengimpor kontak atau mendaftar. Setiap hasil dikembalikan sebagai JSON dengan status, skor, dan tanda.',
    },
    {
      title: 'Harga volume',
      body: 'Paket 1.000.000 kredit seharga US$680. Dengan langganan tahunan, volume bulanan yang sama seharga US$408 per bulan. Di atas 1 juta kredit per bulan, kami memberi penawaran harga khusus.',
    },
    {
      title: 'Penjualan ulang dan white label dengan perjanjian',
      body: 'Ketentuan kami tidak mengizinkan penjualan ulang layanan verifikasi tanpa izin. Jika Anda ingin menjualnya ulang atau menawarkannya dengan merek Anda sendiri, hubungi kami terlebih dulu, lalu kita sepakati ketentuannya.',
    },
  ],
  platformsNote: 'Dapatkan harga volume, batas yang lebih tinggi, dan IP pool verifikasi tersendiri di halaman [verifikasi email enterprise](/enterprise).',

  faqs: [
    {
      q: 'Apakah ada API verifikasi email gratis?',
      a: 'Ada. Setiap akun baru langsung mendapat 1.000 kredit gratis saat mendaftar, tanpa kartu kredit. Anda bisa membuat API key di dashboard developer dan langsung mengirim permintaan verifikasi. Kredit gratis tidak pernah kedaluwarsa dan memberi akses penuh ke semua endpoint, termasuk pemeriksaan kotak masuk lengkap dan pemeriksaan catch-all yang mendalam.',
    },
    {
      q: 'Bagaimana API mengecek alamat tanpa mengirim email?',
      a: 'API mengecek apakah kotak masuknya ada. API menjalankan pencarian DNS dan MX, terhubung ke server email tujuan, lalu mengecek apakah kotak masuk tersebut ada dan bisa menerima email. Koneksi ditutup dengan benar sebelum ada pesan yang dikirim, jadi penerima tidak pernah menerima email.',
    },
    {
      q: 'Bagaimana alamat catch-all ditangani?',
      a: 'Pada domain catch-all, server email biasa melaporkan bahwa setiap alamat bisa diterima. Akibatnya, alat biasa memberi hasil "berisiko" atau "tidak diketahui". Giggal mengecek apakah kotak masuknya ada dan memberi hasil valid atau tidak valid dengan catch_all_score dari 0 sampai 100. Dengan begitu Anda tidak membuang kontak sungguhan.',
    },
    {
      q: 'Apa arti "tidak diketahui", dan apakah saya dikenai biaya?',
      a: 'Status "tidak diketahui" muncul jika server email tujuan tidak memberi jawaban yang jelas dalam batas waktu kami, biasanya karena greylisting yang ketat atau gangguan server sementara. Anda tidak pernah ditagih untuk jawaban yang tidak jelas. Kredit untuk setiap verifikasi dengan status tidak diketahui dikembalikan ke saldo akun Anda secara otomatis.',
    },
    {
      q: 'Berapa banyak email yang bisa saya verifikasi per permintaan?',
      a: 'Permintaan verifikasi tunggal mengecek satu email secara sinkron per panggilan, dengan respons JSON langsung. Untuk verifikasi daftar, endpoint API massal kami menerima hingga 50.000 alamat email per tugas batch secara asinkron. Anda bisa memantau progres melalui polling tugas dan mengambil hasil per halaman setelah pemrosesan selesai.',
    },
    {
      q: 'Bisakah API verifikasi email menangani jutaan email?',
      a: 'Bisa. Kirim email itu sebagai tugas batch berisi hingga 50.000 alamat per tugas. API key standar bisa membuat 30 tugas batch setiap 15 menit. Untuk volume yang lebih besar atau rutin, kami menaikkan batas permintaan di akun Anda dan memberi penawaran harga volume.',
    },
    {
      q: 'Bisakah saya memverifikasi email dari Claude, ChatGPT, atau Cursor?',
      a: 'Bisa. Giggal.ai menyediakan server MCP (Model Context Protocol) remote resmi di https://mcp.giggal.ai/mcp. Claude dan ChatGPT terhubung ke server ini melalui OAuth tanpa API key. Untuk alur kerja developer lokal di Cursor, VS Code, dan klien lain, Anda bisa mengatur server lokal giggal-mcp dengan API key Anda untuk memverifikasi alamat langsung dari editor.',
    },
    {
      q: 'Apa beda API verifikasi email dan API validasi email?',
      a: 'API verifikasi email menilai apakah kotak masuk benar-benar ada. API ini berkomunikasi langsung dengan server email tujuan, mengecek DNS record, dan mengecek alamat catch-all di daftar sales dan database pelanggan. API validasi email berfokus pada pemeriksaan real-time di formulir pendaftaran untuk mengecek format, mengenali domain email sekali pakai, dan memblokir akun palsu saat formulir dikirim. Jika Anda butuh perlindungan formulir, lihat API validasi email kami.',
    },
    {
      q: 'Apa yang perlu diperhatikan saat memilih API verifikasi email?',
      a: 'Perhatikan tiga hal: pemeriksaan catch-all yang sungguhan agar Anda tidak kehilangan hingga 30% kontak B2B ke kelompok "berisiko", kebijakan tagihan yang jelas dengan pengembalian kredit otomatis untuk hasil tidak diketahui, dan harga per verifikasi yang jelas tanpa biaya berulang tersembunyi atau minimum bulanan.',
    },
  ],
}
