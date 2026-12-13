# KasirKita — Toko Pakan

Frontend aplikasi KasirKita dibangun menggunakan React dan Vite. Aplikasi menyediakan antarmuka untuk Login, Dashboard, Kasir, Checkout, serta pengelolaan data toko.

## Teknologi

- React
- Vite
- JavaScript
- CSS
- Lucide React
- Recharts

## Struktur Source Code

```text
frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .env.example
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Konfigurasi Environment

Buat file `.env` berdasarkan `.env.example`.

```env
VITE_API_BASE_URL=http://localhost:3000
```

Variabel `VITE_API_BASE_URL` digunakan untuk menentukan alamat server API yang diakses oleh aplikasi frontend.

Untuk lingkungan produksi, gunakan URL backend cloud yang telah disediakan.

## Menjalankan Aplikasi

Pastikan Node.js sudah terpasang.

Buka terminal pada folder `frontend`, kemudian jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite.

## Build Produksi

Untuk membuat hasil build aplikasi:

```bash
npm run build
```

Hasil build akan disimpan di folder `dist/`.

## Catatan Pengembangan

- `src/components/` digunakan untuk komponen antarmuka yang dapat digunakan kembali.
- `src/pages/` disiapkan untuk pengorganisasian halaman aplikasi.
- `src/services/` digunakan untuk konfigurasi komunikasi API.
- `App.jsx` merupakan komponen utama aplikasi.
- `.env.example` menjadi contoh konfigurasi environment tanpa menyimpan informasi rahasia.

