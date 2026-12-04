# DESIGN.md
# Sistem Desain & Panduan UI/UX – Finora

Dokumen ini mendefinisikan sistem desain, palet warna, tipografi, tata letak, dan standar komponen antarmuka untuk **Finora – Sistem Manajemen Keuangan**.

---

## 1. Arah & Prinsip Desain

**Arah Desain:** **Modern Financial SaaS Dashboard**

**Referensi Visual:**
- **Linear:** Tata letak yang bersih, navigasi sidebar yang rapi, dan konsistensi visual.
- **Stripe Dashboard:** Penyajian analisis keuangan, tabel, dan visualisasi data yang jelas.

**Prinsip Utama:**
- **Minimalis dan profesional:** Fokus pada keterbacaan angka dan informasi keuangan.
- **Hierarki informasi jelas:** Angka KPI dan status utama harus langsung terbaca dalam sekali lihat.
- **Konsisten:** Terapkan keseragaman pada *spacing*, *alignment*, *typography*, dan *component styling*.
- **Hindari dekorasi berlebih:**
  - **Jangan** gunakan *gradient* secara berlebihan.
  - **Jangan** gunakan *glassmorphism*.
  - **Jangan** tambahkan elemen dekoratif yang tidak memiliki fungsi.
  - **Jangan** membuat kartu bertingkat (*nested cards*) atau sudut membulat (*border-radius*) yang berlebihan.
  - Hindari tampilan dashboard generik hasil AI.
- **Default Theme:** Dark Mode (dengan opsi tema sesuai palet di bawah).

---

## 2. Palet Warna (Dark Theme)

### Latar Belakang & Permukaan (*Surfaces*)
| Nama | Hex | Penggunaan |
|---|---|---|
| **Obsidian Canvas** | `#121316` | Latar belakang utama area konten |
| **Charcoal Sidebar** | `#18191D` | Latar belakang sidebar & mobile top bar |
| **Dark Surface** | `#1E1F24` | Permukaan kartu (*cards*), panel, tabel, dan modal |
| **Elevated Surface** | `#262830` | Status navigasi aktif, hover row, header tabel, dan input kontainer |
| **Subtle Border** | `#2E3038` | Garis pembatas (*borders* & *dividers*) |
| **Highlight Card** | `#FFFFFF` | Kartu KPI utama yang disorot (*high-contrast accent card*, opsional) |

### Warna Teks
| Nama | Hex | Penggunaan |
|---|---|---|
| **Crisp White** | `#F8FAFC` | Teks utama, judul halaman, dan angka KPI |
| **Cool Gray** | `#9CA3AF` | Teks sekunder (subjudul, label, metadata) |
| **Slate Muted** | `#6B7280` | Teks redup, placeholder, dan label sumbu grafik |

### Warna Aksen & Grafik (*Brand & Data Viz*)
| Nama | Hex | Penggunaan |
|---|---|---|
| **Soft Indigo-Violet** | `#7B78FF` | Aksen utama, tombol CTA, logo, dan seri utama grafik |
| **Warm Coral** | `#F48C64` | Aksen sekunder, seri pembanding grafik, dan indikator aktif |
| **Warm Gold** | `#F5C451` | Seri ketiga pada grafik distribusi & highlight tambahan |

### Warna Semantik (*Status & Trend*)
| Nama | Hex | Latar Badge | Penggunaan |
|---|---|---|---|
| **Mint Green** | `#22C55E` | `rgba(34, 197, 94, 0.15)` | Pemasukan (*Income*) dan tren positif |
| **Coral Red** | `#EF4444` | `rgba(239, 68, 68, 0.15)` | Pengeluaran (*Expense*), tren negatif, dan aksi destruktif |
| **Amber** | `#F59E0B` | `rgba(245, 158, 11, 0.15)` | Peringatan (*warning*) dan perhatian |

---

## 3. Tipografi

Gunakan dua keluarga font utama:

### 1. `Plus Jakarta Sans`
Digunakan untuk elemen penekanan, judul, dan angka utama agar selaras dengan nuansa SaaS modern pada desain Dark Theme:
- Judul halaman (*Page titles*)
- Judul bagian (*Section headings*)
- Angka KPI (*KPI metrics*)
- Nominal keuangan penting

### 2. `Inter`
Digunakan untuk teks antarmuka dan konten operasional:
- Teks utama (*Body text*)
- Navigasi sidebar
- Label dan input formulir
- Sel dan header tabel
- Tombol (*Buttons*)
- Informasi pendukung

### Ketebalan Font (*Font Weights*)
| Weight | Penggunaan |
|---|---|
| `400` | Teks utama dan deskripsi |
| `500` | Item navigasi dan header tabel |
| `600` | Tombol dan judul bagian |
| `700` | Judul halaman dan angka KPI |

### Aturan Angka Keuangan
- **Wajib menggunakan `tabular-nums`** (`font-variant-numeric: tabular-nums`) pada seluruh angka keuangan, kolom nominal tabel, KPI, dan laporan agar posisi digit sejajar secara vertikal.
- Format angka default mengikuti locale **`id-ID`** dengan mata uang default **`IDR`** (dapat diubah di Settings), dan format tanggal **`DD MMM YYYY`**.

