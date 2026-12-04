import type { Category, TransactionType } from "@/types";

export interface CategoryFormInput {
  name: string;
  type: TransactionType;
  color: string;
}

export interface TransactionFormInput {
  description: string;
  amount: string | number;
  type: TransactionType;
  category_id: string;
  date: string;
  notes?: string;
}

export interface ValidationErrors {
  [field: string]: string;
}

const HEX_COLOR_REGEX = /^#[0-9A-Fa-f]{6}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function validateCategoryInput(
  input: CategoryFormInput,
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.name.trim()) {
    errors.name = "Nama kategori wajib diisi.";
  } else if (input.name.trim().length > 50) {
    errors.name = "Nama kategori maksimal 50 karakter.";
  }

  if (input.type !== "Income" && input.type !== "Expense") {
    errors.type = "Tipe kategori harus Income atau Expense.";
  }

  if (!HEX_COLOR_REGEX.test(input.color.trim())) {
    errors.color = "Warna harus menggunakan format hex yang valid (contoh: #2563EB).";
  }

  return errors;
}

export function parsePositiveAmount(raw: string | number): number | null {
  if (typeof raw === "number") {
    if (!Number.isFinite(raw) || raw <= 0) return null;
    return Math.round(raw * 100) / 100;
  }

  const normalized = raw.trim().replace(",", ".");
  if (!normalized) return null;
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return Math.round(parsed * 100) / 100;
}

export function validateTransactionInput(
  input: TransactionFormInput,
  categories: Category[],
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.description.trim()) {
    errors.description = "Deskripsi transaksi wajib diisi.";
  } else if (input.description.trim().length > 150) {
    errors.description = "Deskripsi maksimal 150 karakter.";
  }

  const parsedAmount = parsePositiveAmount(input.amount);
  if (parsedAmount === null) {
    errors.amount = "Nominal harus berupa angka lebih besar dari 0.";
  }

  if (input.type !== "Income" && input.type !== "Expense") {
    errors.type = "Tipe transaksi tidak valid.";
  }

  if (!input.category_id) {
    errors.category_id = "Kategori wajib dipilih.";
  } else {
    const matched = categories.find((c) => c.id === input.category_id);
    if (!matched) {
      errors.category_id = "Kategori tidak ditemukan.";
    } else if (matched.type !== input.type) {
      errors.category_id = `Kategori harus bertipe ${input.type}.`;
    }
  }

  if (!DATE_REGEX.test(input.date)) {
    errors.date = "Tanggal tidak valid.";
  } else {
    const [y, m, d] = input.date.split("-").map(Number);
    const check = new Date(Date.UTC(y, m - 1, d));
    if (
      check.getUTCFullYear() !== y ||
      check.getUTCMonth() !== m - 1 ||
      check.getUTCDate() !== d
    ) {
      errors.date = "Tanggal tidak valid.";
    }
  }

  return errors;
}
