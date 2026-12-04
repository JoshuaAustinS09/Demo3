import { getSupabaseClient } from "@/lib/supabase";
import type { Category, CategoryWithCount, TransactionType } from "@/types";

export interface CreateCategoryPayload {
  name: string;
  type: TransactionType;
  color: string;
}

export interface UpdateCategoryPayload {
  name: string;
  type: TransactionType;
  color: string;
}

export async function listCategoriesWithCount(
  workspaceId: string,
): Promise<CategoryWithCount[]> {
  const supabase = getSupabaseClient();

  const [categoriesRes, txRes] = await Promise.all([
    supabase
      .from("categories")
      .select("*")
      .eq("workspace_id", workspaceId)
      .order("type", { ascending: true })
      .order("name", { ascending: true }),
    supabase
      .from("transactions")
      .select("category_id")
      .eq("workspace_id", workspaceId),
  ]);

  if (categoriesRes.error) {
    throw new Error(`Gagal memuat kategori: ${categoriesRes.error.message}`);
  }
  if (txRes.error) {
    throw new Error(
      `Gagal menghitung transaksi kategori: ${txRes.error.message}`,
    );
  }

  const counts = new Map<string, number>();
  for (const row of txRes.data ?? []) {
    const id = row.category_id as string;
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }

  return (categoriesRes.data as Category[]).map((cat) => ({
    ...cat,
    transaction_count: counts.get(cat.id) ?? 0,
  }));
}

export async function createCategory(
  workspaceId: string,
  payload: CreateCategoryPayload,
): Promise<Category> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("categories")
    .insert({
      workspace_id: workspaceId,
      name: payload.name.trim(),
      type: payload.type,
      color: payload.color.trim(),
    })
    .select("*")
    .single<Category>();

  if (error) {
    if (error.code === "23505") {
      throw new Error("Kategori dengan nama dan tipe yang sama sudah ada.");
    }
    throw new Error(`Gagal menambahkan kategori: ${error.message}`);
  }

  return data;
}

export async function updateCategory(
  workspaceId: string,
  categoryId: string,
  payload: UpdateCategoryPayload,
): Promise<Category> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("categories")
    .update({
      name: payload.name.trim(),
      type: payload.type,
      color: payload.color.trim(),
    })
    .eq("id", categoryId)
    .eq("workspace_id", workspaceId)
    .select("*")
    .single<Category>();

  if (error) {
    if (error.code === "23505") {
      throw new Error("Kategori dengan nama dan tipe yang sama sudah ada.");
    }
    throw new Error(`Gagal memperbarui kategori: ${error.message}`);
  }

  return data;
}

/**
 * Menghapus kategori secara aman.
 * Jika masih dipakai transaksi, memindahkan transaksi ke replacementCategoryId terlebih dahulu.
 */
export async function deleteCategorySafe(
  workspaceId: string,
  categoryId: string,
  replacementCategoryId?: string,
): Promise<void> {
  const supabase = getSupabaseClient();

  const { count, error: countError } = await supabase
    .from("transactions")
    .select("id", { count: "exact", head: true })
    .eq("workspace_id", workspaceId)
    .eq("category_id", categoryId);

  if (countError) {
    throw new Error(`Gagal memeriksa penggunaan kategori: ${countError.message}`);
  }

  if ((count ?? 0) > 0) {
    if (!replacementCategoryId || replacementCategoryId === categoryId) {
      throw new Error(
        "Kategori masih digunakan oleh transaksi. Pilih kategori pengganti yang sesuai terlebih dahulu.",
      );
    }

    const { error: moveError } = await supabase
      .from("transactions")
      .update({ category_id: replacementCategoryId })
      .eq("workspace_id", workspaceId)
      .eq("category_id", categoryId);

    if (moveError) {
      throw new Error(
        `Gagal memindahkan transaksi ke kategori pengganti: ${moveError.message}`,
      );
    }
  }

  const { error: deleteError } = await supabase
    .from("categories")
    .delete()
    .eq("id", categoryId)
    .eq("workspace_id", workspaceId);

  if (deleteError) {
    throw new Error(`Gagal menghapus kategori: ${deleteError.message}`);
  }
}
