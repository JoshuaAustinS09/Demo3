import { useEffect, useState, type FormEvent } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/shared/Dialog";
import { Button } from "@/components/shared/Button";
import {
  validateCategoryInput,
  type ValidationErrors,
} from "@/utils/validation";
import type { CategoryWithCount, TransactionType } from "@/types";

const PRESET_COLORS = [
  "#7B78FF",
  "#22C55E",
  "#F48C64",
  "#F5C451",
  "#EF4444",
  "#06B6D4",
  "#EC4899",
  "#6B7280",
];

interface CategoryFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingCategory: CategoryWithCount | null;
  defaultType?: TransactionType;
  onSubmit: (values: {
    name: string;
    type: TransactionType;
    color: string;
  }) => Promise<void>;
}

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-[#2E3038] bg-[#262830] px-3 text-sm text-[#F8FAFC] placeholder:text-[#6B7280] focus:border-[#7B78FF] focus:outline-none";

export function CategoryFormDialog({
  open,
  onOpenChange,
  editingCategory,
  defaultType = "Expense",
  onSubmit,
}: CategoryFormDialogProps) {
  const [name, setName] = useState("");
  const [type, setType] = useState<TransactionType>(defaultType);
  const [color, setColor] = useState(PRESET_COLORS[0]);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const hasTransactions = (editingCategory?.transaction_count ?? 0) > 0;

  useEffect(() => {
    if (open) {
      setName(editingCategory?.name ?? "");
      setType(editingCategory?.type ?? defaultType);
      setColor(editingCategory?.color ?? PRESET_COLORS[0]);
      setErrors({});
    }
  }, [open, editingCategory, defaultType]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateCategoryInput({ name, type, color });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({ name: name.trim(), type, color: color.trim() });
      onOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {editingCategory ? "Edit Kategori" : "Tambah Kategori"}
          </DialogTitle>
          <DialogDescription>
            {editingCategory
              ? "Perbarui nama, tipe, atau warna penanda kategori."
              : "Buat kategori pemasukan atau pengeluaran baru."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          <div>
            <label
              htmlFor="cat-name"
              className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
            >
              Nama Kategori
            </label>
            <input
              id="cat-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: "" }));
              }}
              placeholder="Contoh: Penjualan Produk, Bahan Baku"
              className={INPUT_CLASS}
            />
            {errors.name ? (
              <p className="mt-1 text-xs text-[#EF4444]">{errors.name}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="cat-type"
              className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
            >
              Tipe Kategori
            </label>
            <select
              id="cat-type"
              value={type}
              disabled={hasTransactions}
              onChange={(e) => setType(e.target.value as TransactionType)}
              className={`${INPUT_CLASS} disabled:opacity-50`}
            >
              <option value="Income">Income (Pemasukan)</option>
              <option value="Expense">Expense (Pengeluaran)</option>
            </select>
            {hasTransactions ? (
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Tipe tidak dapat diubah karena sudah digunakan oleh{" "}
                {editingCategory?.transaction_count} transaksi.
              </p>
            ) : null}
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium text-[#F8FAFC]">
              Warna Kategori
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {PRESET_COLORS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setColor(preset);
                    setErrors((prev) => ({ ...prev, color: "" }));
                  }}
                  aria-label={`Pilih warna ${preset}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 transition-transform hover:scale-105"
                  style={{
                    backgroundColor: preset,
                    borderColor:
                      color.toLowerCase() === preset.toLowerCase()
                        ? "#F8FAFC"
                        : "transparent",
                  }}
                />
              ))}
              <input
                type="color"
                aria-label="Pilih warna kustom"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-8 w-10 cursor-pointer rounded border border-[#2E3038] bg-[#262830] p-0.5"
              />
            </div>
            {errors.color ? (
              <p className="mt-1 text-xs text-[#EF4444]">{errors.color}</p>
            ) : null}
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
            <Button type="submit" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Simpan Kategori"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
