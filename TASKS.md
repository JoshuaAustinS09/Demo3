# TASKS.md
# Roadmap & Pelacakan Tugas – Finora

Dokumen ini berisi daftar tugas pengembangan **Finora – Sistem Manajemen Keuangan** yang disusun secara bertahap sesuai [`PROJECT_BRIEF.md`](./PROJECT_BRIEF.md).

> **Aturan Wajib:** Kerjakan secara berurutan per fase. Setiap fitur yang selesai diimplementasikan **wajib** melalui pemeriksaan bug, pengujian, dan perbaikan sebelum mencentang selesai dan melanjutkan ke fitur berikutnya (lihat [`AGENTS.md`](./AGENTS.md)).

---

## Phase 1: Foundation & Design System
- [x] Inisialisasi proyek React, TypeScript, dan Vite.
- [x] Konfigurasi Tailwind CSS dan sistem warna (Deep Navy, Blue, Off White, White, Semantic, Neutral).
- [x] Konfigurasi `shadcn/ui`, `Lucide React`, dan dependensi dasar yang dibutuhkan.
- [x] Konfigurasi tipografi (`Manrope` & `Inter`) serta dukungan `tabular-nums`.
- [x] Membuat struktur folder proyek (`components/`, `pages/`, `hooks/`, `lib/`, `services/`, `types/`, `utils/`).
- [x] Membuat layout aplikasi responsif (Sidebar `~240px` di desktop, collapsible di tablet, drawer/ringkas di mobile).
- [x] Implementasi navigasi 5 halaman utama (`Dashboard`, `Transactions`, `Reports`, `Categories`, `Settings`) beserta komponen shared dasar (Toast, Skeleton, Empty state, Error state, Confirmation dialog).
- [x] Pemeriksaan bug, typecheck, build, dan pengujian responsivitas Phase 1.

---

## Phase 2: Database & Authentication
- [x] Konfigurasi proyek Supabase dan environment variables (`.env.example` & `.env`, tanpa Service Role Key di frontend).
- [x] Membuat skema database PostgreSQL (`demo_workspaces`, `categories`, `transactions`) beserta constraints dan indexes.
- [x] Implementasi Supabase Anonymous Authentication dan alur pemulihan sesi.
- [x] Konfigurasi pembuatan workspace otomatis saat pengunjung baru masuk.
- [x] Implementasi kebijakan **Row Level Security (RLS)** untuk isolasi workspace.
- [x] Menguji isolasi workspace (Pengunjung A tidak dapat mengakses/mengubah data Pengunjung B) dan pemeriksaan bug Phase 2.

---

## Phase 3: Transaction Management
- [x] Implementasi layanan & UI pengelolaan **Categories** (CRUD kategori Income & Expense, warna kategori, jumlah transaksi per kategori, perlindungan hapus kategori yang masih dipakai).
- [x] Implementasi layanan & UI **CRUD Transaksi** (tambah pemasukan/pengeluaran, edit transaksi, hapus transaksi dengan confirmation dialog).
- [x] Implementasi validasi transaksi (`amount > 0`, deskripsi wajib, tipe valid, kategori sesuai tipe, tanggal valid, pesan error ramah pengguna).
- [x] Implementasi pencarian deskripsi, filter (rentang tanggal, kategori, tipe), serta tombol hapus seluruh filter aktif.
- [x] Implementasi sorting (tanggal & nominal), pagination, dan toast notifications.
- [x] Pemeriksaan bug menyeluruh Phase 3 (termasuk empty state, invalid input, boundary values, dan integrasi dengan Categories).

---

## Phase 4: Dashboard & Analytics
- [ ] Implementasi utilitas perhitungan keuangan murni (Total Income, Total Expenses, Net Income, Total Transaksi) tanpa floating-point error.
- [ ] Implementasi kartu ringkasan keuangan di Dashboard berdasarkan data aktual database.
- [ ] Implementasi grafik perbandingan pemasukan dan pengeluaran (Recharts).
- [ ] Implementasi grafik/visualisasi distribusi pengeluaran berdasarkan kategori.
- [ ] Implementasi grafik tren keuangan bulanan.
- [ ] Implementasi daftar Transaksi Terbaru dengan navigasi ke halaman Transactions.
- [ ] Implementasi filter periode laporan (default: *This Month*) yang memperbarui seluruh KPI & grafik.
- [ ] Pemeriksaan bug Phase 4 (konsistensi angka, periode kosong bernilai 0, responsivitas grafik).

---

## Phase 5: Financial Reports
- [ ] Implementasi halaman laporan keuangan bulanan (Total Income, Total Expenses, Net Income).
- [ ] Implementasi perbandingan pemasukan dan pengeluaran antarperiode.
- [ ] Implementasi analisis pengeluaran per kategori (kategori pengeluaran terbesar & persentase distribusi).
- [ ] Implementasi visualisasi tren bulanan (pemasukan, pengeluaran, net income).
- [ ] Implementasi fitur **Export CSV** (mengikuti filter aktif, kolom relevan, format tanggal & mata uang sesuai, kompatibel dengan aplikasi spreadsheet).
- [ ] Pemeriksaan bug Phase 5 (akurasi laporan, hasil CSV pada data normal & kosong).

---

## Phase 6: Demo Experience & Deployment
- [ ] Implementasi inisialisasi workspace demo otomatis dan pengisian data contoh fiktif (±6 bulan transaksi realistis dengan kategori Income & Expense).
- [ ] Implementasi halaman **Settings** (nama bisnis, profil bisnis, mata uang, periode laporan default, info workspace).
- [ ] Implementasi fitur **Reset Demo Data** (confirmation dialog, restore data awal, mempertahankan workspace & sesi auth).
- [ ] Pengujian menyeluruh: autentikasi & pemulihan sesi, isolasi RLS, responsivitas (desktop/tablet/mobile), serta keamanan.
- [ ] Optimasi build produksi dan deployment aplikasi ke static hosting.
- [ ] Integrasi demo Finora ke portofolio Siteworthy.
- [ ] Verifikasi akhir terhadap seluruh **Kriteria Keberhasilan Proyek** di [`PROJECT_BRIEF.md`](./PROJECT_BRIEF.md).
