# Product Requirements Document (PRD)
## Website Portofolio Pribadi — Tahap 1

| Informasi | Detail |
|---|---|
| Produk | Website Portofolio Pribadi |
| Pemilik | Mahasiswa Program Studi Sistem Informasi |
| Institusi | Universitas Nusantara PGRI Kediri |
| Semester | 5 |
| Komunitas | SIKOKI |
| Versi | 1.1 |
| Tahap | Tahap 1 — Kerangka Utama |
| Platform | Website statis |
| Deployment | GitHub Pages |

---

## 1. Ringkasan Produk

Website Portofolio Pribadi merupakan website statis untuk memperkenalkan identitas profesional, latar belakang, minat, dan kompetensi teknis pemilik website. Target pengunjungnya adalah dosen, rekan komunitas koding SIKOKI, rekruter magang, dan pengunjung umum.

Kesan profesional perlu terbentuk dalam sekitar 10 detik pertama. Karena itu, nama, peran, ringkasan profil, dan akses menuju proyek harus mudah ditemukan.

Tahap pertama berfokus pada Navbar, Hero Section, Tentang Saya, dan Keahlian. Tautan Proyek dan Kontak disiapkan untuk pengembangan berikutnya.

## 2. Latar Belakang

Portofolio digital menjadi media untuk menampilkan profil dan kompetensi secara ringkas, terstruktur, dan mudah diakses. Website dibuat ringan, mudah dipelajari, dan dapat dipublikasikan tanpa backend.

HTML5 semantik, Tailwind CSS melalui CDN resmi, dan Vanilla JavaScript dipilih agar implementasi sederhana, mudah dirawat, dan tidak bergantung pada framework JavaScript berat.

## 3. Tujuan Produk

1. Memperkenalkan identitas profesional pemilik website.
2. Menampilkan peran sebagai **Web Developer & UI/UX Enthusiast**.
3. Menyampaikan latar belakang dan keahlian secara ringkas.
4. Memberikan pengalaman nyaman di desktop, tablet, dan ponsel.
5. Menyediakan fondasi yang mudah dikembangkan.
6. Memungkinkan deployment sebagai website statis melalui GitHub Pages.

### 3.1 Indikator Keberhasilan

- Pengunjung dapat mengenali nama, peran, dan fokus kompetensi dalam sekitar 10 detik.
- Navigasi mudah ditemukan dan mengarah ke bagian yang sesuai.
- Menu hamburger berfungsi pada layar kecil.
- Tidak ada scroll horizontal pada ukuran layar umum.
- Tampilan konsisten dengan tema visual.
- Website dapat dipublikasikan tanpa backend.

## 4. Target Pengguna

| Pengguna | Kebutuhan |
|---|---|
| Dosen | Melihat identitas, latar belakang, minat, dan kompetensi mahasiswa |
| Rekan komunitas SIKOKI | Mengenal minat serta kemampuan teknis pemilik |
| Rekruter magang | Mendapat gambaran awal profil dan kompetensi kandidat |
| Pengunjung umum | Mengetahui informasi dasar pemilik |

## 5. Ruang Lingkup

### 5.1 Termasuk Tahap 1

- Navbar sticky dengan logo teks nama pemilik.
- Navigasi Tentang, Keahlian, Proyek, dan Kontak.
- Menu hamburger yang berfungsi pada layar ponsel.
- Hero berisi sapaan, nama lengkap, peran, deskripsi, CTA, dan foto profil.
- Section Tentang Saya.
- Section Keahlian/Tech Stack.
- Ikon menggunakan Lucide Icons melalui CDN.
- Dark mode dan layout responsif.
- Interaksi dasar dengan Vanilla JavaScript.
- Komentar HTML singkat pada awal setiap section utama.

### 5.2 Di Luar Tahap 1

- Halaman detail proyek atau studi kasus.
- Formulir kontak yang mengirim pesan ke server.
- Backend, database, autentikasi, atau dashboard admin.
- Blog, integrasi API, dan animasi kompleks.

Navigasi Proyek dan Kontak tetap ditampilkan. Untuk tahap ini, tautannya dapat menuju section placeholder yang dilengkapi kemudian.

## 6. Struktur Halaman dan Kebutuhan Konten

### 6.1 Navbar

**Tujuan:** Memudahkan pengunjung berpindah ke bagian utama website.

