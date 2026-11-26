# Website Portofolio Pribadi — Tahap 1

Proyek ini dibangun berdasarkan dokumen **Product Requirements Document (PRD) Versi 1.0** untuk mahasiswa Program Studi **Sistem Informasi, Universitas Nusantara PGRI Kediri** dan anggota komunitas **SIKOKI**.

---

## 🚀 Fitur Utama (Tahap 1 — Kerangka Utama)

- **Semantic HTML5 & Dark Mode Elegan:** Latar belakang utama `slate-950`, permukaan kartu `slate-900`, aksen `emerald-400` dan `cyan-400`.
- **Navbar Sticky & Responsif:** Navigasi ke bagian *Tentang*, *Keahlian*, *Proyek*, dan *Kontak*.
- **Mobile Hamburger Menu:** Didukung tombol aksesibel (`aria-expanded`, `aria-label`, navigasi keyboard, auto-close saat tautan diklik).
- **Hero Section:** Memuat sapaan, nama lengkap, peran *Web Developer & UI/UX Enthusiast*, deskripsi ringkas (maksimal 2 kalimat), tombol CTA *Lihat Proyek*, dan foto profil berbentuk lingkaran.
- **Section Tentang Saya:** Profil mahasiswa semester 3 Sistem Informasi UNP Kediri dan keterlibatan di komunitas koding SIKOKI.
- **Section Keahlian (Tech Stack):** Pengelompokan keahlian terstruktur (Frontend, UI/UX & Design, Tools & Workflow) dengan Lucide Icons dan label teks.
- **Placeholder Proyek & Kontak:** Menyiapkan tautan navigasi untuk pengembangan Tahap 2.
- **Performa & Aksesibilitas:** Tanpa framework JavaScript berat, ramah keyboard, dan siap di-deploy langsung ke **GitHub Pages**.

---

## 📁 Struktur Berkas

```text
SIKOKI/
├── index.html                  # Pengarah otomatis ke Project1
└── Project1/
    ├── PRD_Portofolio_Personal.md # Dokumen spesifikasi PRD
    ├── index.html              # Halaman web utama
    ├── script.js               # Logika interaksi Vanilla JS
    ├── README.md               # Dokumentasi proyek
    └── assets/
        └── images/
            ├── profile.jpg     # Foto profil utama
            └── profile.svg     # Vektor avatar fallback
```

---

## 🛠️ Teknologi yang Digunakan

| Komponen | Teknologi |
|---|---|
| Struktur & Markup | HTML5 Semantik |
| Styling & Layout | Tailwind CSS (via Official CDN) |
| Interaktivitas | Vanilla JavaScript (ES6+) |
| Tipografi | Google Fonts (*Plus Jakarta Sans* & *Inter*) |
| Ikon Antarmuka | Lucide Icons (via CDN) |
| Hosting Target | GitHub Pages (Statis, tanpa build step) |

---

## 💻 Cara Menjalankan Secara Lokal

1. **Buka Langsung di Browser:**
   - Cukup klik ganda berkas `Project1/index.html` pada File Explorer Anda.
2. **Menggunakan Live Server (VS Code / Antigravity):**
   - Klik kanan pada `Project1/index.html` dan pilih **Open with Live Server**.
3. **Menggunakan Python HTTP Server:**
   ```bash
   # Jalankan di dalam folder Project1
   python -m http.server 8000
   ```
   Lalu buka peramban di `http://localhost:8000`.

---

## 🌐 Panduan Deployment ke GitHub Pages

1. Inisialisasi git dan buat commit awal:
   ```bash
   git init
   git add .
   git commit -m "feat: inisialisasi portofolio pribadi tahap 1 sesuai PRD"
   ```
2. Hubungkan ke repositori GitHub Anda:
   ```bash
   git remote add origin https://github.com/<username-anda>/<nama-repo>.git
   git branch -M main
   git push -u origin main
   ```
3. Di GitHub: Buka **Settings** > **Pages** > Pada bagian **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
4. Website Anda akan aktif secara publik dalam beberapa menit.

---

## ✍️ Cara Menyesuaikan Informasi Pribadi

Buka berkas `Project1/index.html` untuk mengubah:
- **Nama Pemilik:** Ganti `Rian Pratama` dengan nama lengkap Anda.
- **Foto Profil:** Simpan foto Anda di `Project1/assets/images/profile.jpg`.
- **Deskripsi Hero & Tentang:** Sesuaikan deskripsi dan riwayat keahlian sesuai profil aktual Anda.
