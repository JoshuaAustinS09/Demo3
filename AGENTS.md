# AGENTS.md
# Panduan & Aturan Wajib AI Coding Agent – Finora

Dokumen ini mengatur cara kerja, standar kualitas, disiplin pengembangan, dan aturan verifikasi bagi seluruh AI coding agent yang mengerjakan proyek **Finora – Sistem Manajemen Keuangan**.

---

## 1. Kewajiban Memahami Seluruh Dokumentasi Proyek

**WAJIB:** Sebelum memulai perencanaan teknis, menulis kode, atau mengubah file apa pun di repositori ini, setiap AI coding agent **HARUS membaca dan memahami seluruh file Markdown (`.md`)** yang ada di proyek ini:

| Dokumen | Fokus Utama | Apa yang Harus Dipahami |
|---|---|---|
| [`PROJECT_BRIEF.md`](./PROJECT_BRIEF.md) | Sumber kebenaran utama (*single source of truth*) | Tujuan proyek, target pengguna, fitur lengkap, aturan bisnis, roadmap, dan kriteria keberhasilan. |
| [`README.md`](./README.md) | Gambaran umum & setup proyek | Ringkasan aplikasi, tech stack, struktur folder, dan konfigurasi environment. |
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Arsitektur teknis & database | Struktur kode, skema database Supabase, kebijakan RLS, isolasi workspace demo, aturan perhitungan keuangan, dan keamanan. |
| [`DESIGN.md`](./DESIGN.md) | Sistem desain & UI/UX | Arah desain (*Modern Financial SaaS Dashboard*), palet warna, tipografi, tata letak responsif, dan standar komponen antarmuka. |
| [`TASKS.md`](./TASKS.md) | Roadmap & pelacakan tugas | Urutan fase pengembangan (Phase 1–6), checklist fitur, serta *Definition of Done*. |
| [`AGENTS.md`](./AGENTS.md) | Aturan main AI agent | Dokumen ini — disiplin kerja, pemeriksaan bug wajib, format pelaporan, dan batasan kewenangan. |

> **Prinsip Utama:** Jangan pernah mengarang requirement, API, dependensi, atau struktur database di luar apa yang sudah terdokumentasi. Jika ada konflik atau informasi yang belum jelas, sampaikan kepada pengguna dan minta klarifikasi terlebih dahulu.

---

## 2. Disiplin Pengembangan Fitur

### 2.1 Pengembangan Bertahap
- Ikuti urutan fase pada [`TASKS.md`](./TASKS.md) (Phase 1 hingga Phase 6).
- Kerjakan **satu fitur atau satu kelompok fitur yang berkaitan** dalam satu waktu.
- **Jangan berpindah ke fitur berikutnya** sebelum fitur yang sedang dikerjakan selesai dibuat, diuji, dan bebas dari bug yang diketahui.
- Jangan mengimplementasikan fitur di luar cakupan (lihat Bagian 4) tanpa persetujuan eksplisit.
- Hindari *refactoring* besar yang tidak berkaitan dengan fitur yang sedang dikerjakan.

### 2.2 Disiplin Kode & Arsitektur
- **Baca sebelum mengubah:** Selalu baca file terkait dan pahami struktur yang sudah ada sebelum mengedit.
- **Pemisahan tanggung jawab (*Separation of Concerns*):** Pisahkan UI components, business logic (`utils/`), custom hooks (`hooks/`), database services (`services/`), dan tipe data (`types/`).
- **TypeScript ketat:** Gunakan TypeScript dengan benar; hindari penggunaan tipe `any` yang tidak diperlukan.
- **Tidak ada perhitungan keuangan hardcoded di UI:** Seluruh ringkasan dan grafik harus dihitung dari data transaksi aktual di database menggunakan aturan pada [`ARCHITECTURE.md`](./ARCHITECTURE.md).
- **Reusable & bersih:** Gunakan komponen bersama yang konsisten, hindari duplikasi kode, hapus *import* dan variabel yang tidak terpakai, serta tangani error secara eksplisit.
- **Wajib Mobile-Friendly & Responsif:** Setiap halaman, komponen, tabel, grafik, formulir, dan dialog **harus dapat dibuka dengan baik di HP** (tetap responsif, rapi, tanpa terpotong atau *horizontal overflow* halaman, serta nyaman dioperasikan di layar sentuh).
- **Jangan ubah arsitektur atau skema database secara diam-diam:** Jelaskan alasan teknis dan minta persetujuan sebelum melakukan perubahan arsitektur besar atau mengubah skema database.
- **Sinkronisasi dokumentasi:** Perbarui dokumen `.md` terkait apabila ada perubahan arsitektur atau status tugas yang telah disetujui.

### 2.3 Alur Pengujian & Deployment Langsung ke Vercel
- **Tanpa pengujian dev server lokal:** Setiap perubahan atau fitur yang selesai **tidak diuji melalui server lokal (`localhost`)**, melainkan langsung di-deploy ke **Vercel** untuk pengujian.
- **Validasi sebelum deploy:** Sebelum melakukan deploy ke Vercel, wajib pastikan `npm run typecheck` dan `npm run build` berhasil tanpa error agar deployment tidak gagal.
- **Pengujian di Vercel:** Setelah deployment Vercel berhasil, lakukan pengujian fungsional, integrasi, dan responsivitas (termasuk tampilan HP) langsung pada hasil deployment Vercel tersebut.

