import { useState } from "react";
import { Pencil, Plus, Tags, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/shared/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { Skeleton } from "@/components/shared/Skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { CategoryFormDialog } from "@/components/categories/CategoryFormDialog";
import { CategoryDeleteDialog } from "@/components/categories/CategoryDeleteDialog";
import { useCategories } from "@/hooks/useCategories";
import type { CategoryWithCount, TransactionType } from "@/types";

export function Categories() {
  const {
    categories,
    loading,
    error,
    refetch,
    addCategory,
    editCategory,
    removeCategory,
  } = useCategories();

  const [formOpen, setFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<CategoryWithCount | null>(null);
  const [defaultType, setDefaultType] = useState<TransactionType>("Expense");
  const [deletingCategory, setDeletingCategory] =
    useState<CategoryWithCount | null>(null);

  const incomeCategories = categories.filter((c) => c.type === "Income");
  const expenseCategories = categories.filter((c) => c.type === "Expense");

  const openCreate = (type: TransactionType) => {
    setEditingCategory(null);
    setDefaultType(type);
    setFormOpen(true);
  };

  const openEdit = (category: CategoryWithCount) => {
    setEditingCategory(category);
    setDefaultType(category.type);
    setFormOpen(true);
  };

  const handleSave = async (values: {
    name: string;
    type: TransactionType;
    color: string;
  }) => {
    try {
      if (editingCategory) {
        await editCategory(editingCategory.id, values);
        toast.success("Kategori berhasil diperbarui.");
      } else {
        await addCategory(values);
        toast.success("Kategori berhasil ditambahkan.");
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Gagal menyimpan kategori.",
      );
      throw err;
    }
  };

  const handleDelete = async (
    categoryId: string,
    replacementCategoryId?: string,
  ) => {
    try {
      await removeCategory(categoryId, replacementCategoryId);
      toast.success("Kategori berhasil dihapus.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Gagal menghapus kategori.",
      );
      throw err;
    }
  };

  const renderGroup = (
    title: string,
    type: TransactionType,
    items: CategoryWithCount[],
  ) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b border-[#2E3038] pb-4">
        <div className="flex items-center gap-2">
          <CardTitle>{title}</CardTitle>
          <Badge variant={type === "Income" ? "income" : "expense"}>
            {items.length}
          </Badge>
        </div>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => openCreate(type)}
        >
          <Plus className="h-4 w-4" />
          Tambah
        </Button>
      </CardHeader>
      <CardContent className="pt-4">
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#9CA3AF]">
            Belum ada kategori {type}.
          </p>
        ) : (
          <ul className="divide-y divide-[#2E3038]">
            {items.map((cat) => (
              <li
                key={cat.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full"
                    style={{ backgroundColor: cat.color }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#F8FAFC]">
                      {cat.name}
                    </p>
                    <p className="text-xs tabular-nums text-[#6B7280]">
                      {cat.transaction_count} transaksi
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label={`Edit ${cat.name}`}
                    onClick={() => openEdit(cat)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label={`Hapus ${cat.name}`}
                    className="text-[#EF4444] hover:bg-[#EF4444]/15 hover:text-[#EF4444]"
                    onClick={() => setDeletingCategory(cat)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div>
      <PageHeader
        title="Categories"
        description="Atur kategori pemasukan dan pengeluaran beserta warna penandanya."
        action={
          <Button type="button" onClick={() => openCreate("Expense")}>
            <Plus className="h-4 w-4" />
            Tambah Kategori
          </Button>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      ) : error ? (
        <ErrorState description={error} onRetry={() => void refetch()} />
      ) : categories.length === 0 ? (
        <EmptyState
          icon={<Tags className="h-5 w-5" />}
          title="Belum ada kategori"
          description="Buat kategori pemasukan dan pengeluaran untuk mulai mencatat transaksi bisnis Anda."
          action={
            <Button type="button" onClick={() => openCreate("Expense")}>
              <Plus className="h-4 w-4" />
              Buat Kategori Pertama
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {renderGroup("Kategori Pemasukan (Income)", "Income", incomeCategories)}
          {renderGroup("Kategori Pengeluaran (Expense)", "Expense", expenseCategories)}
        </div>
      )}

      <CategoryFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        editingCategory={editingCategory}
        defaultType={defaultType}
        onSubmit={handleSave}
      />

      <CategoryDeleteDialog
        open={Boolean(deletingCategory)}
        onOpenChange={(open) => {
          if (!open) setDeletingCategory(null);
        }}
        category={deletingCategory}
        allCategories={categories}
        onConfirmDelete={handleDelete}
      />
    </div>
  );
}
