import { useState } from "react";
import { ArrowLeftRight, Plus } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/shared/Button";
import { Skeleton } from "@/components/shared/Skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { ConfirmationDialog } from "@/components/shared/ConfirmationDialog";
import { TransactionFilters } from "@/components/transactions/TransactionFilters";
import { TransactionFormDialog } from "@/components/transactions/TransactionFormDialog";
import { TransactionTable } from "@/components/transactions/TransactionTable";
import { useWorkspace } from "@/hooks/useWorkspace";
import { useCategories } from "@/hooks/useCategories";
import { useTransactions } from "@/hooks/useTransactions";
import type { TransactionType, TransactionWithCategory } from "@/types";
import type { UpsertTransactionPayload } from "@/services/transactionService";

export function Transactions() {
  const { workspace } = useWorkspace();
  const { categories, refetch: refetchCategories } = useCategories();
  const {
    items,
    total,
    filters,
    loading,
    error,
    updateFilters,
    resetFilters,
    refetch,
    addTransaction,
    editTransaction,
    removeTransaction,
  } = useTransactions();

  const [formOpen, setFormOpen] = useState(false);
  const [defaultType, setDefaultType] = useState<TransactionType>("Expense");
  const [editingTx, setEditingTx] = useState<TransactionWithCategory | null>(
    null,
  );
  const [deletingTx, setDeletingTx] = useState<TransactionWithCategory | null>(
    null,
  );
  const [deleting, setDeleting] = useState(false);

  const openCreate = (type: TransactionType) => {
    setEditingTx(null);
    setDefaultType(type);
    setFormOpen(true);
  };

  const openEdit = (tx: TransactionWithCategory) => {
    setEditingTx(tx);
    setDefaultType(tx.type);
    setFormOpen(true);
  };

  const handleSave = async (payload: UpsertTransactionPayload) => {
    try {
      if (editingTx) {
        await editTransaction(editingTx.id, payload);
        toast.success("Transaksi berhasil diperbarui.");
      } else {
        await addTransaction(payload);
        toast.success("Transaksi berhasil ditambahkan.");
      }
      void refetchCategories();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Gagal menyimpan transaksi.",
      );
      throw err;
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTx) return;
    setDeleting(true);
    try {
      await removeTransaction(deletingTx.id);
      toast.success("Transaksi berhasil dihapus.");
      setDeletingTx(null);
      void refetchCategories();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Gagal menghapus transaksi.",
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleSortChange = (sortBy: "date" | "amount") => {
    if (filters.sortBy === sortBy) {
      updateFilters({
        sortOrder: filters.sortOrder === "desc" ? "asc" : "desc",
        page: 1,
      });
    } else {
      updateFilters({ sortBy, sortOrder: "desc", page: 1 });
    }
  };

  const hasFilters =
    filters.search !== "" ||
    filters.type !== "All" ||
    filters.categoryId !== "" ||
    filters.dateFrom !== "" ||
    filters.dateTo !== "";

  return (
    <div>
      <PageHeader
        title="Transactions"
        description="Kelola catatan pemasukan dan pengeluaran bisnis Anda."
        action={
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => openCreate("Income")}
            >
              <Plus className="h-4 w-4 text-[#16A34A]" />
              Pemasukan
            </Button>
            <Button type="button" onClick={() => openCreate("Expense")}>
              <Plus className="h-4 w-4" />
              Pengeluaran
            </Button>
          </div>
        }
      />

      <TransactionFilters
        filters={filters}
        categories={categories}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
      ) : error ? (
        <ErrorState description={error} onRetry={() => void refetch()} />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<ArrowLeftRight className="h-5 w-5" />}
          title={
            hasFilters
              ? "Tidak ada transaksi yang cocok"
              : "Belum ada transaksi"
          }
          description={
            hasFilters
              ? "Coba ubah kata kunci atau hapus filter yang sedang aktif."
              : "Mulai catat pemasukan atau pengeluaran pertama untuk bisnis Anda."
          }
          action={
            hasFilters ? (
              <Button type="button" variant="secondary" onClick={resetFilters}>
                Hapus Filter
              </Button>
            ) : (
              <Button type="button" onClick={() => openCreate("Expense")}>
                <Plus className="h-4 w-4" />
                Tambah Transaksi
              </Button>
            )
          }
        />
      ) : (
        <TransactionTable
          items={items}
          total={total}
          currency={workspace?.currency ?? "IDR"}
          filters={filters}
          onSortChange={handleSortChange}
          onPageChange={(page) => updateFilters({ page })}
          onEdit={openEdit}
          onDelete={setDeletingTx}
        />
      )}

      <TransactionFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        editingTransaction={editingTx}
        categories={categories}
        defaultType={defaultType}
        onSubmit={handleSave}
      />

      <ConfirmationDialog
        open={Boolean(deletingTx)}
        onOpenChange={(open) => {
          if (!open) setDeletingTx(null);
        }}
        title="Hapus Transaksi?"
        description={
          deletingTx
            ? `Transaksi "${deletingTx.description}" akan dihapus secara permanen dari laporan keuangan.`
            : ""
        }
        confirmLabel="Ya, Hapus"
        isLoading={deleting}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
}