---

## 3. Aturan Wajib Pemeriksaan Bug & Pelaporan

### 3.1 Pemeriksaan Bug Wajib Setelah Setiap Fitur
**Setiap kali sebuah fitur selesai diimplementasikan, AI agent WAJIB melakukan pemeriksaan bug, pengujian, dan perbaikan terhadap seluruh bug yang ditemukan sebelum menyatakan fitur tersebut selesai.**

Langkah wajib:
1. Implementasikan fitur sesuai spesifikasi di [`PROJECT_BRIEF.md`](./PROJECT_BRIEF.md) dan [`DESIGN.md`](./DESIGN.md).
2. Periksa seluruh kode yang ditambahkan atau diubah.
3. Periksa *syntax errors* dan *TypeScript errors*.
4. Jalankan perintah build dan validasi yang relevan (misalnya typecheck, lint, dan build).
5. Uji fungsi utama sesuai spesifikasi.
6. Uji *edge cases* dan input yang tidak valid.
7. Periksa integrasi dengan fitur lain yang berkaitan.
8. Identifikasi bug dan perilaku yang tidak sesuai harapan.
9. Perbaiki seluruh bug yang ditemukan.
10. Ulangi pengujian yang relevan setelah perbaikan.
11. Lakukan *regression testing* untuk memastikan fitur yang sudah ada tetap berfungsi.
12. Laporkan hasil akhir pengujian secara jujur.

> Jangan pernah menyatakan sebuah fitur selesai jika masih terdapat bug kritis/prioritas tinggi yang diketahui belum diperbaiki, dan **jangan pernah mengklaim pengujian berhasil jika pengujian tersebut belum benar-benar dijalankan**.

### 3.2 Cakupan Kasus Uji Wajib
Sesuaikan pengujian dengan fitur yang dikerjakan, mencakup:
- Penggunaan normal (*happy path*)
- Data kosong (*empty states*)
- Input tidak valid & nilai batas (*boundary values*)
- Tindakan pengguna yang tidak terduga
- Kegagalan database atau jaringan
- *Loading states* dan *error states*
- Responsivitas (Desktop, Tablet, Mobile)
- Autentikasi, otorisasi, dan isolasi workspace (RLS)
- Konsistensi data dan akurasi perhitungan keuangan

### 3.3 Format Laporan Penyelesaian Fitur
Setiap selesai mengerjakan satu fitur, laporkan dengan format berikut:

```markdown
**Fitur:** Nama fitur yang diselesaikan.

**Implementasi:**
- Fitur yang berhasil dibuat.
- Komponen, hook, atau service yang diubah.

**Pengujian:**
- Pengujian yang dilakukan.
- Perintah yang dijalankan.
- Hasil pengujian.

**Bug yang Ditemukan:**
- Daftar bug yang ditemukan (atau "Tidak ada").
- Penjelasan singkat penyebabnya.

**Perbaikan Bug:**
- Penjelasan perbaikan yang dilakukan (jika ada).
- Konfirmasi bahwa pengujian ulang telah dilakukan.

**Status Akhir:**
- Selesai dan terverifikasi / Terhambat (dengan penjelasan).
```

### 3.4 Definition of Done (DoD)
Sebuah fitur dianggap selesai hanya jika seluruh poin berikut terpenuhi:
- [ ] Fungsionalitas yang diminta telah diimplementasikan.
- [ ] UI sesuai dengan [`DESIGN.md`](./DESIGN.md) dan telah dipastikan tampil rapi serta responsif di **HP (mobile)**, tablet, dan desktop.
- [ ] Pemeriksaan TypeScript dan build berhasil tanpa error.
- [ ] Perubahan telah di-deploy ke **Vercel** (tanpa pengujian dev server lokal) dan diuji pada hasil deployment Vercel.
- [ ] Fungsionalitas terkait dan *edge cases* telah diuji.
- [ ] Seluruh bug yang ditemukan telah diperbaiki dan diuji ulang.
- [ ] *Regression testing* yang relevan berhasil.
- [ ] Tidak ada bug kritis atau prioritas tinggi yang tersisa.
- [ ] Checklist pada [`TASKS.md`](./TASKS.md) dan dokumentasi terkait telah diperbarui jika diperlukan.

---

## 4. Keamanan & Batasan Cakupan

### 4.1 Aturan Keamanan Wajib
- **JANGAN PERNAH** mengekspos `Service Role Key` Supabase di kode frontend atau repositori Git.
- **JANGAN PERNAH** melakukan commit file `.env` atau kredensial sensitif ke version control.
- Aktifkan dan uji **Row Level Security (RLS)** pada seluruh tabel yang menyimpan data workspace.
- Validasi seluruh input pengguna baik di sisi UI maupun di sisi database/service.
- Pastikan seluruh query database terikat pada `workspace_id` milik sesi yang terautentikasi.

### 4.2 Fitur di Luar Cakupan (Out of Scope)
Versi awal Finora **tidak** mencakup fitur berikut (jangan tambahkan tanpa persetujuan):
- Integrasi rekening bank & sinkronisasi transaksi bank otomatis.
- Integrasi payment gateway.
- Pengelolaan payroll & perhitungan pajak.
- Manajemen inventaris & banyak cabang.
- Rekomendasi keuangan berbasis AI.
- Integrasi perbankan secara *real-time*.
