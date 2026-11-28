import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Emailable vs Kickbox: perbandingan email verifier | Giggal.ai',
  metaDescription:
    'Emailable vs Kickbox: harga 10.000 hingga 1.000.000 email, penanganan accept-all, deteksi gateway, kredit gratis, dan masa berlaku. Opsi ketiga: Giggal.ai.',
  ogTitle: 'Emailable vs Kickbox: verifikasi massal atau API untuk developer',
  intro:
    'Emailable adalah alat verifikasi email massal yang cepat, dengan 250 kredit gratis dan sekitar 90 integrasi. Kickbox adalah alat verifikasi yang mengutamakan developer, dengan API real-time dan skor Sendex untuk setiap alamat. Keduanya adalah alat verifikasi murni yang menjual kredit sekali bayar. Halaman Emailable vs Kickbox ini membandingkan harga, penanganan accept-all, kredit gratis, dan masa berlaku.',
  giggalTop:
    'Emailable menandai alamat accept-all sebagai Risky dan Kickbox memberinya penanda accept_all, jadi keduanya tidak memberi hasil yang sebenarnya untuk domain catch-all. Giggal.ai memberi hasil itu, dengan biaya 1 kredit per alamat dan harga US$9,90 per 10.000 email.',
  sections: [
    {
      heading: 'Emailable berfokus pada daftar massal, Kickbox pada API-nya',
      paragraphs: [
        'Emailable dibuat untuk verifikasi massal yang cepat. Emailable menawarkan sekitar 90 integrasi bawaan. Emailable mengklaim akurasi 99%, dan angka itu berasal dari vendor sendiri.',
        'Kickbox dibuat untuk developer. Endpoint real-time dan dokumentasinya ditujukan untuk pemeriksaan di dalam aplikasi atau formulir pendaftaran. Setiap hasil membawa skor Sendex, yaitu nilai deliverability per alamat.',
        'Integrasi bawaan Kickbox berfokus pada platform email seperti SendGrid, Mailchimp, dan ActiveCampaign. Kickbox tidak memublikasikan klaim akurasi.',
      ],
    },
    {
      heading: 'Emailable vs Kickbox untuk alamat accept-all dan gateway',
      paragraphs: [
        'Domain accept-all menerima email untuk alamat apa pun, sehingga kotak masuknya sendiri tetap belum dipastikan.',
        'Emailable menandai alamat ini sebagai Risky (berisiko) dan tidak memastikannya. Kickbox mengembalikan field accept_all dan juga membiarkan kotak masuknya belum dipastikan.',
        'Emailable menyebutkan deteksi secure email gateway (gateway keamanan email) seperti Proofpoint, Mimecast, dan Barracuda. Emailable menandai alamat tersebut, bukan menyelesaikannya. Kickbox tidak menyebutkan dukungan untuk gateway.',
      ],
      giggalEdgeLabel: 'Cara Giggal.ai menangani alamat ini.',
      giggalEdge:
        'Giggal.ai memberi hasil dapat dikirim atau tidak dapat dikirim untuk alamat catch-all, dengan biaya 1 kredit per alamat. Giggal.ai memverifikasi di balik 15 secure email gateway yang disebutkan namanya, bukan hanya menandainya.',
    },
    {
      heading: 'Harga Emailable vs Kickbox untuk 10.000 hingga 1.000.000 email',
      paragraphs: [
        'Emailable mematok US$60 untuk 10.000 email, US$420 untuk 100.000, dan US$2.100 untuk satu juta. Paket terkecilnya 5.000 email seharga US$38.',
        'Kickbox mematok US$70 untuk 10.000 email, US$500 untuk 100.000, dan US$2.999 untuk satu juta. Paket awalnya 500 email seharga US$5.',
        'Kedua vendor tidak menagih hasil tidak diketahui. Emailable juga tidak menagih alamat duplikat.',
      ],
      giggalEdgeLabel: 'Harga Giggal.ai per volume.',
      giggalEdge:
        'Giggal.ai mencantumkan harga US$9,90 untuk 10.000, US$76 untuk 100.000, dan US$680 untuk 1.000.000 email. Pembayarannya sesuai pemakaian, tanpa langganan.',
    },
    {
      heading: 'Kredit gratis dan masa berlaku di Emailable dan Kickbox',
      paragraphs: [
        'Emailable memberi 250 kredit gratis, dan kredit berbayarnya tidak pernah kedaluwarsa. Kickbox memberi 100 verifikasi gratis.',
        'Kickbox tidak memublikasikan kebijakan masa berlaku kredit. Tanyakan ke Kickbox sebelum Anda membeli paket besar.',
      ],
      giggalEdgeLabel: 'Tes gratis di Giggal.ai.',
      giggalEdge:
        'Giggal.ai memberi 1.000 kredit gratis tanpa kartu kredit, yang bisa dipakai untuk unggahan massal. Kredit yang Anda beli tidak pernah kedaluwarsa.',
    },
    {
      heading: 'Emailable atau Kickbox: alat verifikasi mana yang dipilih',
      paragraphs: [
        'Pilih Emailable jika Anda membersihkan daftar besar secara massal dan ingin paket gratis yang lebih besar untuk memulai.',
        'Pilih Kickbox jika verifikasi berjalan di dalam kode Anda sendiri lewat API.',
        'Jika daftar Anda B2B, cek berapa banyak kontak yang berada di domain catch-all. Lalu jalankan sampel di alat yang dibuat untuk [verifikasi catch-all](/catch-all-verification) sebelum Anda memilih.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Apakah Emailable lebih baik daripada Kickbox?',
      a: 'Keduanya cocok untuk pekerjaan yang berbeda. Emailable memberi 250 kredit gratis dan sekitar 90 integrasi. Kickbox menawarkan API untuk developer dengan skor Sendex dan 100 verifikasi gratis.',
    },
    {
      q: 'Berapa harga Emailable dan Kickbox untuk 10.000 email?',
      a: 'Emailable seharga US$60 untuk 10.000 email dan Kickbox seharga US$70. Giggal.ai seharga US$9,90 untuk volume yang sama.',
    },
    {
      q: 'Berapa harga Emailable dan Kickbox untuk 1.000.000 email?',
      a: 'Emailable mencantumkan harga US$2.100 dan Kickbox mencantumkan harga US$2.999 untuk satu juta. Giggal.ai mencantumkan harga US$680.',
    },
    {
      q: 'Apakah Emailable atau Kickbox menagih hasil tidak diketahui?',
      a: 'Keduanya tidak menagih. Emailable juga tidak menagih duplikat. Giggal.ai juga mengembalikan kredit untuk hasil tidak diketahui.',
    },
    {
      q: 'Apakah kredit Emailable atau Kickbox kedaluwarsa?',
      a: 'Kredit Emailable tidak pernah kedaluwarsa. Kickbox tidak mencantumkan aturan masa berlaku kredit di halaman harganya.',
    },
    {
      q: 'Bagaimana cara mengetes Giggal.ai dibandingkan Emailable atau Kickbox?',
      a: 'Daftar untuk mendapat 1.000 kredit gratis, tanpa kartu kredit, lalu pakai kredit itu untuk unggahan massal. Unggah daftar yang sama dan bandingkan baris Risky dan accept-all.',
    },
  ],
}

export default content
