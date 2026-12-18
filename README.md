# Portfolio Aisyah Nur Ad-diin

Website portofolio pribadi **Aisyah Nur Ad-diin** untuk program **EKSIS 2026**, dibangun menggunakan HTML5, CSS3, Vanilla JavaScript, dan cloud database **Supabase**.

## Fitur Utama
- **Profil & Konten Dinamis**: Data profil, program studi, daftar keahlian, dan project pilihan dimuat dari database Supabase dengan fallback lokal.
- **Responsive Design**: Tata letak adaptif untuk smartphone, tablet, dan desktop.
- **Dark Mode**: Pilihan tema terang dan gelap yang tersimpan di `localStorage`.
- **Kontak & Buku Tamu**: Pengiriman pesan pengunjung langsung ke Supabase dengan validasi input, proteksi XSS, dan penyamaran alamat email otomatis.

## Tech Stack
- **Frontend**: HTML5 Semantik, CSS3 Modern (Flexbox & CSS Grid), Vanilla JavaScript.
- **Database**: [Supabase](https://supabase.com) (PostgreSQL Cloud + Row Level Security).
- **Icons & Fonts**: Font Awesome 6, Google Fonts (`Newsreader` & `Plus Jakarta Sans`).

## Struktur Direktori
```text
ADDIIN/
├── index.html               # Halaman utama portofolio
├── README.md                # Dokumentasi proyek
├── .gitignore               # Daftar file yang diabaikan Git
├── capylingo/               # Aplikasi web CapyLingo offline
│   ├── index.html
│   └── capylingo-redesign.css
├── supabase/
│   └── schema.sql           # Skrip DDL tabel, RLS, dan seed data awal
└── assets/
    ├── css/
    │   └── style.css        # Stylesheet utama & variabel tema
    ├── js/
    │   └── main.js          # Logika interaktif & integrasi Supabase
    └── img/
        ├── profile.jpg      # Foto profil (format web)
        ├── thumb-portfolio.webp
        └── thumb-capylingo.webp
```

## Menjalankan Proyek Secara Lokal
Proyek ini berjalan langsung di sisi browser tanpa memerlukan server backend lokal:
1. Buka folder proyek ini di **VS Code**.
2. Jalankan `index.html` menggunakan ekstensi **Live Server** (atau buka langsung di browser).

## Konfigurasi Supabase
1. Buat proyek di [Supabase](https://supabase.com).
2. Jalankan skrip `supabase/schema.sql` pada menu **SQL Editor** Supabase.
3. Ambil **Project URL** dan **Publishable Key** dari menu **Project Settings > Data API / API Keys**.
4. Pasang kredensial tersebut ke dalam `SUPABASE_CONFIG` pada `assets/js/main.js`:
   ```javascript
   const SUPABASE_CONFIG = {
     url: "https://YOUR_PROJECT_ID.supabase.co",
     anonKey: "YOUR_PUBLISHABLE_KEY",
   };
   ```

## Deployment
Siap di-deploy secara instan ke [Vercel](https://vercel.com), GitHub Pages, atau Netlify dengan menghubungkan repositori GitHub proyek ini.
