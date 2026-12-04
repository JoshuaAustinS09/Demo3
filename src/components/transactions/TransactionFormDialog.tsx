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

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-[#2E3038] bg-[#262830] px-3 text-sm text-[#F8FAFC] placeholder:text-[#6B7280] focus:border-[#7B78FF] focus:outline-none";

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
            <span className="mb-1.5 block text-sm font-medium text-[#F8FAFC]">
              Tipe Transaksi
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleTypeChange("Income")}
                className={`h-10 rounded-lg border text-sm font-semibold transition-colors ${
                  type === "Income"
                    ? "border-[#22C55E] bg-[#22C55E]/15 text-[#22C55E]"
                    : "border-[#2E3038] bg-[#262830] text-[#9CA3AF] hover:bg-[#2E3038]"
                }`}
              >
                Income
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange("Expense")}
                className={`h-10 rounded-lg border text-sm font-semibold transition-colors ${
                  type === "Expense"
                    ? "border-[#EF4444] bg-[#EF4444]/15 text-[#EF4444]"
                    : "border-[#2E3038] bg-[#262830] text-[#9CA3AF] hover:bg-[#2E3038]"
                }`}
              >
                Expense
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="tx-description"
              className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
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
              className={INPUT_CLASS}
            />
            {errors.description ? (
              <p className="mt-1 text-xs text-[#EF4444]">{errors.description}</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="tx-amount"
                className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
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
                className={`${INPUT_CLASS} tabular-nums`}
              />
              {errors.amount ? (
                <p className="mt-1 text-xs text-[#EF4444]">{errors.amount}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="tx-date"
                className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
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
                className={INPUT_CLASS}
              />
              {errors.date ? (
                <p className="mt-1 text-xs text-[#EF4444]">{errors.date}</p>
              ) : null}
            </div>
          </div>

          <div>
            <label
              htmlFor="tx-category"
              className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
            >
              Kategori
            </label>
            {filteredCategories.length === 0 ? (
              <div className="rounded-lg border border-[#F59E0B]/30 bg-[#F59E0B]/15 p-3 text-xs text-[#F59E0B]">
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
                className={INPUT_CLASS}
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
              <p className="mt-1 text-xs text-[#EF4444]">{errors.category_id}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="tx-notes"
              className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
            >
              Catatan <span className="text-xs text-[#6B7280]">(Opsional)</span>
            </label>
            <textarea
              id="tx-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Catatan tambahan..."
              className="w-full rounded-lg border border-[#2E3038] bg-[#262830] px-3 py-2 text-sm text-[#F8FAFC] placeholder:text-[#6B7280] focus:border-[#7B78FF] focus:outline-none"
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
