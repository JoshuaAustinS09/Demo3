import { getTodayJakartaDate } from "@/utils/formatters";
import type { ReportPeriod, TransactionWithCategory } from "@/types";

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  netIncome: number;
  transactionCount: number;
}

export interface CategoryExpenseItem {
  categoryId: string;
  name: string;
  color: string;
  amount: number;
  percentage: number;
}

export interface MonthlyTrendItem {
  monthKey: string;
  monthLabel: string;
  income: number;
  expense: number;
  netIncome: number;
}

export const REPORT_PERIOD_OPTIONS: { value: ReportPeriod; label: string }[] = [
  { value: "this_month", label: "Bulan Ini" },
  { value: "last_month", label: "Bulan Lalu" },
  { value: "last_3_months", label: "3 Bulan Terakhir" },
  { value: "last_6_months", label: "6 Bulan Terakhir" },
  { value: "this_year", label: "Tahun Ini" },
  { value: "all_time", label: "Semua Waktu" },
];

function toMinorUnits(amount: number): number {
  if (!Number.isFinite(amount)) return 0;
  return Math.round(amount * 100);
}

function fromMinorUnits(minor: number): number {
  return minor / 100;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatYearMonthDay(year: number, monthIndex0: number, day: number): string {
  return `${year}-${pad2(monthIndex0 + 1)}-${pad2(day)}`;
}

function lastDayOfMonth(year: number, monthIndex0: number): number {
  return new Date(Date.UTC(year, monthIndex0 + 1, 0)).getUTCDate();
}

function shiftMonth(year: number, monthIndex0: number, deltaMonths: number): {
  year: number;
  monthIndex0: number;
} {
  const d = new Date(Date.UTC(year, monthIndex0 + deltaMonths, 1));
  return {
    year: d.getUTCFullYear(),
    monthIndex0: d.getUTCMonth(),
  };
}

/**
 * Menghitung rentang tanggal (YYYY-MM-DD) berdasarkan ReportPeriod
 * menggunakan zona waktu Asia/Jakarta.
 */
export function getDateRangeForPeriod(
  period: ReportPeriod,
  referenceDateStr: string = getTodayJakartaDate(),
): { dateFrom: string | null; dateTo: string | null } {
  if (period === "all_time") {
    return { dateFrom: null, dateTo: null };
  }

  const [yStr, mStr] = referenceDateStr.split("-");
  const year = Number(yStr);
  const monthIndex0 = Number(mStr) - 1;

  if (period === "this_month") {
    return {
      dateFrom: formatYearMonthDay(year, monthIndex0, 1),
      dateTo: formatYearMonthDay(year, monthIndex0, lastDayOfMonth(year, monthIndex0)),
    };
  }

  if (period === "last_month") {
    const prev = shiftMonth(year, monthIndex0, -1);
    return {
      dateFrom: formatYearMonthDay(prev.year, prev.monthIndex0, 1),
      dateTo: formatYearMonthDay(
        prev.year,
        prev.monthIndex0,
        lastDayOfMonth(prev.year, prev.monthIndex0),
      ),
    };
  }

  if (period === "last_3_months") {
    const start = shiftMonth(year, monthIndex0, -2);
    return {
      dateFrom: formatYearMonthDay(start.year, start.monthIndex0, 1),
      dateTo: formatYearMonthDay(year, monthIndex0, lastDayOfMonth(year, monthIndex0)),
    };
  }

  if (period === "last_6_months") {
    const start = shiftMonth(year, monthIndex0, -5);
    return {
      dateFrom: formatYearMonthDay(start.year, start.monthIndex0, 1),
      dateTo: formatYearMonthDay(year, monthIndex0, lastDayOfMonth(year, monthIndex0)),
    };
  }

  // this_year
  return {
    dateFrom: `${year}-01-01`,
    dateTo: `${year}-12-31`,
  };
}

/**
 * Menghitung ringkasan keuangan (Total Income, Total Expenses, Net Income, Total Transaksi)
 * menggunakan aritmatika integer (minor units) agar bebas error floating-point.
 */
export function calculateFinancialSummary(
  transactions: Pick<TransactionWithCategory, "amount" | "type">[],
): FinancialSummary {
  let incomeMinor = 0;
  let expenseMinor = 0;

  for (const tx of transactions) {
    const minor = toMinorUnits(tx.amount);
    if (tx.type === "Income") {
      incomeMinor += minor;
    } else if (tx.type === "Expense") {
      expenseMinor += minor;
    }
  }

  const netMinor = incomeMinor - expenseMinor;

  return {
    totalIncome: fromMinorUnits(incomeMinor),
    totalExpenses: fromMinorUnits(expenseMinor),
    netIncome: fromMinorUnits(netMinor),
    transactionCount: transactions.length,
  };
}

/**
 * Menghitung distribusi pengeluaran berdasarkan kategori beserta persentasenya.
 */
export function calculateExpenseByCategory(
  transactions: TransactionWithCategory[],
): CategoryExpenseItem[] {
  const totalsByCat = new Map<
    string,
    { name: string; color: string; minor: number }
  >();
  let totalExpenseMinor = 0;

  for (const tx of transactions) {
    if (tx.type !== "Expense") continue;
    const minor = toMinorUnits(tx.amount);
    totalExpenseMinor += minor;

    const catId = tx.category_id;
    const existing = totalsByCat.get(catId);
    if (existing) {
      existing.minor += minor;
    } else {
      totalsByCat.set(catId, {
        name: tx.category?.name ?? "Tanpa Kategori",
        color: tx.category?.color ?? "#64748B",
        minor,
      });
    }
  }

  const items: CategoryExpenseItem[] = [];
  for (const [categoryId, entry] of totalsByCat.entries()) {
    const percentage =
      totalExpenseMinor > 0
        ? Math.round((entry.minor / totalExpenseMinor) * 1000) / 10
        : 0;
    items.push({
      categoryId,
      name: entry.name,
      color: entry.color,
      amount: fromMinorUnits(entry.minor),
      percentage,
    });
  }

  return items.sort((a, b) => b.amount - a.amount);
}

function formatMonthLabel(monthKey: string): string {
  const [yStr, mStr] = monthKey.split("-");
  const year = Number(yStr);
  const monthIndex0 = Number(mStr) - 1;
  const date = new Date(Date.UTC(year, monthIndex0, 1));
  return new Intl.DateTimeFormat("id-ID", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/**
 * Menghitung tren bulanan (Income, Expense, Net Income) terurut kronologis.
 */
export function calculateMonthlyTrend(
  transactions: Pick<TransactionWithCategory, "amount" | "type" | "date">[],
): MonthlyTrendItem[] {
  const buckets = new Map<string, { incomeMinor: number; expenseMinor: number }>();

  for (const tx of transactions) {
    if (!tx.date || tx.date.length < 7) continue;
    const monthKey = tx.date.slice(0, 7); // YYYY-MM
    const current = buckets.get(monthKey) ?? { incomeMinor: 0, expenseMinor: 0 };
    const minor = toMinorUnits(tx.amount);
    if (tx.type === "Income") {
      current.incomeMinor += minor;
    } else if (tx.type === "Expense") {
      current.expenseMinor += minor;
    }
    buckets.set(monthKey, current);
  }

  return Array.from(buckets.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([monthKey, bucket]) => ({
      monthKey,
      monthLabel: formatMonthLabel(monthKey),
      income: fromMinorUnits(bucket.incomeMinor),
      expense: fromMinorUnits(bucket.expenseMinor),
      netIncome: fromMinorUnits(bucket.incomeMinor - bucket.expenseMinor),
    }));
}