**Persyaratan:**
- Menggunakan elemen semantik `<header>` dan `<nav>`.
- Berada di bagian atas dan tetap terlihat saat halaman digulir (`position: sticky`).
- Logo teks nama pemilik berada di kiri.
- Menu Tentang, Keahlian, Proyek, dan Kontak berada di kanan pada desktop.
- Tombol hamburger tampil pada layar kecil dan membuka/menutup menu.
- Menu mobile tertutup setelah tautan dipilih.
- Tombol memiliki `aria-label` dan status `aria-expanded`.
- Navigasi dapat digunakan dengan keyboard.

Konten logo: `[Nama Lengkap]`.

### 6.2 Hero Section

**Tujuan:** Menyampaikan identitas dan positioning profesional dengan cepat.

**Elemen wajib:**
1. Sapaan singkat, misalnya “Halo, saya”.
2. Nama lengkap: `[Nama Lengkap]`.
3. Peran: **Web Developer & UI/UX Enthusiast**.
4. Deskripsi maksimal dua kalimat.
5. CTA **“Lihat Proyek”**.
6. Foto profil dalam bingkai lingkaran.
7. Ikon Lucide sebagai elemen pendukung jika diperlukan.

CTA mengarah ke section Proyek/placeholder. Foto profil memiliki teks alternatif. Pada layar kecil, konten disusun vertikal.

**Contoh deskripsi awal:**

> Saya mahasiswa Sistem Informasi yang tertarik pada pengembangan website dan desain antarmuka. Saya senang mempelajari teknologi baru serta membangun pengalaman digital yang fungsional dan mudah digunakan.

### 6.3 Tentang Saya (About)

**Tujuan:** Memberikan konteks mengenai latar belakang, minat, dan aktivitas pemilik.

**Persyaratan:**
- Menggunakan elemen `<section>` dengan heading jelas.
- Memuat paragraf profil yang ringkas dan mudah dipindai.
- Mencantumkan status sebagai mahasiswa Program Studi Sistem Informasi semester 5 di Universitas Nusantara PGRI Kediri.
- Dapat menyebut keaktifan di komunitas koding SIKOKI.
- Informasi faktual, profesional, dan tidak berlebihan.
- Menggunakan permukaan kartu slate-900 dan border slate-800 bila sesuai.

### 6.4 Keahlian (Tech Stack)

**Tujuan:** Memperlihatkan teknologi dan kompetensi yang dikuasai atau sedang dipelajari.

**Persyaratan:**
- Menggunakan elemen `<section>` dengan heading “Keahlian” atau “Tech Stack”.
- Keahlian ditampilkan sebagai kartu, chip, atau kelompok kategori.
- Setiap teknologi memiliki label teks; ikon hanya sebagai pendukung.
- Hanya tampilkan teknologi yang benar-benar pernah digunakan atau sedang dipelajari.

Kategori awal yang dapat diisi:
- Frontend: HTML5, CSS, JavaScript, Tailwind CSS.
- UI/UX & Design: `[isi sesuai kemampuan aktual]`.
- Tools: `[isi sesuai tools yang digunakan]`.

Daftar tersebut merupakan contoh, bukan klaim bahwa seluruh teknologi telah dikuasai.

## 7. Persyaratan Desain UI/UX

### 7.1 Arah Visual

- Gaya dark mode elegan, modern, minimalis, dan profesional.
- Latar utama: `slate-950`.
- Permukaan kartu: `slate-900`.
- Border: `slate-800`.
- Aksen utama: `emerald-400`.
- Aksen sekunder: `cyan-400`.
- Kontras teks dan latar harus memadai.
- Gunakan whitespace yang cukup agar halaman tidak terasa padat.

### 7.2 Tipografi

- Heading dan judul: **Plus Jakarta Sans** dari Google Fonts.
- Paragraf dan teks isi: **Inter** dari Google Fonts.
- Hierarki ukuran, ketebalan, dan jarak teks harus konsisten.

### 7.3 Ikon

- Gunakan Lucide Icons melalui CDN.
- Ikon memiliki ukuran dan gaya visual konsisten.
- Ikon dekoratif disembunyikan dari pembaca layar bila tidak informatif.
- Tombol ikon wajib memiliki nama aksesibel.

### 7.4 Responsivitas

