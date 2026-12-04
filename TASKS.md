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
- [x] Implementasi utilitas perhitungan keuangan murni (Total Income, Total Expenses, Net Income, Total Transaksi) tanpa floating-point error.
- [x] Implementasi kartu ringkasan keuangan di Dashboard berdasarkan data aktual database.
- [x] Implementasi grafik perbandingan pemasukan dan pengeluaran (Recharts).
- [x] Implementasi grafik/visualisasi distribusi pengeluaran berdasarkan kategori.
- [x] Implementasi grafik tren keuangan bulanan.
- [x] Implementasi daftar Transaksi Terbaru dengan navigasi ke halaman Transactions.
- [x] Implementasi filter periode laporan (default: *This Month*) yang memperbarui seluruh KPI & grafik.
- [x] Pemeriksaan bug Phase 4 (konsistensi angka, periode kosong bernilai 0, responsivitas grafik).

---

## Phase 5: Financial Reports
- [x] Implementasi halaman laporan keuangan bulanan (Total Income, Total Expenses, Net Income).
- [x] Implementasi perbandingan pemasukan dan pengeluaran antarperiode.
- [x] Implementasi analisis pengeluaran per kategori (kategori pengeluaran terbesar & persentase distribusi).
- [x] Implementasi visualisasi tren bulanan (pemasukan, pengeluaran, net income).
- [x] Implementasi fitur **Export CSV** (mengikuti filter aktif, kolom relevan, format tanggal & mata uang sesuai, kompatibel dengan aplikasi spreadsheet).
- [x] Pemeriksaan bug Phase 5 (akurasi laporan, hasil CSV pada data normal & kosong).

---

## Phase 6: Demo Experience & Deployment
- [x] Implementasi inisialisasi workspace demo otomatis dan pengisian data contoh fiktif (±6 bulan transaksi realistis dengan kategori Income & Expense).
- [x] Implementasi halaman **Settings** (nama bisnis, profil bisnis, mata uang, periode laporan default, info workspace).
- [x] Implementasi fitur **Reset Demo Data** (confirmation dialog, restore data awal, mempertahankan workspace & sesi auth).
- [x] Pengujian menyeluruh: autentikasi & pemulihan sesi, isolasi RLS, responsivitas (desktop/tablet/mobile), serta keamanan.
- [x] Optimasi build produksi dan deployment aplikasi ke static hosting.
- [ ] Integrasi demo Finora ke portofolio Siteworthy.
- [x] Verifikasi akhir terhadap seluruh **Kriteria Keberhasilan Proyek** di [`PROJECT_BRIEF.md`](./PROJECT_BRIEF.md).

---

## Phase 7: Dark Theme & UI Redesign
- [x] Memperbarui design tokens, tipografi (`Plus Jakarta Sans` & `Inter`), dan variabel warna Dark Theme pada `src/index.css` dan `index.html` sesuai [`DESIGN.md`](./DESIGN.md) (`#121316`, `#18191D`, `#1E1F24`, `#262830`, `#2E3038`, `#7B78FF`, `#F48C64`, `#F5C451`).
- [x] Memperbarui layout utama (`AppLayout.tsx`, `Sidebar.tsx`, dan mobile drawer) dengan tampilan Dark Theme yang rapi dan responsif di HP, tablet, serta desktop.
- [x] Memperbarui seluruh komponen shared (`Button`, `Card`, `Badge`, `Dialog`, `ConfirmationDialog`, `Skeleton`, `EmptyState`, `ErrorState`) agar memiliki kontras dan keterbacaan optimal di Dark Mode.
- [x] Memperbarui kartu KPI Dashboard (`SummaryCards.tsx`) serta seluruh grafik Recharts (`IncomeExpenseChart`, `ExpenseDistributionChart`, `MonthlyTrendChart`, dan grafik di `Reports`) menggunakan aksen `#7B78FF`, `#F48C64`, `#F5C451`, grid gelap, dan tooltip Dark Mode.
- [x] Memperbarui seluruh halaman operasional (`Transactions`, `Categories`, `Settings`, termasuk input form, filter, modal, dan tabel/kartu mobile) ke Dark Theme tanpa *horizontal overflow* di HP.
- [x] Pemeriksaan bug Phase 7, `npm run typecheck`, `npm run build`, deploy langsung ke **Vercel**, dan verifikasi tampilan di desktop serta HP.
