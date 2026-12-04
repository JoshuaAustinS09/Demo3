import { formatDate } from "@/utils/formatters";
import type { TransactionWithCategory } from "@/types";

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  // Cegah CSV formula injection pada aplikasi spreadsheet
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function buildTransactionsCsv(
  transactions: TransactionWithCategory[],
  currency: string,
): string {
  const headers = [
    "Tanggal",
    "Deskripsi",
    "Kategori",
    "Tipe",
    "Nominal",
    "Mata Uang",
    "Catatan",
  ];

  const rows = transactions.map((tx) => [
    escapeCsvCell(formatDate(tx.date)),
    escapeCsvCell(tx.description),
    escapeCsvCell(tx.category?.name ?? "-"),
    escapeCsvCell(tx.type),
    escapeCsvCell(tx.amount),
    escapeCsvCell(currency),
    escapeCsvCell(tx.notes ?? ""),
  ]);

  const lines = [headers.join(","), ...rows.map((r) => r.join(","))];
  // UTF-8 BOM agar karakter terbaca rapi saat dibuka di Microsoft Excel
  return `\uFEFF${lines.join("\r\n")}`;
}

export function downloadCsvFile(filename: string, csvContent: string): void {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
