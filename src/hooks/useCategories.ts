import { useCallback, useEffect, useState } from "react";
import { useWorkspace } from "@/hooks/useWorkspace";
import {
  createCategory,
  deleteCategorySafe,
  listCategoriesWithCount,
  updateCategory,
  type CreateCategoryPayload,
  type UpdateCategoryPayload,
} from "@/services/categoryService";
import type { CategoryWithCount } from "@/types";

export function useCategories() {
  const { workspace } = useWorkspace();
  const workspaceId = workspace?.id ?? null;

  const [categories, setCategories] = useState<CategoryWithCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    if (!workspaceId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await listCategoriesWithCount(workspaceId);
      setCategories(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memuat daftar kategori.",
      );
    } finally {
      setLoading(false);
    }
  }, [workspaceId]);

  useEffect(() => {
    void fetchCategories();
  }, [fetchCategories]);

  const addCategory = useCallback(
    async (payload: CreateCategoryPayload) => {
      if (!workspaceId) throw new Error("Workspace belum siap.");
      const created = await createCategory(workspaceId, payload);
      await fetchCategories();
      return created;
    },
    [workspaceId, fetchCategories],
  );

  const editCategory = useCallback(
    async (categoryId: string, payload: UpdateCategoryPayload) => {
      if (!workspaceId) throw new Error("Workspace belum siap.");
      const updated = await updateCategory(workspaceId, categoryId, payload);
      await fetchCategories();
      return updated;
    },
    [workspaceId, fetchCategories],
  );

  const removeCategory = useCallback(
    async (categoryId: string, replacementCategoryId?: string) => {
      if (!workspaceId) throw new Error("Workspace belum siap.");
      await deleteCategorySafe(workspaceId, categoryId, replacementCategoryId);
      await fetchCategories();
    },
    [workspaceId, fetchCategories],
  );

  return {
    categories,
    loading,
    error,
    refetch: fetchCategories,
    addCategory,
    editCategory,
    removeCategory,
  };
}