- Desktop: navbar horizontal; hero dapat menggunakan dua kolom.
- Tablet: ukuran heading, jarak, dan lebar konten menyesuaikan.
- Mobile: navbar hamburger dan hero vertikal.
- Kartu keahlian menyesuaikan jumlah kolom.
- Tidak ada overflow horizontal pada viewport kecil.

## 8. Persyaratan Teknis

### 8.1 Teknologi

| Teknologi | Penggunaan |
|---|---|
| HTML5 semantik | Struktur dan konten halaman |
| Tailwind CSS via CDN resmi | Styling dan layout |
| Vanilla JavaScript | Menu mobile dan interaksi sederhana |
| Google Fonts | Plus Jakarta Sans dan Inter |
| Lucide Icons via CDN | Ikon antarmuka |
| GitHub Pages | Hosting website statis |

### 8.2 Struktur File

```text
portfolio/
├── index.html
├── script.js
└── assets/
    └── images/
        └── profile.jpg
```

Foto profil merupakan aset pendukung. Jika belum tersedia, halaman tetap harus menampilkan placeholder/fallback yang rapi.

### 8.3 Ketentuan Implementasi

- File utama bernama `index.html`.
- Logika interaksi diletakkan di `script.js` dan dipanggil dengan atribut `defer`.
- Gunakan `<header>`, `<nav>`, `<main>`, `<section>`, dan `<footer>` bila diperlukan.
- Setiap section memiliki `id` yang sesuai dengan tautan navigasi.
- Gunakan heading secara berurutan.
- Hindari framework JavaScript berat dan backend.
- Gunakan path relatif untuk aset agar kompatibel dengan GitHub Pages.
- Muat library eksternal dari CDN resmi.

## 9. Aksesibilitas

- Gambar informatif memiliki atribut `alt`.
- Kontrol interaktif dapat digunakan dengan keyboard.
- Fokus keyboard terlihat jelas.
- Tombol hamburger menggunakan elemen `<button>`.
- Status menu disampaikan melalui `aria-expanded`.
- Tautan dan tombol memiliki label jelas.
- Kontras teks dan latar memadai.
- Informasi tidak disampaikan hanya melalui warna atau ikon.
- Jika ada animasi, hormati preferensi `prefers-reduced-motion`.

## 10. Persyaratan Fungsional

| ID | Persyaratan | Prioritas |
|---|---|---|
| FR-01 | Navbar sticky tampil di bagian atas | Must |
| FR-02 | Logo nama pemilik tampil di kiri navbar | Must |
| FR-03 | Empat tautan navigasi tersedia | Must |
| FR-04 | Hamburger tampil pada layar kecil | Must |
| FR-05 | Hamburger membuka dan menutup navigasi | Must |
| FR-06 | Menu mobile tertutup setelah tautan dipilih | Should |
| FR-07 | Hero menampilkan sapaan, nama, peran, dan deskripsi | Must |
| FR-08 | Deskripsi Hero maksimal dua kalimat | Must |
| FR-09 | CTA “Lihat Proyek” menuju section Proyek/placeholder | Must |
| FR-10 | Foto profil tampil dalam bingkai lingkaran | Must |
| FR-11 | Section Tentang Saya menampilkan profil singkat | Must |
| FR-12 | Section Keahlian menampilkan teknologi/kompetensi | Must |
| FR-13 | Ikon menggunakan Lucide Icons via CDN | Should |
| FR-14 | Komentar HTML singkat ada di awal setiap section utama | Must |
| FR-15 | Layout responsif pada desktop, tablet, dan mobile | Must |

## 11. Persyaratan Non-Fungsional

- **Performa:** halaman ringan dan tidak memuat library yang tidak diperlukan.
- **Kompatibilitas:** mendukung browser modern seperti Chrome, Edge, Firefox, dan Safari.
- **Maintainability:** kode mudah dibaca, penamaan jelas, dan komentar seperlunya.
- **Portabilitas:** dapat di-host di GitHub Pages.
- **Keamanan:** tidak menyimpan data sensitif atau kredensial di sisi klien.
- **Reliabilitas:** konten tetap dapat dibaca jika foto atau ikon eksternal gagal dimuat.

## 12. Data yang Perlu Dilengkapi

