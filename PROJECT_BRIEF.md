# PROJECT_BRIEF.md
# Finora – Sistem Manajemen Keuangan

## 1. Gambaran Umum Proyek

### Nama Proyek
Finora (Nama sementara)

### Jenis Proyek
Aplikasi Manajemen Keuangan / SaaS Dashboard Demo

### Tujuan Proyek
Finora adalah aplikasi manajemen keuangan berbasis web yang dirancang untuk membantu pemilik bisnis kecil dan UMKM mengelola pemasukan, pengeluaran, transaksi, serta laporan keuangan secara lebih terorganisir.

Proyek ini dikembangkan sebagai demo portofolio ketiga Siteworthy untuk menunjukkan kemampuan dalam membangun aplikasi web yang memiliki dashboard interaktif, integrasi database, visualisasi data, dan fitur CRUD yang berfungsi dengan baik.

### Tujuan Utama
- Menampilkan dashboard keuangan yang informatif dan mudah dipahami.
- Memungkinkan pengguna mengelola transaksi pemasukan dan pengeluaran.
- Menyediakan laporan keuangan berdasarkan periode tertentu.
- Menampilkan visualisasi data keuangan berdasarkan transaksi yang tersimpan.
- Memberikan pengalaman mencoba aplikasi secara langsung tanpa registrasi manual.
- Menunjukkan kemampuan Siteworthy dalam membangun aplikasi web yang fungsional dan profesional.

---

## 2. Target Pengguna

### Pengguna Utama
- Pemilik UMKM.
- Pemilik toko kecil.
- Pemilik restoran dan kafe.
- Freelancer dan pemilik usaha mandiri.
- Pengelola bisnis kecil yang membutuhkan pencatatan keuangan sederhana.

### Tujuan Pengalaman Pengguna
- Mudah digunakan oleh pengguna dengan kemampuan teknologi yang beragam.
- Navigasi sederhana dan intuitif.
- Informasi keuangan mudah dipahami.
- Setiap tindakan memberikan respons yang jelas.
- Tidak membutuhkan proses registrasi yang rumit untuk mencoba demo.

---

## 3. Sistem Desain

### 3.1 Arah Desain

**Modern Financial SaaS Dashboard**

Karakteristik desain:
- Minimalis dan profesional.
- Tata letak bersih dengan hierarki informasi yang jelas.
- Berfokus pada keterbacaan dan visualisasi data.
- Konsisten dalam spacing, alignment, typography, dan styling komponen.
- Tidak menggunakan gradient secara berlebihan.
- Tidak menggunakan glassmorphism.
- Tidak menggunakan dekorasi yang tidak memiliki fungsi.
- Menghindari tampilan dashboard generik hasil AI.

Referensi desain:
- Linear: tata letak, navigasi, dan konsistensi visual.
- Stripe Dashboard: analisis keuangan dan penyajian data.

### 3.2 Palet Warna

**Warna Utama**

| Warna | Hex | Penggunaan |
|---|---|---|
| Deep Navy | #172B4D | Teks utama |
| Blue | #2563EB | Tombol utama dan status aktif |
| Off White | #F8FAFC | Latar belakang utama |
| White | #FFFFFF | Kartu dan panel |

**Warna Semantik**

| Warna | Hex | Penggunaan |
|---|---|---|
| Green | #16A34A | Pemasukan dan nilai positif |
| Red | #DC2626 | Pengeluaran dan nilai negatif |
| Amber | #D97706 | Peringatan dan perhatian |

**Warna Netral**

| Warna | Hex | Penggunaan |
|---|---|---|
| #F1F5F9 | Latar belakang sekunder |
| #E2E8F0 | Garis pembatas |
| #94A3B8 | Teks redup |
| #64748B | Teks sekunder |
| #334155 | Teks sekunder yang lebih tegas |

### 3.3 Tipografi

Gunakan dua jenis font:

**Manrope**
- Judul halaman.
- Judul bagian.
- Angka KPI.
- Nominal keuangan penting.

