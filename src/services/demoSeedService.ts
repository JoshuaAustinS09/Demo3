import { SYSTEM_DEFAULTS } from "@/lib/constants";
import { getSupabaseClient } from "@/lib/supabase";
import { getTodayJakartaDate } from "@/utils/formatters";
import type { Category, TransactionType } from "@/types";

interface SeedCategoryDef {
  name: string;
  type: TransactionType;
  color: string;
}

const DEMO_CATEGORIES: SeedCategoryDef[] = [
  { name: "Penjualan Produk", type: "Income", color: "#16A34A" },
  { name: "Layanan & Katering", type: "Income", color: "#2563EB" },
  { name: "Pendapatan Lainnya", type: "Income", color: "#0891B2" },
  { name: "Bahan Baku", type: "Expense", color: "#DC2626" },
  { name: "Operasional & Utilitas", type: "Expense", color: "#D97706" },
  { name: "Gaji & Upah", type: "Expense", color: "#7C3AED" },
  { name: "Pemasaran & Promosi", type: "Expense", color: "#DB2777" },
  { name: "Sewa & Perawatan", type: "Expense", color: "#475569" },
];

interface SeedTransactionTemplate {
  monthOffset: number; // 0 = bulan ini, -1 = 1 bulan lalu, dst.
  day: number;
  categoryName: string;
  type: TransactionType;
  description: string;
  amount: number;
  notes?: string;
}

