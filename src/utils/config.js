// ============================================================
//  KONFIGURASI UNDANGAN — edit bagian ini sesuai kebutuhan
// ============================================================

export const config = {
  // Pasangan
  bride: {
    name: 'Siti Rahayu',
    fullName: 'Siti Rahayu Putri, S.Pd.',
    parents: 'Bapak Ahmad Fauzi & Ibu Sari Dewi',
  },
  groom: {
    name: 'Rizky Pratama',
    fullName: 'Rizky Pratama Santoso, S.T.',
    parents: 'Bapak Hendra Santoso & Ibu Nur Aini',
  },

  // Tanggal & Waktu
  akad: {
    date: '2025-08-17',        // format YYYY-MM-DD
    dateDisplay: 'Ahad, 17 Agustus 2025',
    time: '08.00 – 10.00 WIB',
    venue: 'Masjid Al-Ikhlas',
    address: 'Jl. Merdeka No. 12, Bandung',
    mapsUrl: 'https://maps.google.com/?q=Masjid+Al-Ikhlas+Bandung',
    wazeUrl: 'https://waze.com/ul?q=Masjid+Al-Ikhlas+Bandung',
  },
  resepsi: {
    date: '2025-08-17',
    dateDisplay: 'Ahad, 17 Agustus 2025',
    time: '11.00 – 14.00 WIB',
    venue: 'Gedung Serbaguna Graha Indah',
    address: 'Jl. Kopo Raya No. 88, Bandung',
    mapsUrl: 'https://maps.google.com/?q=Graha+Indah+Bandung',
    wazeUrl: 'https://waze.com/ul?q=Graha+Indah+Bandung',
  },

  // Countdown target (gunakan tanggal akad)
  countdownTarget: '2025-08-17T08:00:00',

  // Rekening
  rekening: [
    { bank: 'BCA', number: '1234567890', name: 'Siti Rahayu Putri', qris: null },
    { bank: 'Mandiri', number: '0987654321', name: 'Rizky Pratama Santoso', qris: null },
  ],

  // Google Apps Script URL untuk RSVP
  // Ganti dengan URL deployment Apps Script Anda
  rsvpWebhookUrl: 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec',

  // Jumlah kursi max per undangan (0 = tidak dibatasi)
  maxGuests: 4,
}
