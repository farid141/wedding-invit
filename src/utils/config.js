// ============================================================
//  KONFIGURASI UNDANGAN — edit bagian ini sesuai kebutuhan
// ============================================================
import bridePhoto from "@/assets/bride.png"
import groomPhoto from "@/assets/groom.png"
import akadPhoto from "@/assets/akad.png"
import resepsiPhoto from "@/assets/resepsi.png"

export const config = {
  // Pasangan
  bride: {
    nickName: 'Nufi',
    firstName: 'Nuril',
    lastName: 'Fikriyah',
    position: 'Putri pertama',
    parents: 'Bpk. Pudjianto & Ibu J. Naqiyah',
    photo: bridePhoto,
  },
  groom: {
    nickName: 'Ardi',
    firstName: 'Ardi Ainnur',
    lastName: 'Rizky',
    position: 'Putra pertama',
    parents: 'Bpk. Madjuri & Ibu Sumiati',
    photo: groomPhoto,
  },

  // Tanggal & Waktu
  dateDisplay: 'Sabtu, 31 Oktober 2026',
  venueName: 'Gubug Makan Mang Engking Yani Golf Surabaya',
  venueAddress: 'Jl. Golf 1 Surabaya, Gn. Sari, Kec. Dukuhpakis, Surabaya',
  venueMaps: 'https://maps.app.goo.gl/FZ2hSdYgGebaPMrB9',
  akad: {
    time: 'Pukul 08.00 WIB – selesai',
    photo: akadPhoto,
  },
  resepsi: {
    time: 'Pukul 11.00 – 14.00 WIB',
    photo: resepsiPhoto,
  },

  // Countdown target (gunakan tanggal akad)
  countdownTarget: '2026-10-31T08:00:00',

  // Rekening
  rekening: [
    { bank: 'BCA', number: '000000000000000', name: 'Nuril Fikriyah', qris: null },
    { bank: 'BNI', number: '000000000000000', name: 'Ardi Ainnur Rizky', qris: null },
  ],

  giftPerson: 'Nuril Fikriyah - 082141191145',
  giftAddress: 'Bungurasih Utara Gg. Irak 27 BLK',
  giftAddressHint: '(Rumah tembok kuning depan kebun pisang)',

  // Google Apps Script URL untuk RSVP
  // Ganti dengan URL deployment Apps Script Anda
  rsvpWebhookUrl: 'https://script.google.com/macros/s/AKfycbyHF7SjsPoDJXqqqCeO4zl5AcNb5OK7LZhyH_2izQ0e2datdlTaKcpDbONG5Op8Hxnxpg/exec',

  // Jumlah kursi max per undangan (0 = tidak dibatasi)
  maxGuests: 2,
}
