export const APP_NAME = 'Kos-Ku';
export const APP_TAGLINE =
  'Kos nyaman, aman, dan terjangkau untuk mahasiswa & pekerja di Pematangsiantar';
export const ADDRESS = 'Pematangsiantar, Sumatra Utara, Indonesia';
export const OPERATING_HOURS = '08.00 - 20.00 WIB';

export const MAPS_URL =
  'https://www.google.com/maps?q=Pematangsiantar,+Sumatra+Utara,+Indonesia';
export const MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Pematangsiantar,+Sumatra+Utara,+Indonesia&output=embed';

export const WA_DEFAULT_MESSAGE =
  'Halo, saya tertarik dengan kamar kos. Boleh minta info ketersediaan?';

export const STALE_DATA_NOTICE =
  'Data mungkin tidak terkini — menampilkan data contoh.';

export const ROOM_TYPE_FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'standard', label: 'Standard' },
  { id: 'vip', label: 'VIP' },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Bagaimana cara booking kamar?',
    answer:
      'Klik tombol WhatsApp pada kamar yang kamu minati, lalu chat admin. Admin akan cek ketersediaan, atur jadwal survei (jika ada), dan mengunci kamar setelah DP diterima.',
  },
  {
    question: 'Apakah ada biaya deposit / DP?',
    answer:
      'Ada. DP berfungsi untuk mengunci kamar agar tidak diambil penyewa lain. Nominal DP akan diinformasikan admin saat chat, dan biasanya dipotong dari sewa bulan pertama.',
  },
  {
    question: 'Apakah harga sudah termasuk listrik, air, dan WiFi?',
    answer:
      'Setiap tipe kamar memiliki kebijakan yang berbeda. Rincian biaya bulanan (listrik, air, WiFi) akan dijelaskan lengkap oleh admin sebelum kamu melakukan pembayaran.',
  },
  {
    question: 'Boleh membawa tamu menginap?',
    answer:
      'Aturan tamu mengikuti peraturan rumah kos yang berlaku. Silakan konfirmasi langsung ke admin melalui WhatsApp agar tidak ada kesalahpahaman saat menghuni.',
  },
  {
    question: 'Bagaimana sistem pembayaran sewa?',
    answer:
      'Pembayaran dilakukan per bulan di muka melalui transfer bank atau e-wallet. Bukti pembayaran dikirim ke admin via WhatsApp untuk dicatat.',
  },
  {
    question: 'Kapan saya bisa mulai menghuni?',
    answer:
      'Kamar siap huni bisa langsung ditempati setelah DP diterima dan admin mengonfirmasi jadwal serah terima kunci sesuai kesepakatan.',
  },
];