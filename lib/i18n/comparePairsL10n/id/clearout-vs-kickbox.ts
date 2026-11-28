import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Clearout vs Kickbox: bandingkan harga dan catch-all | Giggal.ai',
  metaDescription:
    'Clearout vs Kickbox: harga verifikasi 10.000, 100.000, dan 1.000.000 email, status catch-all, kredit gratis, masa berlaku, alat tambahan, serta Giggal.ai.',
  ogTitle: 'Clearout vs Kickbox: rangkaian alat verifikasi atau API untuk developer',
  intro:
    'Clearout adalah alat verifikasi email yang dilengkapi email finder dan validasi nomor telepon. Kickbox adalah alat verifikasi murni yang berpusat pada API untuk developer dan skor Sendex-nya. Keduanya menjual kredit sekali beli, bukan paket bulanan. Halaman Clearout vs Kickbox ini membandingkan harga, hasil catch-all, kredit gratis, dan alat tambahan yang ditawarkan masing-masing.',
  giggalTop:
    'Clearout memberi status Catch-All dan Kickbox mengaktifkan penanda accept_all, dan keduanya tidak menyebutkan verifikasi di balik gateway. Giggal.ai memberi hasil dapat dikirim atau tidak dapat dikirim untuk alamat tersebut dan mengecek di balik 15 gateway yang disebutkan namanya, mulai US$9,90 per 10.000.',
  sections: [
    {
      heading: 'Clearout menambahkan pencarian email dan cek nomor telepon, Kickbox tetap pada verifikasi',
      paragraphs: [
        'Clearout tidak hanya mengecek email. Clearout juga menyertakan email finder dan validasi nomor telepon. Clearout punya daftar integrasi yang panjang dan API dengan dokumentasi yang baik.',
        'Kickbox adalah alat verifikasi murni. Kickbox mengecek alamat lewat API real-time dengan dokumentasi yang baik, dan menambahkan skor deliverability Sendex.',
        'Clearout mengklaim akurasi 99% dan menawarkan verifikasi ulang gratis. Klaim itu berasal dari vendor sendiri. Kickbox tidak mencantumkan angka akurasi.',
      ],
    },
    {
      heading: 'Cara Clearout dan Kickbox melaporkan alamat catch-all',
      paragraphs: [
        'Di domain catch-all, server menerima alamat apa pun. Pemeriksaan biasa tidak bisa mengetahui apakah kotak masuk dengan nama itu ada.',
        'Clearout memberi empat status: Valid, Invalid, Catch-All, dan Unknown. Hasil Catch-All ditandai berisiko, dan kotak masuknya tidak dipastikan.',
        'Kickbox memberi hasil deliverability bersama field accept_all. Jika penanda itu aktif, kotak masuknya tidak dipastikan.',
        'Kedua alat tidak menyebutkan pemeriksaan di balik secure email gateway (gateway keamanan email).',
      ],
      giggalEdgeLabel: 'Catch-all di Giggal.ai.',
      giggalEdge:
        'Giggal.ai memberi alamat catch-all hasil dapat dikirim atau tidak dapat dikirim, dengan biaya 1 kredit per alamat. Giggal.ai juga mencakup 15 gateway yang disebutkan namanya, seperti Mimecast dan Proofpoint.',
    },
    {
      heading: 'Harga Clearout vs Kickbox',
      paragraphs: [
        'Clearout memakai sistem bayar sesuai pemakaian, dan tarifnya turun seiring volume. Harganya US$65 untuk 10.000 email, US$400 untuk 100.000, dan US$1.400 untuk satu juta. Paket pertamanya 5.000 email seharga US$40.',
        'Kickbox menjual paket tetap sekali beli: US$70 untuk 10.000 email, US$500 untuk 100.000, dan US$2.999 untuk 1.000.000. Paket 500 email seharga US$5.',
        'Clearout dan Kickbox sama-sama tidak menagih hasil Unknown.',
      ],
      giggalEdgeLabel: 'Daftar harga Giggal.ai.',
      giggalEdge:
        'Giggal.ai seharga US$9,90 untuk 10.000 email, US$76 untuk 100.000, dan US$680 untuk 1.000.000. Tidak ada langganan dan tidak ada biaya bulanan.',
    },
    {
      heading: 'Kredit gratis dan masa berlaku Clearout vs Kickbox',
      paragraphs: [
        'Clearout memberi 100 kredit gratis. Kickbox memberi 100 verifikasi gratis, jadi jumlah awalnya sama.',
        'Kredit Clearout tidak pernah kedaluwarsa, dan sisa kredit terbawa. Kickbox tidak memublikasikan apakah kreditnya kedaluwarsa.',
      ],
      giggalEdgeLabel: 'Coba Giggal.ai gratis.',
      giggalEdge:
        'Anda mendapat 1.000 kredit gratis tanpa kartu kredit, dan kredit itu bisa dipakai untuk file massal. Kredit berbayar juga tidak pernah kedaluwarsa.',
    },
    {
      heading: 'Clearout atau Kickbox: mana yang cocok untuk tim Anda',
      paragraphs: [
        'Pilih Clearout jika Anda ingin pencarian email, validasi nomor telepon, dan verifikasi dalam satu akun.',
        'Pilih Kickbox jika developer akan memanggil verifikasi dari aplikasi atau formulir pendaftaran Anda.',
        'Jika daftar Anda sudah ada dan hanya perlu dicek, alat verifikasi biasa sudah cukup. Halaman [alternatif Kickbox](/kickbox-alternative) menunjukkan cara Giggal.ai menangani baris accept-all.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Apakah Clearout lebih baik daripada Kickbox?',
      a: 'Clearout menggabungkan email finder dan validasi nomor telepon dengan verifikasi. Kickbox berfokus pada API untuk developer dan skor Sendex. Untuk 10.000 email, Clearout seharga US$65 dan Kickbox seharga US$70.',
    },
    {
      q: 'Berapa harga Clearout dan Kickbox untuk 1.000.000 email?',
      a: 'Clearout seharga US$1.400 dan Kickbox seharga US$2.999 untuk satu juta email. Giggal.ai seharga US$680.',
    },
    {
      q: 'Apakah Clearout atau Kickbox menyelesaikan email catch-all?',
      a: 'Keduanya tidak memastikan kotak masuknya. Clearout memberi status Catch-All yang ditandai berisiko. Kickbox mengaktifkan penanda accept_all.',
    },
    {
      q: 'Apakah kredit Clearout dan Kickbox kedaluwarsa?',
      a: 'Kredit Clearout tidak kedaluwarsa, dan kredit yang belum terpakai terbawa. Kickbox belum memublikasikan kebijakan masa berlaku. Kredit Giggal.ai tidak pernah kedaluwarsa.',
    },
    {
      q: 'Berapa kredit gratis yang diberikan Clearout dan Kickbox?',
      a: 'Clearout memberi 100 kredit gratis dan Kickbox memberi 100 verifikasi gratis. Giggal.ai memberi 1.000.',
    },
    {
      q: 'Bisakah saya mengecek daftar saya di Giggal.ai secara gratis?',
      a: 'Bisa. Giggal.ai memberi 1.000 kredit gratis tanpa kartu kredit, dan kredit itu bisa dipakai untuk unggahan massal. Bandingkan hasil catch-all-nya dengan hasil dari Clearout atau Kickbox.',
    },
  ],
}

export default content