**Inter**
- Teks utama.
- Navigasi.
- Formulir.
- Tabel.
- Tombol.
- Informasi pendukung.

Ketebalan font:
- 400: Teks utama.
- 500: Navigasi dan header tabel.
- 600: Tombol dan judul bagian.
- 700: Judul halaman dan angka KPI.

Gunakan tabular numerals untuk angka keuangan agar posisi digit tetap konsisten.

### 3.4 Tata Letak

Tata letak desktop:
- Sidebar kiri yang selalu tersedia.
- Area konten utama.
- Lebar konten harus nyaman untuk dibaca.
- Lebar sidebar sekitar 240px.

Navigasi:
1. Dashboard
2. Transactions
3. Reports
4. Categories
5. Settings

Penyesuaian perangkat:
- Desktop: Sidebar tetap terlihat.
- Tablet: Sidebar dapat disembunyikan dan dibuka kembali.
- Mobile: Gunakan navigation drawer atau navigasi yang lebih ringkas.
- Tabel harus tetap nyaman digunakan pada layar kecil.
- Grafik harus menyesuaikan ukuran layar.

### 3.5 Komponen Antarmuka

Gunakan komponen yang konsisten dan dapat digunakan kembali:
- Buttons.
- Input fields.
- Select dropdowns.
- Date pickers.
- Modal dialogs.
- Confirmation dialogs.
- Tables.
- Cards.
- Badges.
- Toast notifications.
- Skeleton loaders.
- Empty states.
- Error states.

Hindari penggunaan kartu bertingkat dan sudut membulat secara berlebihan.

---

## 4. Fitur Utama

Aplikasi terdiri dari empat modul utama.

### 4.1 Dashboard

Tujuan:

Memberikan gambaran menyeluruh mengenai kondisi keuangan bisnis.

Fitur:

**Ringkasan Keuangan**
- Total pemasukan.
- Total pengeluaran.
- Net income atau laba bersih operasional.
- Total transaksi sebagai metrik tambahan.

**Analisis Keuangan**
- Grafik perbandingan pemasukan dan pengeluaran.
- Distribusi pengeluaran berdasarkan kategori.
- Tren keuangan bulanan.

**Transaksi Terbaru**
- Menampilkan transaksi terbaru.
- Menampilkan deskripsi transaksi.
- Menampilkan kategori.
- Menampilkan tanggal transaksi.
- Menampilkan tipe transaksi.
- Menampilkan nominal transaksi.

**Interaksi Dashboard**
- Filter data berdasarkan periode laporan.
- Periode default: Bulan Ini.
- Memperbarui ringkasan keuangan dan grafik ketika periode berubah.
- Menyediakan navigasi menuju daftar transaksi lengkap.

Seluruh nilai dashboard harus dihitung berdasarkan transaksi yang tersimpan di database, bukan menggunakan angka hardcoded.

### 4.2 Transaction Management

Tujuan:

Memungkinkan pengguna mengelola catatan pemasukan dan pengeluaran bisnis.

**Fitur CRUD**
- Menambahkan transaksi pemasukan.
- Menambahkan transaksi pengeluaran.
- Mengedit transaksi.
- Menghapus transaksi.

**Data Transaksi**

| Kolom | Tipe Data | Wajib |
|---|---|---|
| Transaction ID | UUID | Ya |
| Workspace ID | UUID | Ya |
| Description | Text | Ya |
| Amount | Numeric | Ya |
| Type | Income / Expense | Ya |
| Category | Category reference | Ya |
| Date | Date | Ya |
| Notes | Text | Tidak |
| Created At | Timestamp | Ya |
| Updated At | Timestamp | Ya |

**Filter Transaksi**
- Rentang tanggal.
- Kategori.
- Tipe transaksi.
- Pencarian berdasarkan deskripsi.

**Fitur Tambahan**
- Mengurutkan transaksi berdasarkan tanggal dan nominal.
- Pagination.
- Menghapus seluruh filter aktif.
- Confirmation dialog sebelum menghapus transaksi.
- Toast notification setelah operasi berhasil.

