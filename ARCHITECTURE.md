# ARCHITECTURE.md
# Arsitektur Sistem – Finora

Dokumen ini menjelaskan arsitektur aplikasi, struktur folder, skema database, sistem demo & autentikasi, aturan perhitungan keuangan, serta standar keamanan untuk proyek **Finora – Sistem Manajemen Keuangan**.

---

## 1. Gambaran Umum Arsitektur

Finora adalah aplikasi web **Single Page Application (SPA)** berbasis **React + TypeScript + Vite** yang terhubung langsung ke **Supabase** sebagai platform backend, database PostgreSQL, autentikasi anonim, dan *Row Level Security (RLS)*.

Proyek ini dikembangkan sebagai demo portofolio ketiga **Siteworthy**, sehingga pengunjung dapat langsung mencoba seluruh fitur aplikasi tanpa proses registrasi manual, dengan isolasi data penuh per sesi pengunjung.

---

## 2. Tech Stack

### Frontend
| Teknologi | Fungsi |
|---|---|
| **React** | Library pengembangan antarmuka pengguna |
| **TypeScript** | Keamanan tipe data (*static type checking*) |
| **Vite** | Development server dan build tool |
| **Tailwind CSS** | Utility-first styling |
| **shadcn/ui** | Komponen antarmuka yang konsisten dan accessible |
| **Recharts** | Visualisasi data & grafik keuangan |
| **Lucide React** | Ikon antarmuka |

### Backend & Database
| Teknologi | Fungsi |
|---|---|
| **Supabase** | Platform Backend-as-a-Service (BaaS) |
| **PostgreSQL** | Database relasional |
| **Supabase Auth** | Autentikasi anonim (*Anonymous Authentication*) |
| **Supabase RLS** | Keamanan akses dan isolasi data per workspace |

### Deployment & Version Control
- **Frontend Hosting:** Static frontend hosting.
- **Backend/DB:** Supabase Free Tier selama pengembangan.
- **Version Control:** GitHub.
- **Konfigurasi:** Menggunakan *environment variables* (`.env` lokal, `.env.example` di repositori).

---

## 3. Struktur Folder Proyek

Struktur folder yang direkomendasikan dan harus dijaga pemisahan tanggung jawabnya:

```text
financial-management/
│
├── public/
│
├── src/
│   ├── assets/                 # Aset statis (gambar, ikon kustom, font jika lokal)
│   │
│   ├── components/
│   │   ├── layout/             # Sidebar, header, navigation drawer, page shell
│   │   ├── dashboard/          # KPI cards, grafik ringkasan, daftar transaksi terbaru
│   │   ├── transactions/       # Tabel transaksi, filter bar, modal form CRUD
│   │   ├── reports/            # Komponen laporan bulanan, analisis kategori, tombol export CSV
│   │   └── shared/             # Komponen reusable (dialog konfirmasi, empty/error state, skeleton)
│   │
│   ├── pages/
│   │   ├── Dashboard.tsx       # Halaman ringkasan & analitik keuangan
│   │   ├── Transactions.tsx    # Halaman manajemen transaksi (CRUD, filter, sort, pagination)
│   │   ├── Reports.tsx         # Halaman laporan keuangan terperinci & export CSV
│   │   ├── Categories.tsx      # Halaman pengelolaan kategori pemasukan/pengeluaran
│   │   └── Settings.tsx        # Halaman pengaturan workspace, mata uang, & reset demo
│   │
│   ├── hooks/                  # Custom React hooks untuk state, fetching, & mutasi data
│   ├── lib/                    # Inisialisasi client (mis. supabaseClient.ts), konstanta sistem
│   ├── services/               # Layer akses data & komunikasi ke Supabase (CRUD & RPC)
│   ├── types/                  # Definisi interface & type TypeScript (domain & database)
│   ├── utils/                  # Fungsi murni: perhitungan keuangan, format mata uang/tanggal, CSV export
│   │
│   ├── App.tsx                 # Root component & routing
│   └── main.tsx                # Entry point aplikasi
│
├── .env.example
├── package.json
└── README.md
```

