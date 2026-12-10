# Personal Digital CV — Achmad Burhanudin Habibi

Website **Personal Digital CV** untuk tugas mata kuliah **Manajemen Jaringan Telekomunikasi** (metode *Vibe Coding / AI-Assisted Development*). Dibangun menggunakan **HTML5**, **CSS3**, dan **JavaScript modern** tanpa framework atau backend eksternal, sehingga ringan dan siap di-deploy langsung ke **Vercel** maupun **GitHub Pages**.

## Ringkasan Proyek

Tema visual **Signal Lab sinematik**: satu tema gelap navy-hitam dengan gradasi oranye-merah dan detail teknis telekomunikasi, mengikuti mockup desain CV.

### Bagian Konten

1. **Hero / Personal Profile** — nama, peran, ringkasan, statistik (3x CCNA · IPK 3.33 · 6 Proyek).
2. **Tentang Saya** — bio, grid identitas, NIM, tombol Unduh CV (cetak).
3. **Pendidikan & Softskill** — timeline pendidikan, chip softskill, bahasa.
4. **Keahlian** — 5 kartu hardskill, 8 software & tools (klik tool berproyek untuk menyorot proyek), chip vendor.
5. **Pengalaman** — magang Ops Support IPCore di PT. Integrasi Jaringan Ekosistem (Weave), Floor Director, praktikum lab.
6. **Proyek** — 6 proyek dengan diagram teknis SVG, filter kategori, dan modal studi kasus.
7. **Sertifikasi** — 3 sertifikat Cisco Netacad CCNA dengan lightbox.
8. **Kontak** — email (salin), WhatsApp, LinkedIn, GitHub, Instagram, TikTok, dan formulir draf email (`mailto:`).

## Teknologi

HTML5 semantik, CSS3 (custom properties, Grid/Flexbox, `@media print`, `prefers-reduced-motion`), dan JavaScript ES6+ tanpa framework. Bahasa **ID / EN** dapat dialihkan.

## Struktur Berkas

```text
.
├── assets/
│   ├── images/        # foto asli (lihat di bawah)
│   ├── logos/         # logo software & vendor (lokal)
│   ├── avatar.svg     # avatar animasi di header
│   └── favicon.svg
├── cv/ats.html        # halaman cetak CV ATS (1 halaman A4)
├── css/styles.css
├── js/
│   ├── data.js        # SEMUA isi CV + terjemahan ID/EN (edit di sini)
│   ├── diagrams.js    # diagram SVG thumbnail proyek
│   └── main.js        # render & interaksi
├── index.html
└── vercel.json
```

## Mengganti Foto

Taruh file dengan nama persis berikut di `assets/images/`. Selama file belum ada, situs menampilkan placeholder gradasi.

| File | Dipakai di |
| --- | --- |
| `foto-hero.png` | Hero (disarankan PNG latar transparan / cutout) |
| `foto-tentang.jpg` | Kartu foto Tentang Saya (rasio 3:4) |
| `sertifikat-2026.jpg` | Sertifikat Enterprise Networking, Security, and Automation |
| `sertifikat-2025.jpg` | Sertifikat Switching, Routing, and Wireless Essentials |
| `sertifikat-2024.jpg` | Sertifikat Introduction to Networks |

Nama/path dapat diubah di `js/data.js` (`photos` dan `certificates[].image`).

## CV ATS

Tombol "Unduh CV" membuka dialog cetak di halaman yang sama, dengan isi `cv/ats.html` (CV ATS satu kolom, 1 halaman A4). Pilih "Simpan sebagai PDF" untuk mengunduh. Isi CV ini terpisah dari `js/data.js`; edit langsung di `cv/ats.html`.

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