**Aturan Validasi**
- Nominal harus lebih besar dari nol.
- Deskripsi tidak boleh kosong.
- Tipe transaksi harus valid.
- Kategori harus tersedia dan sesuai dengan tipe transaksi.
- Tanggal harus valid.
- Input yang tidak valid harus menampilkan pesan kesalahan yang mudah dipahami.

### 4.3 Financial Reports

Tujuan:

Menyediakan laporan terperinci mengenai performa keuangan bisnis.

Fitur:

**Ringkasan Keuangan Bulanan**
- Total pemasukan.
- Total pengeluaran.
- Net income.

**Perbandingan Pemasukan dan Pengeluaran**
- Membandingkan pemasukan dan pengeluaran antarperiode.
- Menampilkan tren keuangan.

**Analisis Pengeluaran**
- Distribusi pengeluaran berdasarkan kategori.
- Kategori dengan pengeluaran terbesar.
- Persentase distribusi pengeluaran.

**Tren Keuangan**
- Tren pemasukan bulanan.
- Tren pengeluaran bulanan.
- Tren net income bulanan.

**Ekspor CSV**
- Mengekspor data transaksi ke format CSV.
- Mengikuti filter yang sedang digunakan.
- Menyertakan kolom transaksi yang relevan.
- Menggunakan format tanggal dan mata uang yang sesuai.
- Menghasilkan file CSV yang dapat dibuka menggunakan aplikasi spreadsheet.

### 4.4 Settings & Categories

Tujuan:

Memungkinkan pengguna menyesuaikan pengaturan workspace bisnis.

**Settings**
- Nama bisnis.
- Informasi profil bisnis.
- Pengaturan mata uang.
- Periode laporan default.
- Informasi workspace.

**Categories Management**
- Membuat kategori.
- Mengedit kategori.
- Menghapus kategori.
- Memisahkan kategori pemasukan dan pengeluaran.
- Memberikan warna pada kategori.
- Menampilkan jumlah transaksi berdasarkan kategori.

**Aturan Kategori**
- Setiap kategori harus memiliki tipe transaksi.
- Kategori pemasukan hanya dapat digunakan pada transaksi pemasukan.
- Kategori pengeluaran hanya dapat digunakan pada transaksi pengeluaran.
- Kategori yang masih digunakan oleh transaksi tidak boleh dihapus sembarangan. Terapkan proses penggantian kategori atau penghapusan yang aman.

---

## 5. Sistem Demo

### 5.1 Akses Demo

Aplikasi harus dapat diakses langsung melalui portofolio Siteworthy.

Pengunjung harus bisa menggunakan demo tanpa membuat akun secara manual.

Sistem autentikasi:
- Supabase Anonymous Authentication.
- Membuat workspace terpisah untuk setiap pengunjung.
- Tidak memerlukan registrasi email secara manual.

### 5.2 Data Demo

Setiap workspace baru harus secara otomatis mendapatkan data keuangan contoh.

Persyaratan data demo:
- Riwayat transaksi sekitar enam bulan.
- Beberapa kategori pemasukan.
- Beberapa kategori pengeluaran.
- Deskripsi transaksi yang realistis.
- Nominal transaksi yang bervariasi.
- Transaksi tersebar di beberapa bulan.
- Jumlah data cukup untuk menghasilkan grafik dan laporan yang bermakna.

Seluruh data contoh harus bersifat fiktif.

### 5.3 Isolasi Workspace

Setiap pengunjung harus mendapatkan workspace sendiri.

Persyaratan:
- Pengunjung A tidak dapat mengakses transaksi Pengunjung B.
- Pengunjung A tidak dapat mengubah kategori Pengunjung B.
- Pengunjung A tidak dapat mengakses pengaturan Pengunjung B.
- Seluruh query database harus dibatasi berdasarkan workspace pengguna yang terautentikasi.
- Row Level Security (RLS) harus diaktifkan dan dikonfigurasi dengan benar.

### 5.4 Reset Demo

Sediakan fitur Reset Demo Data.

