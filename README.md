# 💍 Undangan Digital Pernikahan

Proyek undangan digital berbasis React + Vite. Frontend-only, tanpa backend — cukup deploy ke Vercel/Netlify/GitHub Pages.

---

## 🚀 Cara Memulai

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

---

## ✏️ Konfigurasi Konten

Semua konten undangan (nama, tanggal, lokasi, rekening) ada di satu file:

```
src/utils/config.js
```

Edit file tersebut sesuai kebutuhan. Tidak perlu menyentuh file lain untuk konten dasar.

---

## 🎯 Fitur & Cara Kustomisasi

### 1. Nama Tamu Dinamis (URL personalisasi)
Kirim undangan dengan URL yang berisi nama tamu:
```
https://undangan-anda.vercel.app/?to=Budi+Santoso
```
Nama tamu akan muncul otomatis di halaman cover.

---

### 2. RSVP → Google Sheets

**Langkah setup:**

1. Buat Google Sheet baru dengan kolom:
   `Timestamp | Nama | Kehadiran | Jumlah Tamu | Pesan`

2. Buka **Extensions → Apps Script**, paste kode berikut:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.timestamp,
    data.name,
    data.attendance,
    data.guests || '-',
    data.message || '-',
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const rows = sheet.getDataRange().getValues();

  // Baris pertama adalah header
  const data = rows.slice(1);

  // Dedup berdasarkan nama: nama sama dihitung 1,
  // yang dipakai adalah entri paling terakhir (update terbaru)
  const unique = new Map();

  data.forEach((row) => {
    const nama = String(row[1]).trim().toLowerCase();
    if (!nama) return;

    unique.set(nama, {
      kehadiran: String(row[2]).toLowerCase(),
      tamu: Number(row[3]) || 0,
    });
  });

  let hadir = 0;
  let tidakHadir = 0;
  let totalTamu = 0;

  unique.forEach(({ kehadiran, tamu }) => {
    if (kehadiran === 'hadir') {
      hadir += 1;
      totalTamu += tamu;
    } else if (kehadiran === 'tidak hadir') {
      tidakHadir += 1;
    }
  });

  const result = {
    hadir,
    tidakHadir,
    totalTamu,
    totalRespons: hadir + tidakHadir,
    totalNamaUnik: unique.size,
  };

  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Klik **Deploy → New Deployment → Web App**
   - Execute as: **Me**
   - Who has access: **Anyone**

4. Copy URL deployment, paste ke `config.js`:
```js
rsvpWebhookUrl: 'https://script.google.com/macros/s/AKfycb.../exec'
```

---

### 3. Galeri Foto

Ganti placeholder di `src/components/Gallery.jsx`:

```js
const placeholderPhotos = [
  { id: 1, url: 'https://res.cloudinary.com/CLOUD_NAME/image/upload/foto1.jpg', label: 'Prewedding 1' },
  { id: 2, url: 'https://res.cloudinary.com/CLOUD_NAME/image/upload/foto2.jpg', label: 'Prewedding 2' },
  // dst...
]
```

**Upload foto ke Cloudinary (gratis):**
1. Daftar di [cloudinary.com](https://cloudinary.com)
2. Upload foto di Media Library
3. Copy URL dan tempel di array di atas

---

### 4. Musik Background

Edit `src/components/MusicPlayer.jsx`:
```js
const MUSIC_URL = 'https://res.cloudinary.com/CLOUD_NAME/video/upload/lagu.mp3'
const MUSIC_TITLE = 'Nama Lagu - Artis'
```

Upload file `.mp3` ke Cloudinary (Media Library → Upload).

---

### 5. Foto Profil Pengantin

Di `src/components/Couple.jsx`, inisial nama saat ini tampil sebagai avatar. 
Untuk menggantinya dengan foto:

```jsx
// Ganti bagian ini di PersonCard:
<div style={{ width: 80, height: 80, borderRadius: '50%', overflow: 'hidden' }}>
  <img src="URL_FOTO" alt={person.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
</div>
```

---

## 🌐 Deploy ke Vercel (Gratis)

```bash
npm install -g vercel
vercel
```

Atau hubungkan repo GitHub ke [vercel.com](https://vercel.com) — auto-deploy setiap push.

**Untuk Netlify:**
```bash
npm run build
# Drag & drop folder dist/ ke netlify.com/drop
```

---

## 📁 Struktur Proyek

```
src/
├── components/
│   ├── Cover.jsx        # Halaman depan / splash
│   ├── Couple.jsx       # Profil pengantin
│   ├── Countdown.jsx    # Hitung mundur
│   ├── Events.jsx       # Detail akad & resepsi
│   ├── Gallery.jsx      # Galeri foto prewedding
│   ├── RSVP.jsx         # Form konfirmasi kehadiran
│   ├── Amplop.jsx       # Rekening / amplop digital
│   ├── Footer.jsx       # Penutup
│   ├── MusicPlayer.jsx  # Pemutar musik floating
│   └── Ornament.jsx     # Elemen dekoratif SVG
├── hooks/
│   ├── useCountdown.js  # Hook hitung mundur
│   └── useScrollReveal.js # Hook animasi scroll
└── utils/
    └── config.js        # ⭐ EDIT DI SINI untuk konten undangan
```

---

## 🛠️ Stack

| Kebutuhan | Solusi | Biaya |
|-----------|--------|-------|
| Hosting | Vercel / Netlify / GitHub Pages | Gratis |
| RSVP storage | Google Sheets + Apps Script | Gratis |
| Foto | Cloudinary free tier | Gratis |
| Musik | Cloudinary free tier | Gratis |
| Domain | Subdomain vercel.app / netlify.app | Gratis |
| Custom domain | Namecheap / Niagahoster | ~Rp 100rb/tahun |

---

Made with ❤️ using React + Vite
