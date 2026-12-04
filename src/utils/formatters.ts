import { SYSTEM_DEFAULTS } from "@/lib/constants";

/**
 * Memformat nominal uang sesuai locale id-ID dan mata uang workspace.
 * Menggunakan Math.round pada unit terkecil/currency display agar konsisten.
 */
export function formatCurrency(
  amount: number,
  currency: string = SYSTEM_DEFAULTS.CURRENCY,
): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  try {
    return new Intl.NumberFormat(SYSTEM_DEFAULTS.LOCALE, {
      style: "currency",
      currency,
      minimumFractionDigits: currency === "IDR" ? 0 : 2,
      maximumFractionDigits: currency === "IDR" ? 0 : 2,
    }).format(safeAmount);
  } catch {
    return new Intl.NumberFormat(SYSTEM_DEFAULTS.LOCALE, {
      style: "currency",
      currency: SYSTEM_DEFAULTS.CURRENCY,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(safeAmount);
  }
}

/**
 * Memformat string tanggal YYYY-MM-DD menjadi DD MMM YYYY tanpa pergeseran zona waktu.
 */
export function formatDate(dateStr: string): string {
  if (!dateStr) return "-";
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr);
  if (!match) return dateStr;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const utcDate = new Date(Date.UTC(year, month, day));

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(utcDate);
}

/**
 * Mengambil tanggal hari ini dalam format YYYY-MM-DD sesuai zona waktu Asia/Jakarta.
 */
export function getTodayJakartaDate(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: SYSTEM_DEFAULTS.TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}
