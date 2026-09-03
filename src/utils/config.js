// ============================================================
//  KONFIGURASI UNDANGAN — edit bagian ini sesuai kebutuhan
// ============================================================

export const config = {
  // Pasangan
  bride: {
    nickName: 'Nufi',
    firstName: 'Nuril',
    lastName: 'FIKRIYAH',
    parents: 'Putri pertama Bpk. Pudjianto & Ibu J. Naqiyah',
  },
  groom: {
    nickName: 'Ardi',
    firstName: 'Ardi',
    lastName: 'AINNUR RIZKY',
    parents: 'Putra pertama Bpk. Madjuri & Ibu Sumiati',
  },

  // Tanggal & Waktu
  dateDisplay: 'Sabtu, 31 Oktober 2026',
  akad: {
    date: '2026-10-31',
    dateDisplay: 'Sabtu, 31 Oktober 2026',
    time: 'Pukul 08.00 WIB – selesai',
    venue: 'Masjid Al-Ikhlas',
    address: 'Jl. Merdeka No. 12, Bandung',
    mapsUrl: 'https://maps.google.com/?q=Masjid+Al-Ikhlas+Bandung',
    wazeUrl: 'https://waze.com/ul?q=Masjid+Al-Ikhlas+Bandung',
  },
  resepsi: {
    date: '2026-10-31',
    dateDisplay: 'Sabtu, 31 Oktober 2026',
    time: 'Pukul 11.00 – 14.00 WIB',
    venue: 'Gedung Serbaguna Graha Indah',
    address: 'Jl. Kopo Raya No. 88, Bandung',
    mapsUrl: 'https://maps.google.com/?q=Graha+Indah+Bandung',
    wazeUrl: 'https://waze.com/ul?q=Graha+Indah+Bandung',
  },

  // Countdown target (gunakan tanggal akad)
  countdownTarget: '2026-10-31T08:00:00',

  // Rekening
  rekening: [
    { bank: 'BCA', number: '000000000000000', name: 'Nuril Fikriyah', qris: null },
    { bank: 'BNI', number: '000000000000000', name: 'Rizky Pratama Santoso', qris: null },
  ],

  // Google Apps Script URL untuk RSVP
  // Ganti dengan URL deployment Apps Script Anda
  rsvpWebhookUrl: 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec',

  // Jumlah kursi max per undangan (0 = tidak dibatasi)
  maxGuests: 4,
}