Perilaku yang diharapkan:
- Menampilkan confirmation dialog.
- Mengembalikan workspace ke kumpulan data contoh awal.
- Menghapus perubahan yang dibuat selama demo.
- Mempertahankan workspace dan sesi autentikasi.

### 5.5 Keandalan Demo

- Menangani sesi yang kedaluwarsa atau tidak valid.
- Menyediakan alur pemulihan ketika autentikasi gagal.
- Menangani kesalahan database dengan baik.
- Tidak mengekspos kredensial database yang sensitif.
- Memastikan demo dapat digunakan pada desktop dan mobile.

---

## 6. Teknologi yang Digunakan

### Frontend

| Teknologi | Fungsi |
|---|---|
| React | Pengembangan antarmuka |
| TypeScript | Keamanan tipe data |
| Vite | Development environment dan build tool |
| Tailwind CSS | Styling |
| shadcn/ui | Komponen antarmuka |
| Recharts | Visualisasi data |
| Lucide React | Ikon |

### Backend & Database

| Teknologi | Fungsi |
|---|---|
| Supabase | Platform backend |
| PostgreSQL | Database relasional |
| Supabase Auth | Autentikasi anonim |
| Supabase RLS | Keamanan akses data |

### Deployment

- Hosting frontend statis.
- Supabase Free Tier untuk backend dan database selama pengembangan.
- GitHub untuk version control.

Gunakan environment variables untuk konfigurasi proyek.

Jangan pernah mengekspos Service Role Key Supabase di kode frontend.

---

## 7. Arsitektur Database

Database awal terdiri dari tiga tabel utama.

### 7.1 demo_workspaces

Kolom:
- id (UUID, Primary Key).
- name (Text).
- currency (Text).
- created_at (Timestamp).

### 7.2 categories

Kolom:
- id (UUID, Primary Key).
- workspace_id (UUID, Foreign Key).
- name (Text).
- type (Income / Expense).
- color (Text).
- created_at (Timestamp).

### 7.3 transactions

Kolom:
- id (UUID, Primary Key).
- workspace_id (UUID, Foreign Key).
- category_id (UUID, Foreign Key).
- description (Text).
- amount (Numeric).
- type (Income / Expense).
- date (Date).
- notes (Text, Nullable).
- created_at (Timestamp).
- updated_at (Timestamp).

### Persyaratan Database

- Gunakan UUID untuk primary key.
- Gunakan NUMERIC untuk nominal keuangan.
- Buat relasi foreign key yang sesuai.
- Tambahkan index untuk kolom yang sering digunakan dalam filter.
- Aktifkan RLS pada tabel yang menyimpan data workspace.
- Validasi kepemilikan workspace pada operasi database.
- Pastikan constraint database menjaga integritas data.

Tabel tambahan boleh dibuat jika memang diperlukan untuk implementasi yang lebih aman dan mudah dipelihara.

---

## 8. Aturan Perhitungan Keuangan

Aturan berikut harus diterapkan secara konsisten di seluruh aplikasi.

**Net Income**

Net Income = Total Income - Total Expenses

**Total Income**

Jumlah seluruh transaksi pemasukan dalam periode laporan yang dipilih.

**Total Expenses**

Jumlah seluruh transaksi pengeluaran dalam periode laporan yang dipilih.

**Expense Distribution**

Pengeluaran Kategori / Total Pengeluaran × 100%

### Aturan Penting

- Nominal transaksi disimpan sebagai angka positif.
- Tipe transaksi menentukan apakah nominal masuk ke pemasukan atau pengeluaran.
- Jangan menggunakan floating-point arithmetic untuk perhitungan uang.
- Seluruh ringkasan keuangan harus menggunakan sumber data transaksi yang sama.
- Mengubah transaksi harus langsung memperbarui perhitungan yang relevan.
- Menghapus transaksi harus menghilangkan kontribusinya dari seluruh laporan terkait.
- Filter tanggal harus menggunakan penanganan zona waktu yang konsisten.
- Periode laporan tanpa transaksi harus menampilkan nilai nol, bukan menghasilkan error.