---

## 4. Tata Letak & Responsivitas

### Struktur Desktop
- **Sidebar kiri tetap (*persistent*):** Lebar sekitar **`240px`**.
- **Area konten utama:** Fleksibel dengan lebar baca yang nyaman dan padding yang konsisten.

### Menu Navigasi Utama
1. **Dashboard** (`/`)
2. **Transactions** (`/transactions`)
3. **Reports** (`/reports`)
4. **Categories** (`/categories`)
5. **Settings** (`/settings`)

### Perilaku Responsif
| Perangkat | Perilaku Tata Letak |
|---|---|
| **Desktop** | Sidebar kiri selalu terlihat (`~240px`), grid KPI dan grafik berdampingan. |
| **Tablet** | Sidebar dapat disembunyikan dan dibuka kembali (*collapsible*). |
| **Mobile** | Menggunakan *navigation drawer* atau navigasi yang ringkas; kartu KPI tersusun vertikal. |
| **Tabel & Grafik** | Tabel tetap nyaman digunakan di layar kecil (horizontal scroll terkontrol atau layout adaptif); grafik menyesuaikan lebar kontainer secara otomatis. |

### Aturan Wajib Tampilan HP (Mobile-Friendly)
Seluruh halaman dan fitur **wajib** dirancang agar tetap bagus, rapi, dan nyaman digunakan saat dibuka di HP (`360px`–`430px`):
- **Bebas *horizontal overflow*:** Halaman tidak boleh melebar ke samping; seluruh konten harus pas di dalam lebar layar HP.
- **Kontrol nyaman disentuh:** Tombol, item navigasi, dan input formulir memiliki ukuran serta jarak yang nyaman untuk interaksi layar sentuh.
- **Form, Filter, & Dialog adaptif:** Filter bar, action bar, dan modal/dialog otomatis tersusun vertikal (*stack*) dan tidak terpotong di layar sempit.
- **Tabel & Grafik ramah HP:** Tabel dibungkus kontainer dengan scroll horizontal terkontrol (atau tampilan kartu di mobile), dan grafik Recharts menyesuaikan lebar layar tanpa label bertumpuk.

---

## 5. Komponen Antarmuka (UI Inventory)

Gunakan komponen berbasis **shadcn/ui** dan **Tailwind CSS** yang konsisten dan dapat digunakan kembali:

- **Buttons:** Primary (`#7B78FF`), Secondary/Outline (`#262830` / border `#2E3038`), Ghost, dan Destructive (`#EF4444`).
- **Form Controls:** Input fields, Select dropdowns, Date pickers (dengan pesan validasi yang jelas).
- **Dialogs:** Modal dialogs (untuk tambah/edit transaksi & kategori) dan Confirmation dialogs (wajib sebelum menghapus transaksi, menghapus/mengganti kategori, dan Reset Demo Data).
- **Data Display:** Tables, Cards, Badges (untuk tipe Income/Expense dan warna kategori).
- **Feedback & States:**
  - **Toast notifications:** Umpan balik jelas setelah setiap operasi CRUD atau reset berhasil/gagal.
  - **Skeleton loaders:** Ditampilkan saat data sedang dimuat agar layout tidak melompat.
  - **Empty states:** Tampilan informatif saat belum ada transaksi atau hasil filter kosong (bukan layar kosong atau error).
  - **Error states:** Pesan kesalahan yang mudah dipahami pengguna awam beserta opsi pemulihan/coba lagi.

---

## 6. Panduan UI per Modul

### 6.1 Dashboard
- **Filter Periode** di bagian atas (default: *This Month*).
- **Kartu Ringkasan (KPI):** Total Pemasukan, Total Pengeluaran, Net Income, dan Total Transaksi.
- **Grafik Analisis (Recharts):** Perbandingan pemasukan vs pengeluaran, distribusi pengeluaran per kategori, dan tren keuangan bulanan.
- **Transaksi Terbaru:** Daftar ringkas transaksi terkini (deskripsi, kategori, tanggal, tipe, nominal) dengan tautan menuju halaman Transactions.

### 6.2 Transactions
- **Action Bar:** Tombol tambah transaksi, input pencarian deskripsi, filter rentang tanggal, filter kategori, filter tipe (Income/Expense), dan tombol reset filter aktif.
- **Tabel Transaksi:** Mendukung sorting (tanggal & nominal), pagination, aksi edit, dan aksi hapus (dengan confirmation dialog).

### 6.3 Reports
- Ringkasan keuangan bulanan, perbandingan pemasukan vs pengeluaran antarperiode, analisis kategori pengeluaran (termasuk kategori terbesar & persentase), grafik tren bulanan, serta tombol **Export CSV** yang mengikuti filter aktif.

### 6.4 Categories & Settings
- **Categories:** Pemisahan jelas antara kategori Income dan Expense, indikator warna kategori, jumlah transaksi per kategori, serta alur aman saat menghapus kategori yang masih digunakan.
- **Settings:** Form nama bisnis, informasi profil bisnis, pilihan mata uang, periode laporan default, informasi workspace, dan tombol **Reset Demo Data** dengan confirmation dialog yang jelas.