**Prinsip Pemisahan Kode:**
- **`components/` & `pages/`:** Hanya menangani tampilan dan interaksi UI; dilarang menaruh logika query database langsung atau perhitungan keuangan hardcoded.
- **`services/`:** Menangani seluruh komunikasi dengan Supabase.
- **`utils/`:** Menangani logika bisnis murni (perhitungan finansial, validasi, formatting, pembuatan CSV) agar mudah diuji dan digunakan ulang.
- **`hooks/`:** Menghubungkan `pages/`/`components/` dengan `services/` serta mengelola loading/error state.

---

## 4. Arsitektur Database (PostgreSQL / Supabase)

Database awal terdiri dari tiga tabel utama. Tabel tambahan boleh dibuat jika diperlukan untuk keamanan atau kemudahan pemeliharaan (dengan persetujuan).

### 4.1 `demo_workspaces`
Menyimpan informasi workspace bisnis milik masing-masing pengunjung demo.

| Kolom | Tipe Data | Keterangan |
|---|---|---|
| `id` | `UUID` | Primary Key |
| `name` | `Text` | Nama bisnis / workspace |
| `currency` | `Text` | Kode mata uang (default: `IDR`) |
| `created_at` | `Timestamp` | Waktu pembuatan workspace |

*(Catatan: Dapat dilengkapi kolom pengikat identitas sesi/user auth seperti `user_id` atau kolom pengaturan tambahan seperti profil bisnis dan periode laporan default sesuai kebutuhan implementasi RLS dan Settings.)*

### 4.2 `categories`
Menyimpan kategori pemasukan dan pengeluaran yang terikat pada satu workspace.

| Kolom | Tipe Data | Keterangan |
|---|---|---|
| `id` | `UUID` | Primary Key |
| `workspace_id` | `UUID` | Foreign Key ke `demo_workspaces.id` |
| `name` | `Text` | Nama kategori |
| `type` | `Text` (`Income` / `Expense`) | Tipe kategori |
| `color` | `Text` | Kode warna kategori (Hex) |
| `created_at` | `Timestamp` | Waktu pembuatan |

### 4.3 `transactions`
Menyimpan seluruh catatan transaksi pemasukan dan pengeluaran.

| Kolom | Tipe Data | Keterangan |
|---|---|---|
| `id` | `UUID` | Primary Key |
| `workspace_id` | `UUID` | Foreign Key ke `demo_workspaces.id` |
| `category_id` | `UUID` | Foreign Key ke `categories.id` |
| `description` | `Text` | Deskripsi transaksi (wajib) |
| `amount` | `Numeric` | Nominal transaksi (wajib, harus > 0) |
| `type` | `Text` (`Income` / `Expense`) | Tipe transaksi |
| `date` | `Date` | Tanggal transaksi |
| `notes` | `Text` (Nullable) | Catatan tambahan opsional |
| `created_at` | `Timestamp` | Waktu dibuat |
| `updated_at` | `Timestamp` | Waktu terakhir diperbarui |

### 4.4 Persyaratan Teknis Database
- Gunakan `UUID` untuk seluruh primary key.
- Gunakan tipe `NUMERIC` (bukan `FLOAT`/`REAL`) untuk kolom `amount` guna menjaga presisi angka keuangan.
- Terapkan *Foreign Key* dan *database constraints* (misalnya `amount > 0`, validasi nilai `type`, kesesuaian `type` antara transaksi dan kategori).
- Tambahkan **index** pada kolom yang sering digunakan dalam filter dan join (misalnya `workspace_id`, `category_id`, `date`, `type`).
- Aktifkan **Row Level Security (RLS)** pada seluruh tabel yang menyimpan data workspace.

---

## 5. Sistem Demo, Autentikasi & Isolasi Data

### 5.1 Alur Akses Demo (Supabase Anonymous Auth)
1. Pengunjung membuka aplikasi Finora tanpa perlu login atau registrasi email.
2. Aplikasi memeriksa sesi Supabase yang aktif.
3. Jika belum ada sesi, aplikasi memanggil **Supabase Anonymous Authentication**.
4. Setelah sesi anonim terbentuk, sistem secara otomatis membuat workspace baru pada `demo_workspaces` dan mengisi (*seeding*) data contoh awal.
5. Jika sesi kedaluwarsa atau autentikasi gagal, aplikasi menyediakan alur pemulihan yang jelas dan aman tanpa mengekspos detail sensitif.