const DEMO_TRANSACTION_TEMPLATES: SeedTransactionTemplate[] = [
  // Bulan ini (offset 0)
  { monthOffset: 0, day: 2, categoryName: "Penjualan Produk", type: "Income", description: "Penjualan Harian Toko & Online", amount: 4850000, notes: "Rekap POS minggu ke-1" },
  { monthOffset: 0, day: 3, categoryName: "Bahan Baku", type: "Expense", description: "Pembelian Biji Kopi & Susu Segar", amount: 1650000 },
  { monthOffset: 0, day: 4, categoryName: "Operasional & Utilitas", type: "Expense", description: "Tagihan Listrik & Internet Toko", amount: 720000 },
  { monthOffset: 0, day: 5, categoryName: "Layanan & Katering", type: "Income", description: "Pesanan Katering Rapat Kantor", amount: 2400000 },
  { monthOffset: 0, day: 6, categoryName: "Pemasaran & Promosi", type: "Expense", description: "Iklan Media Sosial Promo Bulan Ini", amount: 450000 },
  { monthOffset: 0, day: 7, categoryName: "Penjualan Produk", type: "Income", description: "Penjualan Akhir Pekan", amount: 3650000 },

  // 1 bulan lalu (offset -1)
  { monthOffset: -1, day: 3, categoryName: "Sewa & Perawatan", type: "Expense", description: "Sewa Tempat Usaha Bulanan", amount: 3500000 },
  { monthOffset: -1, day: 7, categoryName: "Penjualan Produk", type: "Income", description: "Penjualan Minuman & Pastry", amount: 6400000 },
  { monthOffset: -1, day: 11, categoryName: "Bahan Baku", type: "Expense", description: "Stok Kemasan Cup & Sirup", amount: 1850000 },
  { monthOffset: -1, day: 16, categoryName: "Layanan & Katering", type: "Income", description: "Paket Coffee Break Seminar", amount: 3100000 },
  { monthOffset: -1, day: 22, categoryName: "Gaji & Upah", type: "Expense", description: "Gaji Staf Operasional", amount: 4200000 },
  { monthOffset: -1, day: 26, categoryName: "Penjualan Produk", type: "Income", description: "Penjualan Akhir Bulan", amount: 5200000 },

  // 2 bulan lalu (offset -2)
  { monthOffset: -2, day: 2, categoryName: "Sewa & Perawatan", type: "Expense", description: "Sewa Tempat & Servis Mesin", amount: 3800000 },
  { monthOffset: -2, day: 8, categoryName: "Penjualan Produk", type: "Income", description: "Penjualan Outlet Utama", amount: 5900000 },
  { monthOffset: -2, day: 12, categoryName: "Bahan Baku", type: "Expense", description: "Belanja Bahan Baku Bulanan", amount: 2150000 },
  { monthOffset: -2, day: 18, categoryName: "Pendapatan Lainnya", type: "Income", description: "Penjualan Merchandise & Tumbler", amount: 1250000 },
  { monthOffset: -2, day: 23, categoryName: "Gaji & Upah", type: "Expense", description: "Gaji Staf Operasional", amount: 4200000 },
  { monthOffset: -2, day: 27, categoryName: "Penjualan Produk", type: "Income", description: "Penjualan Online Delivery", amount: 4750000 },

  // 3 bulan lalu (offset -3)
  { monthOffset: -3, day: 4, categoryName: "Sewa & Perawatan", type: "Expense", description: "Sewa Tempat Usaha Bulanan", amount: 3500000 },
  { monthOffset: -3, day: 9, categoryName: "Penjualan Produk", type: "Income", description: "Penjualan Reguler Outlet", amount: 5450000 },
  { monthOffset: -3, day: 14, categoryName: "Bahan Baku", type: "Expense", description: "Restock Kopi & Bahan Kue", amount: 1950000 },
  { monthOffset: -3, day: 19, categoryName: "Pemasaran & Promosi", type: "Expense", description: "Cetak Banner & Promo Diskon", amount: 600000 },
  { monthOffset: -3, day: 24, categoryName: "Gaji & Upah", type: "Expense", description: "Gaji Staf Operasional", amount: 4000000 },
  { monthOffset: -3, day: 28, categoryName: "Layanan & Katering", type: "Income", description: "Pesanan Acara Komunitas", amount: 2850000 },

  // 4 bulan lalu (offset -4)
  { monthOffset: -4, day: 3, categoryName: "Sewa & Perawatan", type: "Expense", description: "Sewa Tempat Usaha Bulanan", amount: 3500000 },
  { monthOffset: -4, day: 10, categoryName: "Penjualan Produk", type: "Income", description: "Penjualan Produk Unggulan", amount: 6150000 },
  { monthOffset: -4, day: 15, categoryName: "Bahan Baku", type: "Expense", description: "Pembelian Bahan Baku", amount: 2250000 },
  { monthOffset: -4, day: 20, categoryName: "Operasional & Utilitas", type: "Expense", description: "Listrik, Air, dan Gas", amount: 780000 },
  { monthOffset: -4, day: 25, categoryName: "Gaji & Upah", type: "Expense", description: "Gaji Staf Operasional", amount: 4000000 },
  { monthOffset: -4, day: 27, categoryName: "Penjualan Produk", type: "Income", description: "Penjualan Mingguan Akhir Bulan", amount: 4300000 },

  // 5 bulan lalu (offset -5)
  { monthOffset: -5, day: 5, categoryName: "Sewa & Perawatan", type: "Expense", description: "Sewa Tempat Usaha Bulanan", amount: 3500000 },
  { monthOffset: -5, day: 11, categoryName: "Penjualan Produk", type: "Income", description: "Penjualan Pembukaan Kuartal", amount: 5100000 },
  { monthOffset: -5, day: 14, categoryName: "Bahan Baku", type: "Expense", description: "Pembelian Stok Awal Bulan", amount: 1750000 },
  { monthOffset: -5, day: 19, categoryName: "Layanan & Katering", type: "Income", description: "Pesanan Katering Pelanggan Tetap", amount: 2200000 },
  { monthOffset: -5, day: 24, categoryName: "Gaji & Upah", type: "Expense", description: "Gaji Staf Operasional", amount: 4000000 },
  { monthOffset: -5, day: 28, categoryName: "Pendapatan Lainnya", type: "Income", description: "Paket Bundling Hampers", amount: 1600000 },
];