---

## 9. Konfigurasi Sistem

| Konfigurasi | Default |
|---|---|
| Currency | IDR |
| Number locale | id-ID |
| Date format | DD MMM YYYY |
| Timezone | Asia/Jakarta |
| Default report period | This Month |
| Default theme | Light |
| Responsive support | Desktop, Tablet, Mobile |

Mata uang harus dapat diubah melalui Settings.

Pengalaman awal harus mengutamakan pengguna bisnis di Indonesia.

---

## 10. Struktur Folder Proyek

Struktur folder yang direkomendasikan:

```text
financial-management/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── transactions/
│   │   ├── reports/
│   │   └── shared/
│   │
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Transactions.tsx
│   │   ├── Reports.tsx
│   │   ├── Categories.tsx
│   │   └── Settings.tsx
│   │
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── types/
│   ├── utils/
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── .env.example
├── package.json
└── README.md
```

Struktur proyek dapat berkembang sesuai kebutuhan, tetapi pemisahan antara UI components, business logic, database services, dan types harus tetap terjaga.

---

## 11. Roadmap Pengembangan

Pengembangan harus mengikuti tahapan berikut.

### Phase 1: Foundation & Design System

- Inisialisasi React, TypeScript, dan Vite.
- Konfigurasi Tailwind CSS.
- Konfigurasi shadcn/ui.
- Instalasi Lucide React dan dependensi yang dibutuhkan.
- Implementasi typography dan color system.
- Membuat layout aplikasi yang responsif.
- Implementasi sidebar dan navigasi.

### Phase 2: Database & Authentication

- Konfigurasi Supabase.
- Membuat database schema.
- Implementasi anonymous authentication.
- Konfigurasi pembuatan workspace.
- Implementasi RLS policies.
- Menguji isolasi workspace.

### Phase 3: Transaction Management

- Implementasi CRUD transaksi.
- Implementasi pengelolaan kategori.
- Menambahkan validasi transaksi.
- Implementasi pencarian dan filter.
- Implementasi sorting dan pagination.

### Phase 4: Dashboard & Analytics

- Implementasi perhitungan ringkasan keuangan.
- Implementasi grafik pemasukan dan pengeluaran.
- Implementasi distribusi pengeluaran.
- Implementasi transaksi terbaru.
- Implementasi filter periode laporan.

### Phase 5: Financial Reports

- Implementasi laporan keuangan bulanan.
- Implementasi perbandingan keuangan.
- Implementasi analisis kategori.
- Implementasi tren bulanan.
- Implementasi CSV export.

### Phase 6: Demo Experience & Deployment

- Implementasi inisialisasi workspace demo otomatis.
- Implementasi pengisian data contoh.
- Implementasi reset demo.
- Pengujian autentikasi dan isolasi data.
- Pengujian responsivitas.
- Pengujian keamanan.
- Deployment aplikasi.
- Integrasi demo ke portofolio Siteworthy.

---

## 12. Aturan Wajib Pengembangan

Seluruh aturan berikut wajib dipatuhi selama proses development.

### 12.1 Pengembangan Fitur Secara Bertahap

- Kerjakan satu fitur atau satu kelompok fitur yang memiliki keterkaitan dalam satu waktu.
- Jangan berpindah ke fitur berikutnya sebelum fitur saat ini selesai dibuat, diuji, dan diverifikasi.
- Ikuti roadmap pengembangan yang telah disepakati.
- Jangan mengimplementasikan fitur yang tidak berkaitan tanpa persetujuan.
- Hindari refactoring yang tidak diperlukan di luar cakupan fitur yang sedang dikerjakan.

### 12.2 Pemeriksaan Bug Wajib Setelah Setiap Fitur

**SETIAP KALI SEBUAH FITUR SELESAI DIIMPLEMENTASIKAN, AI DEVELOPER WAJIB MELAKUKAN PEMERIKSAAN BUG, PENGUJIAN, DAN PERBAIKAN TERHADAP SELURUH BUG YANG DITEMUKAN SEBELUM MENYATAKAN FITUR TERSEBUT SELESAI.**

