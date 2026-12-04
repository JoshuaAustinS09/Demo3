import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/shared/Dialog";
import { Button } from "@/components/shared/Button";
import type { CategoryWithCount } from "@/types";

interface CategoryDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: CategoryWithCount | null;
  allCategories: CategoryWithCount[];
  onConfirmDelete: (
    categoryId: string,
    replacementCategoryId?: string,
  ) => Promise<void>;
}

export function CategoryDeleteDialog({
  open,
  onOpenChange,
  category,
  allCategories,
  onConfirmDelete,
}: CategoryDeleteDialogProps) {
  const [replacementId, setReplacementId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const sameTypeAlternatives = allCategories.filter(
    (c) => category && c.id !== category.id && c.type === category.type,
  );
  const isInUse = (category?.transaction_count ?? 0) > 0;
  const blockedNoAlternative = isInUse && sameTypeAlternatives.length === 0;

  useEffect(() => {
    if (open) {
      setReplacementId(sameTypeAlternatives[0]?.id ?? "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, category?.id]);

  if (!category) return null;

  const handleConfirm = async () => {
    setSubmitting(true);
    try {
      await onConfirmDelete(
        category.id,
        isInUse ? replacementId : undefined,
      );
      onOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hapus Kategori &ldquo;{category.name}&rdquo;?</DialogTitle>
          <DialogDescription>
            {isInUse
              ? `Kategori ini masih digunakan oleh ${category.transaction_count} transaksi. Pilih kategori ${category.type} pengganti agar data transaksi tetap aman.`
              : "Kategori ini belum memiliki transaksi dan dapat langsung dihapus."}
          </DialogDescription>
        </DialogHeader>

        {isInUse ? (
          blockedNoAlternative ? (
            <div className="rounded-lg border border-[#F59E0B]/30 bg-[#F59E0B]/15 p-3 text-xs text-[#F59E0B]">
              Tidak ada kategori {category.type} lain yang tersedia sebagai pengganti. Buat kategori {category.type} baru terlebih dahulu sebelum menghapus kategori ini.
            </div>
          ) : (
            <div>
              <label
                htmlFor="replacement-category"
                className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
              >
                Pindahkan {category.transaction_count} transaksi ke:
              </label>
              <select
                id="replacement-category"
                value={replacementId}
                onChange={(e) => setReplacementId(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#2E3038] bg-[#262830] px-3 text-sm text-[#F8FAFC] focus:border-[#7B78FF] focus:outline-none"
              >
                {sameTypeAlternatives.map((alt) => (
                  <option key={alt.id} value={alt.id}>
                    {alt.name} ({alt.transaction_count} transaksi)
                  </option>
                ))}
              </select>
            </div>
          )
        ) : null}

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
            type="button"
            variant="destructive"
            disabled={submitting || blockedNoAlternative || (isInUse && !replacementId)}
            onClick={() => void handleConfirm()}
          >
            {submitting ? "Menghapus..." : "Ya, Hapus Kategori"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
