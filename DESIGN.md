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
- **Default Theme:** Light Mode.

---

## 2. Palet Warna

### Warna Utama
| Nama | Hex | Penggunaan |
|---|---|---|
| **Deep Navy** | `#172B4D` | Teks utama dan judul |
| **Blue** | `#2563EB` | Tombol utama (*primary CTA*) dan status navigasi aktif |
| **Off White** | `#F8FAFC` | Latar belakang utama halaman |
| **White** | `#FFFFFF` | Permukaan kartu (*cards*), panel, dan modal |

### Warna Semantik
| Nama | Hex | Penggunaan |
|---|---|---|
| **Green** | `#16A34A` | Pemasukan (*Income*) dan nilai/tren positif |
| **Red** | `#DC2626` | Pengeluaran (*Expense*), nilai negatif, dan aksi destruktif |
| **Amber** | `#D97706` | Peringatan (*warning*) dan perhatian |

### Warna Netral
| Hex | Penggunaan |
|---|---|
| `#F1F5F9` | Latar belakang sekunder (hover, header tabel, area kontainer ringan) |
| `#E2E8F0` | Garis pembatas (*borders* & *dividers*) |
| `#94A3B8` | Teks redup / placeholder |
| `#64748B` | Teks sekunder (label, metadata) |
| `#334155` | Teks sekunder yang lebih tegas |

---

## 3. Tipografi

Gunakan dua keluarga font utama:

### 1. `Manrope`
Digunakan untuk elemen penekanan dan angka utama:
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

- **Buttons:** Primary (`#2563EB`), Secondary/Outline, Ghost, dan Destructive (`#DC2626`).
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
