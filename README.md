# Personal Digital CV — Achmad Burhanudin Habibi

Website **Personal Digital CV** untuk tugas mata kuliah **Manajemen Jaringan Telekomunikasi** (metode *Vibe Coding / AI-Assisted Development*). Dibangun menggunakan **HTML5**, **CSS3**, dan **JavaScript modern** tanpa framework atau backend eksternal, sehingga ringan dan siap di-deploy langsung ke **Vercel** maupun **GitHub Pages**.

## Ringkasan Proyek

Website ini mengusung tema visual **RF & Fiber Signal Lab** (mode *Technical Drafting* terang dan *Oscilloscope Lab* gelap) yang terinspirasi langsung dari latar belakang pendidikan dan pengalaman praktis di **D4 Teknik Telekomunikasi — Politeknik Negeri Semarang**.

### Bagian Konten (Sesuai Ketentuan Tugas)

1. **Personal Profile** — Identitas, foto formal, ringkasan fokus keahlian, serta panel *Signal Lab* interaktif (simulasi *RF Microstrip*, *FTTH Fiber Optic*, dan *IoT Fogponic*).
2. **About Me** — Minat teknis, karakter kerja, tujuan karier, serta ringkasan identitas akademik.
3. **Education** — Riwayat pendidikan (Politeknik Negeri Semarang & SMA Negeri 1 Jeruklegi).
4. **Skills** — Pemisahan *Hardskill & Tools* vs *Softskill & Bahasa*, lengkap dengan *Toolchain Inspector* yang menyorot proyek terkait saat sebuah perangkat diklik.
5. **Experience** — Pengalaman magang **Ops Support (Divisi NetDev · Sub Divisi IPCore) di PT. Weave** (konfigurasi MikroTik, Huawei, Nokia & maintenance site), *Floor Director* tim *Broadcasting*, dan rekayasa praktikum laboratorium teknik telekomunikasi.
6. **Projects** — Enam proyek akademik (IoT Fogponic, Antena Mikrostrip, Jalur Fiber Optik, Topologi Jaringan, Web Controlling Debit Air, dan Talkshow Broadcasting) dengan filter kategori dan dialog detail proyek.
7. **Certificates** — Sertifikasi resmi Cisco Netacad CCNA (*Introduction to Networks* 2024, *Switching, Routing, and Wireless Essentials* 2025, dan *Enterprise Networking, Security, and Automation* 2026).
8. **Contact** — Email (`hahanburhan3@gmail.com`), WhatsApp, GitHub (`Burhanudn0208`), Instagram (`@brhnudn.habibi`), serta formulir kontak sisi klien (`mailto:`).

> **Catatan Privasi:** Alamat rumah lengkap tidak dicantumkan di repositori publik sesuai ketentuan keamanan data tugas.

## Teknologi yang Digunakan

- **HTML5**: Struktur semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), atribut aksesibilitas ARIA, dan metadata SEO/Open Graph.
- **CSS3**: Custom Properties (tema terang & gelap), CSS Grid & Flexbox responsif untuk desktop hingga smartphone, serta aturan `@media print` untuk mencetak CV.
- **JavaScript (ES6+)**:
  - Visualisasi `<canvas>` interaktif (*RF Patch*, *FTTH Link*, *IoT Fogponic*) dengan dukungan `prefers-reduced-motion` dan tombol jeda.
  - Pengalih bahasa **ID / EN** dan pengalih tema **Terang / Gelap** (`localStorage`).
  - Filter kategori proyek & keahlian, *Toolchain Inspector*, dialog detail proyek yang dapat diakses keyboard (`Esc`), serta validasi formulir sisi klien.

## Struktur Berkas

```text
.
├── assets/
│   ├── favicon.svg
│   └── profile.jpg
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── index.html
├── vercel.json
└── README.md
```

## Bagian Opsional yang Dapat Dilengkapi

- **Tautan Verifikasi Credly / Netacad** pada bagian *Certificates* (opsional).

## Cara Menjalankan Secara Lokal

```bash
python3 -m http.server 8080
```

Buka `http://localhost:8080` melalui browser.

## Cara Deploy ke GitHub & Vercel

1. Buat repositori publik baru di GitHub (misalnya `personal-digital-cv`).
2. Unggah seluruh berkas proyek:
   ```bash
   git init
   git add .
   git commit -m "Initial Personal Digital CV"
   git branch -M main
   git remote add origin https://github.com/USERNAME/personal-digital-cv.git
   git push -u origin main
   ```
3. Buka [vercel.com](https://vercel.com), pilih **Add New → Project**, hubungkan repositori GitHub tersebut, lalu klik **Deploy** (konfigurasi statis otomatis terdeteksi).