Aturan ini bersifat wajib, bukan rekomendasi.

Proses yang harus dilakukan:

1. Implementasikan fitur yang diminta.
2. Periksa seluruh kode yang diubah.
3. Periksa syntax errors dan TypeScript errors.
4. Jalankan build dan validation commands yang relevan.
5. Uji fungsi utama sesuai spesifikasi.
6. Uji edge cases dan input yang tidak valid.
7. Periksa integrasi dengan fitur lain yang berkaitan.
8. Identifikasi bug dan perilaku yang tidak sesuai harapan.
9. Perbaiki seluruh bug yang ditemukan.
10. Ulangi pengujian yang relevan setelah perbaikan.
11. Lakukan regression testing untuk memastikan fitur yang sudah ada tetap berfungsi.
12. Laporkan hasil akhir pengujian.

Jangan menyatakan sebuah fitur selesai jika masih terdapat bug yang diketahui dan belum diperbaiki.

### 12.3 Persyaratan Pengujian Bug

Pengujian harus mencakup kasus yang relevan, termasuk:

- Penggunaan normal.
- Data kosong.
- Input tidak valid.
- Nilai batas.
- Tindakan pengguna yang tidak terduga.
- Kegagalan database.
- Loading states.
- Error states.
- Masalah responsivitas.
- Autentikasi dan otorisasi.
- Konsistensi data.

Cakupan pengujian harus disesuaikan dengan fitur yang sedang dikembangkan.

### 12.4 Pelaporan Bug

Setelah menyelesaikan sebuah fitur, berikan laporan singkat dengan format:

**Fitur:** Nama fitur yang diselesaikan.

**Implementasi:**
- Fitur yang berhasil dibuat.
- Komponen atau service yang diubah.

**Pengujian:**
- Pengujian yang dilakukan.
- Perintah yang dijalankan.
- Hasil pengujian.

**Bug yang Ditemukan:**
- Daftar bug yang ditemukan.
- Penjelasan singkat penyebabnya.

**Perbaikan Bug:**
- Penjelasan perbaikan yang dilakukan.
- Konfirmasi bahwa pengujian ulang telah dilakukan.

**Status Akhir:**
- Selesai dan terverifikasi.
- Atau terhambat, dengan penjelasan masalah yang belum terselesaikan.

Jangan pernah mengklaim bahwa sebuah pengujian berhasil jika pengujian tersebut belum benar-benar dijalankan.

### 12.5 Kualitas Kode

- Gunakan TypeScript dengan benar.
- Hindari penggunaan tipe `any` yang tidak diperlukan.
- Gunakan reusable components jika sesuai.
- Pisahkan business logic dari UI components.
- Hindari duplikasi kode.
- Gunakan penamaan yang jelas dan konsisten.
- Hapus imports dan variables yang tidak digunakan.
- Tangani error secara eksplisit.
- Hindari dependensi yang tidak diperlukan.
- Jangan menempatkan perhitungan keuangan secara hardcoded di UI components.

### 12.6 Keamanan

- Jangan pernah mengekspos Service Role Key di frontend.
- Gunakan RLS untuk melindungi data workspace.
- Validasi seluruh input pengguna.
- Verifikasi kepemilikan workspace pada operasi database.
- Cegah akses tidak sah terhadap data pengguna lain.
- Jangan hanya mengandalkan frontend validation sebagai satu-satunya lapisan keamanan.
- Jangan memasukkan environment variables yang sensitif ke version control.

### 12.7 Disiplin Pengembangan Menggunakan AI

Ketika menggunakan AI coding tools:

- Baca file yang relevan sebelum melakukan perubahan.
- Pahami arsitektur yang sudah ada.
- Ikuti konvensi penulisan kode yang sudah digunakan.
- Jangan menimpa kode yang sudah berfungsi tanpa alasan jelas.
- Jangan mengarang dependensi atau API.
- Jangan mengubah struktur database secara diam-diam.
- Jelaskan keputusan arsitektur yang penting.
- Minta persetujuan sebelum melakukan perubahan arsitektur besar.
- Perbarui dokumentasi yang relevan ketika implementasi mengubah arsitektur.

