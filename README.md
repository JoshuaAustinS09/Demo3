# Finora – Sistem Manajemen Keuangan

**Finora** adalah aplikasi manajemen keuangan berbasis web (*Modern Financial SaaS Dashboard*) yang dirancang untuk membantu pemilik UMKM, toko kecil, restoran/kafe, freelancer, dan usaha mandiri mengelola pemasukan, pengeluaran, transaksi, serta laporan keuangan secara terorganisir.

Proyek ini dikembangkan sebagai **demo portofolio ketiga Siteworthy** untuk mendemonstrasikan kemampuan membangun aplikasi web dengan dashboard interaktif, integrasi database, visualisasi data, keamanan isolasi data berbasis RLS, serta pengalaman demo instan tanpa registrasi manual.

---

## Fitur Utama

1. **Dashboard Keuangan**
   - Ringkasan Total Pemasukan, Total Pengeluaran, Net Income, dan Total Transaksi berbasis data aktual database.
   - Grafik perbandingan pemasukan & pengeluaran, distribusi pengeluaran per kategori, serta tren bulanan.
   - Daftar transaksi terbaru dan filter periode laporan (default: *This Month*).

2. **Transaction Management**
   - CRUD lengkap transaksi pemasukan dan pengeluaran dengan validasi input yang ketat.
   - Pencarian berdasarkan deskripsi, filter (rentang tanggal, kategori, tipe), sorting (tanggal & nominal), dan pagination.
   - Confirmation dialog sebelum penghapusan dan toast notification untuk setiap aksi.

3. **Financial Reports & CSV Export**
   - Ringkasan bulanan, perbandingan antarperiode, analisis kategori pengeluaran (termasuk kategori terbesar & persentase), serta tren bulanan.
   - Ekspor data transaksi ke format **CSV** sesuai filter aktif.

4. **Categories & Settings**
   - Pengelolaan kategori pemasukan dan pengeluaran lengkap dengan warna kategori dan jumlah transaksi.
   - Pengaturan nama bisnis, profil bisnis, mata uang (default `IDR`), dan periode laporan default.

5. **Sistem Demo Instan & Terisolasi**
   - Akses langsung tanpa registrasi manual menggunakan **Supabase Anonymous Authentication**.
   - Setiap pengunjung otomatis mendapatkan workspace terpisah yang diisi data contoh realistis (±6 bulan riwayat transaksi).
   - Isolasi data penuh dengan **Row Level Security (RLS)** serta fitur **Reset Demo Data**.

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Recharts, Lucide React
- **Backend & Database:** Supabase (PostgreSQL, Anonymous Auth, Row Level Security)
- **Deployment:** Static Frontend Hosting & Supabase

---

## Dokumentasi Proyek

Seluruh dokumen perencanaan dan panduan teknis tersedia di repositori ini:

- [`PROJECT_BRIEF.md`](./PROJECT_BRIEF.md) — Spesifikasi lengkap proyek, kebutuhan fitur, aturan bisnis, dan kriteria keberhasilan.
- [`AGENTS.md`](./AGENTS.md) — Aturan wajib AI coding agent, disiplin pengembangan bertahap, pemeriksaan bug, dan format pelaporan.
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — Arsitektur aplikasi, struktur folder, skema database Supabase, RLS, dan aturan perhitungan keuangan.
- [`DESIGN.md`](./DESIGN.md) — Sistem desain, palet warna, tipografi, tata letak responsif, dan standar komponen UI.
- [`TASKS.md`](./TASKS.md) — Roadmap pengembangan bertahap (Phase 1–6) dan pelacakan progres.

---

## Konfigurasi Default Sistem

| Pengaturan | Nilai Default |
|---|---|
| **Currency** | `IDR` |
| **Number Locale** | `id-ID` |
| **Date Format** | `DD MMM YYYY` |
| **Timezone** | `Asia/Jakarta` |
| **Default Report Period** | `This Month` |
| **Default Theme** | `Light` |
| **Responsive Support** | Desktop, Tablet, Mobile |

---

## Catatan Keamanan & Setup

1. Konfigurasi koneksi Supabase menggunakan *environment variables* (lihat `.env.example` saat proyek diinisialisasi).
2. **Jangan pernah** mengekspos `Service Role Key` Supabase di kode frontend atau melakukan commit file `.env` ke Git.
3. Proyek ini saat ini masih berada pada tahap dokumentasi & perencanaan awal sebelum inisialisasi kode sumber pada Phase 1 (lihat [`TASKS.md`](./TASKS.md)).