### 5.2 Persyaratan Data Demo Awal
Setiap workspace baru otomatis mendapatkan data fiktif yang realistis:
- Riwayat transaksi sekitar **6 bulan** terakhir yang tersebar di beberapa bulan.
- Beberapa kategori pemasukan dan beberapa kategori pengeluaran.
- Deskripsi transaksi yang relevan dengan konteks UMKM/bisnis kecil di Indonesia.
- Nominal transaksi yang bervariasi agar grafik dan laporan terlihat bermakna.

### 5.3 Isolasi Workspace (RLS)
- Pengunjung A **tidak boleh** membaca, mengubah, atau menghapus `demo_workspaces`, `categories`, maupun `transactions` milik Pengunjung B.
- Seluruh kebijakan RLS harus memverifikasi kepemilikan workspace berdasarkan user yang terautentikasi (`auth.uid()`).
- Seluruh query dari frontend harus tetap memfilter berdasarkan `workspace_id` yang aktif.

### 5.4 Reset Demo Data
- Tersedia di halaman **Settings** dengan **Confirmation Dialog** sebelum eksekusi.
- Menghapus perubahan yang dibuat selama sesi demo dan mengembalikan kategori serta transaksi workspace ke kumpulan data contoh awal.
- **Mempertahankan** `workspace_id` dan sesi autentikasi pengguna saat ini.

---

## 6. Aturan Perhitungan Keuangan & Konfigurasi Sistem

### 6.1 Rumus Baku
Seluruh modul (Dashboard, Transactions, Reports) harus menggunakan sumber data transaksi yang sama dan rumus yang konsisten:

- **Total Income:** Jumlah seluruh `amount` transaksi bertipe `Income` dalam periode yang dipilih.
- **Total Expenses:** Jumlah seluruh `amount` transaksi bertipe `Expense` dalam periode yang dipilih.
- **Net Income:** `Total Income - Total Expenses`.
- **Expense Distribution:** `(Pengeluaran Kategori / Total Expenses) × 100%`.

### 6.2 Aturan Integritas Perhitungan
1. Nominal `amount` selalu disimpan sebagai **angka positif** (`> 0`). Kolom `type` (`Income` / `Expense`) menentukan apakah nominal menambah pemasukan atau pengeluaran.
2. **Hindari floating-point arithmetic** yang tidak presisi dalam perhitungan uang (gunakan pendekatan integer/decimal yang aman untuk mata uang).
3. Mengubah atau menghapus transaksi harus langsung memperbarui seluruh ringkasan, grafik, dan laporan terkait.
4. Kategori yang masih dipakai oleh transaksi **tidak boleh dihapus sembarangan**; terapkan mekanisme penggantian kategori atau pencegahan penghapusan yang aman.
5. Periode laporan yang tidak memiliki transaksi harus menampilkan nilai **`0`** (nol), bukan menyebabkan error atau NaN.
6. Penanganan filter tanggal harus konsisten menggunakan zona waktu sistem.

### 6.3 Konfigurasi Default Sistem
| Konfigurasi | Nilai Default | Keterangan |
|---|---|---|
| **Currency** | `IDR` | Dapat diubah melalui halaman Settings |
| **Number Locale** | `id-ID` | Format angka mengutamakan pengguna di Indonesia |
| **Date Format** | `DD MMM YYYY` | Format tampilan tanggal |
| **Timezone** | `Asia/Jakarta` | Konsisten untuk filter dan pencatatan tanggal |
| **Default Report Period** | `This Month` | Periode default saat Dashboard dibuka |
| **Default Theme** | `Light` | Tema utama aplikasi |
| **Responsive Support** | Desktop, Tablet, Mobile | Tampilan adaptif di semua ukuran layar |

---

## 7. Keamanan & Performa

### Keamanan
- **Frontend hanya boleh menggunakan Supabase Anon Key (`VITE_SUPABASE_ANON_KEY`).**
- **Dilarang keras** menggunakan atau menyertakan Supabase `Service Role Key` di kode frontend.
- Validasi input wajib dilakukan di frontend (untuk UX) dan ditegakkan oleh constraint/RLS di backend.

### Performa & Keandalan
- Hindari permintaan database yang berulang atau tidak perlu; manfaatkan filter tanggal dan pagination di query.
- Cegah *re-render* komponen React yang tidak perlu.
- Tangani seluruh kegagalan query database dengan *error state* dan pesan yang ramah pengguna.
