import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/shared/Dialog";
import { Button } from "@/components/shared/Button";
import { getTodayJakartaDate } from "@/utils/formatters";
import {
  parsePositiveAmount,
  validateTransactionInput,
  type ValidationErrors,
} from "@/utils/validation";
import type {
  Category,
  TransactionType,
  TransactionWithCategory,
} from "@/types";
import type { UpsertTransactionPayload } from "@/services/transactionService";

interface TransactionFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingTransaction: TransactionWithCategory | null;
  categories: Category[];
  defaultType?: TransactionType;
  onSubmit: (payload: UpsertTransactionPayload) => Promise<void>;
}

export function TransactionFormDialog({
  open,
  onOpenChange,
  editingTransaction,
  categories,
  defaultType = "Expense",
  onSubmit,
}: TransactionFormDialogProps) {
  const [type, setType] = useState<TransactionType>(defaultType);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [date, setDate] = useState(getTodayJakartaDate());
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const filteredCategories = categories.filter((c) => c.type === type);

  useEffect(() => {
    if (open) {
      const initialType = editingTransaction?.type ?? defaultType;
      const matchingCats = categories.filter((c) => c.type === initialType);
      setType(initialType);
      setDescription(editingTransaction?.description ?? "");
      setAmount(
        editingTransaction ? String(editingTransaction.amount) : "",
      );
      setCategoryId(
        editingTransaction?.category_id ?? matchingCats[0]?.id ?? "",
      );
      setDate(editingTransaction?.date ?? getTodayJakartaDate());
      setNotes(editingTransaction?.notes ?? "");
      setErrors({});
    }
  }, [open, editingTransaction, defaultType, categories]);

  const handleTypeChange = (nextType: TransactionType) => {
    setType(nextType);
    const matching = categories.filter((c) => c.type === nextType);
    setCategoryId(matching[0]?.id ?? "");
    setErrors((prev) => ({ ...prev, type: "", category_id: "" }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateTransactionInput(
      {
        description,
        amount,
        type,
        category_id: categoryId,
        date,
        notes,
      },
      categories,
    );

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const parsedAmount = parsePositiveAmount(amount);
    if (parsedAmount === null) {
      setErrors({ amount: "Nominal harus lebih besar dari 0." });
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        description: description.trim(),
        amount: parsedAmount,
        type,
        category_id: categoryId,
        date,
        notes: notes.trim() || null,
      });
      onOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editingTransaction ? "Edit Transaksi" : "Tambah Transaksi"}
          </DialogTitle>
          <DialogDescription>
            Catat transaksi pemasukan atau pengeluaran bisnis Anda.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          <div>
            <span className="mb-1.5 block text-sm font-medium text-[#172B4D]">
              Tipe Transaksi
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleTypeChange("Income")}
                className={`h-10 rounded-md border text-sm font-semibold transition-colors ${
                  type === "Income"
                    ? "border-[#16A34A] bg-[#DCFCE7] text-[#16A34A]"
                    : "border-[#E2E8F0] bg-white text-[#64748B] hover:bg-[#F1F5F9]"
                }`}
              >
                Income
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange("Expense")}
                className={`h-10 rounded-md border text-sm font-semibold transition-colors ${
                  type === "Expense"
                    ? "border-[#DC2626] bg-[#FEE2E2] text-[#DC2626]"
                    : "border-[#E2E8F0] bg-white text-[#64748B] hover:bg-[#F1F5F9]"
                }`}
              >
                Expense
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="tx-description"
              className="mb-1.5 block text-sm font-medium text-[#172B4D]"
            >
              Deskripsi
            </label>
            <input
              id="tx-description"
              type="text"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setErrors((prev) => ({ ...prev, description: "" }));
              }}
              placeholder="Contoh: Penjualan Kopi Susu, Beli Bahan Baku"
              className="h-10 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-sm text-[#172B4D] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
            />
            {errors.description ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.description}</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="tx-amount"
                className="mb-1.5 block text-sm font-medium text-[#172B4D]"
              >
                Nominal
              </label>
              <input
                id="tx-amount"
                type="number"
                min="0.01"
                step="any"
                inputMode="decimal"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setErrors((prev) => ({ ...prev, amount: "" }));
                }}
                placeholder="150000"
                className="h-10 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-sm tabular-nums text-[#172B4D] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
              />
              {errors.amount ? (
                <p className="mt-1 text-xs text-[#DC2626]">{errors.amount}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="tx-date"
                className="mb-1.5 block text-sm font-medium text-[#172B4D]"
              >
                Tanggal
              </label>
              <input
                id="tx-date"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setErrors((prev) => ({ ...prev, date: "" }));
                }}
                className="h-10 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-sm text-[#172B4D] focus:border-[#2563EB] focus:outline-none"
              />
              {errors.date ? (
                <p className="mt-1 text-xs text-[#DC2626]">{errors.date}</p>
              ) : null}
            </div>
          </div>

          <div>
            <label
              htmlFor="tx-category"
              className="mb-1.5 block text-sm font-medium text-[#172B4D]"
            >
              Kategori
            </label>
            {filteredCategories.length === 0 ? (
              <div className="rounded-md border border-[#FDE68A] bg-[#FEF3C7] p-3 text-xs text-[#92400E]">
                Belum ada kategori {type}.{" "}
                <Link
                  to="/categories"
                  onClick={() => onOpenChange(false)}
                  className="font-semibold underline"
                >
                  Buat kategori di sini
                </Link>{" "}
                terlebih dahulu.
              </div>
            ) : (
              <select
                id="tx-category"
                value={categoryId}
                onChange={(e) => {
                  setCategoryId(e.target.value);
                  setErrors((prev) => ({ ...prev, category_id: "" }));
                }}
                className="h-10 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-sm text-[#172B4D] focus:border-[#2563EB] focus:outline-none"
              >
                <option value="">Pilih kategori...</option>
                {filteredCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            )}
            {errors.category_id ? (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.category_id}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="tx-notes"
              className="mb-1.5 block text-sm font-medium text-[#172B4D]"
            >
              Catatan <span className="text-xs text-[#94A3B8]">(Opsional)</span>
            </label>
            <textarea
              id="tx-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Catatan tambahan..."
              className="w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#172B4D] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={submitting || filteredCategories.length === 0}
            >
              {submitting ? "Menyimpan..." : "Simpan Transaksi"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
