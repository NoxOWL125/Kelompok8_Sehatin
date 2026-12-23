# SEHATIN

### Sistem Informasi Klinik dan Pendaftaran Janji Temu Dokter

<p align="center">   <strong>Kelompok 8 — Praktikum Pemrograman Web</strong> </p>

<p align="center">   Aplikasi berbasis web untuk mempermudah pasien dalam memperoleh informasi layanan klinik dan melakukan pendaftaran janji temu dokter. </p>

---

## Tentang Project

**Sehatin** adalah aplikasi Sistem Informasi Klinik dan Pendaftaran Janji Temu Dokter yang dikembangkan sebagai pemenuhan tugas kelompok mata kuliah **Praktikum Pemrograman Web**.

Aplikasi ini dirancang untuk memberikan kemudahan kepada pasien dalam mengakses informasi klinik, melihat daftar dokter, melakukan pendaftaran janji temu, serta memantau jadwal dan riwayat kunjungan.

Pengembangan aplikasi menggunakan teknologi web modern dengan antarmuka yang responsif, sederhana, dan mudah digunakan.

## Identitas Kelompok

| Keterangan     | Detail                                                    |
| -------------- | --------------------------------------------------------- |
| Nama Kelompok  | Kelompok 8                                                |
| Mata Kuliah    | Praktikum Pemrograman Web                                 |
| Nama Project   | Sehatin                                                   |
| Judul Tugas    | Sistem Informasi Klinik dan Pendaftaran Janji Temu Dokter |
| Jumlah Anggota | 3 Orang                                                   |

### Anggota Kelompok

| No. | Nama                | NIM           |
| --- | --------------      | ------------- |
| 1   | Rindam Susilo       | 2406052       |
| 2   | M Nashrull MF       | 2206058       |
| 3   | Chipta dhera Aditya | 2406042       |

## Teknologi

| Teknologi    | Deskripsi                          |
| ------------ | ---------------------------------- |
| Next.js      | Framework utama aplikasi           |
| React        | Library antarmuka pengguna         |
| TypeScript   | Pengembangan kode yang terstruktur |
| Tailwind CSS | Styling antarmuka                  |
| Lucide React | Ikon aplikasi                      |
| shadcn/ui    | Komponen antarmuka pengguna        |

## Fitur Aplikasi

### Patient Portal

- **Dashboard Pasien** — Menampilkan ringkasan informasi dan janji temu.
- **Daftar Dokter** — Menampilkan informasi dokter dan pencarian berdasarkan nama, spesialisasi, serta poliklinik.
- **Pendaftaran Janji Temu** — Memilih poliklinik, dokter, tanggal, jadwal, dan mengisi keluhan.
- **Janji Temu Saya** — Melihat daftar dan detail pendaftaran janji temu.
- **Riwayat Kunjungan** — Menampilkan informasi riwayat pemeriksaan pasien.
- **Profil Pasien** — Melihat dan mengubah informasi profil.

### Autentikasi

- Halaman login pasien.
- Halaman registrasi pasien.

### Landing Page

- Pengenalan aplikasi Sehatin.
- Informasi layanan dan poliklinik.
- Informasi dokter pilihan.
- Navigasi menuju halaman aplikasi.

## Struktur Direktori

```text
Kelompok8_Sehatin/
├── app/
│   ├── login/
│   ├── register/
│   ├── pasien/
│   │   ├── beranda/
│   │   ├── dokter/
│   │   ├── poli/
│   │   ├── janji-temu/
│   │   ├── janji-temu-saya/
│   │   ├── riwayat/
│   │   └── profil/
│   ├── admin/
│   ├── api/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── shared/
│   ├── patient/
│   └── admin/
├── lib/
├── types/
├── prisma/
├── public/
├── package.json
├── package-lock.json
└── README.md
```

## Instalasi

### Persyaratan

Pastikan perangkat telah memiliki:

- Node.js
- npm
- Git

### 1. Clone Repository

```bash
git clone https://github.com/USERNAME_GITHUB/Kelompok8_Sehatin.git
```

### 2. Masuk ke Direktori Project

```bash
cd Kelompok8_Sehatin
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Jalankan Development Server

```bash
npm run dev
```

### 5. Akses Aplikasi

Buka browser dan kunjungi:

```text
http://localhost:3000
```

## Status Pengembangan

| Modul                  | Status             |
| ---------------------- | ------------------ |
| Landing Page           | Selesai            |
| Patient Dashboard      | Selesai            |
| Daftar Dokter          | Selesai            |
| Pendaftaran Janji Temu | UI selesai         |
| Janji Temu Saya        | UI selesai         |
| Riwayat Kunjungan      | UI selesai         |
| Profil Pasien          | UI selesai         |
| Login dan Register     | UI selesai         |
| Admin Portal           | Belum dikembangkan |
| Integrasi Database     | Belum dikembangkan |
| Integrasi Autentikasi  | Belum dikembangkan |

**Catatan:** Status selesai pada modul pasien mengacu pada implementasi antarmuka dan interaksi sisi frontend. Data yang digunakan masih berupa data simulasi, belum terhubung ke database permanen.

## Tujuan Pengembangan

1. Menerapkan konsep pengembangan aplikasi web menggunakan Next.js dan teknologi pendukung.
2. Membuat sistem informasi klinik yang mudah digunakan.
3. Mempermudah pasien dalam memperoleh informasi dokter dan layanan klinik.
4. Menyediakan antarmuka pendaftaran janji temu dokter secara digital.
5. Mengembangkan aplikasi web berdasarkan kebutuhan pengguna.

---

## Repository

**Repository Name:** `Kelompok8_Sehatin`

**Project Name:** `Sehatin`

**Course:** Praktikum Pemrograman Web

**Group:** Kelompok 8

---

<p align="center">
&#x20; <strong>SEHATIN</strong><br/>
&#x20; Your Health, Our Priority.
</p>

<p align="center">
&#x20; Developed by Kelompok 8
</p>