| Elemen | Nilai |
|---|---|
| Nama lengkap | `[Nama Lengkap]` |
| Peran | Web Developer & UI/UX Enthusiast |
| Program studi | Sistem Informasi |
| Semester | 5 |
| Institusi | Universitas Nusantara PGRI Kediri |
| Komunitas | SIKOKI |
| Foto profil | `[Path/nama file foto]` |
| Deskripsi Hero | `[Maksimal dua kalimat]` |
| Ringkasan About | `[Paragraf profil]` |
| Daftar keahlian | `[Teknologi yang benar-benar dikuasai/dipelajari]` |

## 13. Kriteria Penerimaan (Acceptance Criteria)

Tahap pertama selesai apabila:
1. `index.html` dan `script.js` tersedia serta saling terhubung.
2. Navbar sticky memiliki empat tautan navigasi.
3. Menu hamburger berfungsi pada layar mobile.
4. Hero menampilkan sapaan, nama, peran, deskripsi maksimal dua kalimat, CTA, dan foto profil bulat.
5. Section Tentang Saya dan Keahlian tersedia dengan konten awal.
6. Tema warna, tipografi, dan ikon sesuai spesifikasi.
7. Setiap section utama diawali komentar HTML singkat.
8. Tampilan responsif dan tidak memiliki overflow horizontal.
9. Navigasi dapat digunakan dengan keyboard dan memiliki atribut aksesibilitas relevan.
10. Website dapat dibuka lokal dan dipublikasikan melalui GitHub Pages.

## 14. Rencana Pengujian

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| TC-01 | Membuka halaman di desktop | Section tampil dengan layout desktop |
| TC-02 | Membuka halaman di mobile | Layout menyesuaikan tanpa scroll horizontal |
| TC-03 | Klik tombol hamburger | Menu mobile terbuka |
| TC-04 | Klik hamburger saat menu terbuka | Menu tertutup |
| TC-05 | Memilih tautan menu mobile | Menu tertutup dan menuju section terkait |
| TC-06 | Klik CTA “Lihat Proyek” | Menuju section Proyek/placeholder |
| TC-07 | Memeriksa foto profil | Foto tampil bulat dan memiliki alt |
| TC-08 | Navigasi menggunakan keyboard | Fokus terlihat dan kontrol berfungsi |
| TC-09 | CDN ikon gagal dimuat | Label dan fungsi utama tetap dapat dipahami |
| TC-10 | Membuka melalui GitHub Pages | Halaman dan aset dimuat dengan path benar |

## 15. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Foto profil belum tersedia | Hero belum lengkap | Sediakan placeholder/fallback |
| Nama dan konten belum final | Informasi kurang personal | Ganti placeholder sebelum publikasi |
| CDN gagal dimuat | Font, styling, atau ikon berubah | Gunakan fallback dan jaga keterbacaan |
| Path aset salah | Gambar/file tidak ditemukan | Gunakan path relatif dan uji deployment |
| Daftar keahlian terlalu luas | Portofolio terkesan tidak akurat | Tampilkan kemampuan aktual |
| Menu mobile tidak aksesibel | Pengalaman pengguna terganggu | Uji keyboard, label, dan ARIA |

## 16. Tahapan Pengembangan

### Tahap 1 — Kerangka Utama
- Menyiapkan `index.html` dan `script.js`.
- Membuat navbar sticky dan menu hamburger.
- Membuat Hero, Tentang Saya, dan Keahlian.
- Menerapkan dark mode dan layout responsif.
- Menambahkan komentar HTML pada awal section.
- Melakukan pengujian dasar.

### Tahap 2 — Proyek dan Kontak
- Menambahkan daftar proyek dan detail kontribusi.
- Menambahkan tautan repository dan demo.
- Menambahkan informasi kontak dan tautan profesional.

### Tahap 3 — Penyempurnaan dan Publikasi
- Menyempurnakan konten, foto, dan visual.
- Memeriksa responsivitas, aksesibilitas, dan performa.
- Menguji deployment GitHub Pages.
- Memperbarui metadata dan preview saat dibagikan.

## 17. Definition of Done

Tahap 1 dianggap selesai ketika seluruh kriteria penerimaan terpenuhi, tidak ada masalah fungsional utama, tampilan diuji pada beberapa ukuran layar, placeholder penting ditandai, dan proyek siap dipublikasikan sebagai website statis.

---

**Catatan:** PRD ini menjadi acuan kebutuhan produk untuk implementasi awal. Nama lengkap, foto, deskripsi, dan daftar keahlian perlu disesuaikan dengan informasi final pemilik sebelum website dipublikasikan.