function computeSeedDate(
  todayJakarta: string,
  monthOffset: number,
  preferredDay: number,
): string {
  const [yStr, mStr, dStr] = todayJakarta.split("-");
  const baseYear = Number(yStr);
  const baseMonth0 = Number(mStr) - 1;
  const todayDay = Number(dStr);

  const targetMonthDate = new Date(
    Date.UTC(baseYear, baseMonth0 + monthOffset, 1),
  );
  const targetYear = targetMonthDate.getUTCFullYear();
  const targetMonth0 = targetMonthDate.getUTCMonth();
  const maxDaysInMonth = new Date(
    Date.UTC(targetYear, targetMonth0 + 1, 0),
  ).getUTCDate();

  // Untuk bulan berjalan, batasi hari agar tidak melewati tanggal hari ini
  const capDay = monthOffset === 0 ? Math.min(todayDay, maxDaysInMonth) : maxDaysInMonth;
  const clampedDay = Math.max(1, Math.min(preferredDay, capDay));

  const mm = String(targetMonth0 + 1).padStart(2, "0");
  const dd = String(clampedDay).padStart(2, "0");
  return `${targetYear}-${mm}-${dd}`;
}

/**
 * Mengisi data kategori & transaksi demo 6 bulan jika workspace masih kosong.
 */
export async function seedDemoWorkspaceIfEmpty(
  workspaceId: string,
): Promise<void> {
  const supabase = getSupabaseClient();

  const { count, error: countErr } = await supabase
    .from("categories")
    .select("id", { count: "exact", head: true })
    .eq("workspace_id", workspaceId);

  if (countErr) {
    throw new Error(`Gagal memeriksa data demo awal: ${countErr.message}`);
  }

  if ((count ?? 0) > 0) {
    return;
  }

  await insertDemoData(workspaceId);
}

async function insertDemoData(workspaceId: string): Promise<void> {
  const supabase = getSupabaseClient();

  const { data: createdCategories, error: catErr } = await supabase
    .from("categories")
    .insert(
      DEMO_CATEGORIES.map((c) => ({
        workspace_id: workspaceId,
        name: c.name,
        type: c.type,
        color: c.color,
      })),
    )
    .select("*");

  if (catErr || !createdCategories) {
    throw new Error(
      `Gagal mengisi kategori demo: ${catErr?.message ?? "Unknown error"}`,
    );
  }

  const categoryMap = new Map<string, Category>();
  for (const cat of createdCategories as Category[]) {
    categoryMap.set(`${cat.name}:${cat.type}`, cat);
  }

  const today = getTodayJakartaDate();
  const txRows = DEMO_TRANSACTION_TEMPLATES.map((tpl) => {
    const cat = categoryMap.get(`${tpl.categoryName}:${tpl.type}`);
    if (!cat) {
      throw new Error(`Kategori demo ${tpl.categoryName} tidak ditemukan.`);
    }
    return {
      workspace_id: workspaceId,
      category_id: cat.id,
      description: tpl.description,
      amount: tpl.amount,
      type: tpl.type,
      date: computeSeedDate(today, tpl.monthOffset, tpl.day),
      notes: tpl.notes ?? null,
    };
  });

  const { error: txErr } = await supabase.from("transactions").insert(txRows);
  if (txErr) {
    throw new Error(`Gagal mengisi transaksi demo: ${txErr.message}`);
  }
}

/**
 * Menghapus perubahan demo dan mengembalikan workspace ke data contoh awal
 * tanpa menghapus workspace atau sesi autentikasi.
 */
export async function resetDemoWorkspace(workspaceId: string): Promise<void> {
  const supabase = getSupabaseClient();

  // Hapus transaksi terlebih dahulu (FK RESTRICT pada categories)
  const { error: delTxErr } = await supabase
    .from("transactions")
    .delete()
    .eq("workspace_id", workspaceId);

  if (delTxErr) {
    throw new Error(`Gagal mereset transaksi demo: ${delTxErr.message}`);
  }

  const { error: delCatErr } = await supabase
    .from("categories")
    .delete()
    .eq("workspace_id", workspaceId);

  if (delCatErr) {
    throw new Error(`Gagal mereset kategori demo: ${delCatErr.message}`);
  }

  const { error: wsErr } = await supabase
    .from("demo_workspaces")
    .update({
      name: "Kedai Kopi Nusantara (Demo)",
      business_profile: "UMKM Kafe & Kuliner",
      currency: SYSTEM_DEFAULTS.CURRENCY,
      default_report_period: SYSTEM_DEFAULTS.DEFAULT_REPORT_PERIOD,
    })
    .eq("id", workspaceId);

  if (wsErr) {
    throw new Error(`Gagal mereset pengaturan workspace: ${wsErr.message}`);
  }

  await insertDemoData(workspaceId);
}