### 12.8 Definition of Done

Sebuah fitur hanya dianggap selesai jika:

- [ ] Fungsionalitas yang diminta telah diimplementasikan.
- [ ] UI sesuai dengan design system.
- [ ] TypeScript dan build checks berhasil.
- [ ] Fungsionalitas terkait telah diuji.
- [ ] Edge cases telah diperiksa.
- [ ] Seluruh bug yang ditemukan telah diperbaiki.
- [ ] Regression tests yang relevan berhasil.
- [ ] Tidak ada bug kritis atau prioritas tinggi yang diketahui dan belum diselesaikan.
- [ ] Implementasi didokumentasikan jika diperlukan.

---

## 13. Persyaratan Non-Fungsional

### Performance
- Hindari database requests yang tidak diperlukan.
- Gunakan query yang efisien.
- Hindari component re-renders yang tidak diperlukan.
- Terapkan pemuatan data dengan tepat.
- Pastikan antarmuka tetap responsif.

### Reliability
- Tangani database errors dengan baik.
- Cegah ketidakkonsistenan perhitungan keuangan.
- Berikan feedback error yang mudah dipahami.
- Jaga integritas data.

### Usability
- Navigasi yang jelas.
- Antarmuka yang konsisten.
- Informasi keuangan yang mudah dipahami.
- Desain responsif.
- Form controls yang mudah digunakan.

### Maintainability
- Arsitektur modular.
- Komponen yang dapat digunakan kembali.
- Konvensi penamaan yang konsisten.
- Dokumentasi yang jelas.
- Pengembangan fitur secara bertahap.

---

## 14. Fitur di Luar Cakupan

Fitur berikut tidak termasuk dalam versi awal:

- Integrasi rekening bank.
- Sinkronisasi transaksi bank otomatis.
- Integrasi payment gateway.
- Pengelolaan payroll.
- Perhitungan pajak.
- Manajemen inventaris.
- Manajemen banyak cabang.
- Rekomendasi keuangan menggunakan AI.
- Integrasi perbankan secara real-time.

Fitur tersebut dapat dipertimbangkan untuk versi berikutnya, tetapi tidak boleh mengganggu fokus pengembangan versi awal.

---

## 15. Kriteria Keberhasilan Proyek

Finora dianggap berhasil diselesaikan jika:

1. Keempat modul utama berfungsi dengan baik.
2. Pengguna dapat melakukan CRUD transaksi secara lengkap.
3. Analisis dashboard menampilkan data aktual dari database.
4. Laporan keuangan menghasilkan perhitungan yang akurat.
5. CSV export berfungsi dengan benar.
6. Pengelolaan kategori dan settings berfungsi dengan baik.
7. Pengunjung dapat mengakses demo tanpa registrasi manual.
8. Setiap pengunjung mendapatkan workspace terpisah.
9. RLS mencegah akses data antar-workspace tanpa izin.
10. Data demo dapat direset.
11. Aplikasi berfungsi pada desktop, tablet, dan mobile.
12. Seluruh fitur yang diimplementasikan telah melalui pemeriksaan bug dan pengujian yang relevan.
13. Tidak ada bug kritis atau prioritas tinggi yang diketahui dan belum diselesaikan.
14. Aplikasi berhasil di-deploy dan dapat diakses melalui portofolio Siteworthy.

---

## Prinsip Utama Proyek

Bangun aplikasi manajemen keuangan yang mengutamakan fungsionalitas, akurasi, keamanan, kemudahan penggunaan, dan desain profesional.

Jangan mengutamakan jumlah fitur dibandingkan kualitas implementasinya.

Setiap fitur yang selesai harus diuji, setiap bug yang ditemukan harus diperbaiki, dan seluruh fungsionalitas yang sudah ada harus tetap stabil selama proses pengembangan.