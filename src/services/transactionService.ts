import { getSupabaseClient } from "@/lib/supabase";
import type {
  PaginatedResult,
  Transaction,
  TransactionFiltersState,
  TransactionType,
  TransactionWithCategory,
} from "@/types";

export interface UpsertTransactionPayload {
  description: string;
  amount: number;
  type: TransactionType;
  category_id: string;
  date: string;
  notes?: string | null;
}

export async function listTransactions(
  workspaceId: string,
  filters: TransactionFiltersState,
): Promise<PaginatedResult<TransactionWithCategory>> {
  const supabase = getSupabaseClient();

  let query = supabase
    .from("transactions")
    .select(
      "id, workspace_id, category_id, description, amount, type, date, notes, created_at, updated_at, category:categories(id, name, type, color)",
      { count: "exact" },
    )
    .eq("workspace_id", workspaceId);

  if (filters.type !== "All") {
    query = query.eq("type", filters.type);
  }

  if (filters.categoryId) {
    query = query.eq("category_id", filters.categoryId);
  }

  if (filters.dateFrom) {
    query = query.gte("date", filters.dateFrom);
  }

  if (filters.dateTo) {
    query = query.lte("date", filters.dateTo);
  }

  if (filters.search.trim()) {
    query = query.ilike("description", `%${filters.search.trim()}%`);
  }

  query = query
    .order(filters.sortBy, { ascending: filters.sortOrder === "asc" })
    .order("created_at", { ascending: false });

  const from = (filters.page - 1) * filters.pageSize;
  const to = from + filters.pageSize - 1;
  query = query.range(from, to);

  const { data, count, error } = await query;

  if (error) {
    throw new Error(`Gagal memuat transaksi: ${error.message}`);
  }

  const items = (data ?? []).map((row) => ({
    ...(row as unknown as Omit<TransactionWithCategory, "amount"> & {
      amount: number | string;
    }),
    amount: Number(row.amount),
  }));

  return {
    items,
    total: count ?? 0,
    page: filters.page,
    pageSize: filters.pageSize,
  };
}

export async function listTransactionsForAnalytics(
  workspaceId: string,
  dateFrom: string | null,
  dateTo: string | null,
): Promise<TransactionWithCategory[]> {
  const supabase = getSupabaseClient();

  let query = supabase
    .from("transactions")
    .select(
      "id, workspace_id, category_id, description, amount, type, date, notes, created_at, updated_at, category:categories(id, name, type, color)",
    )
    .eq("workspace_id", workspaceId)
    .order("date", { ascending: false })
    .order("created_at", { ascending: false });

  if (dateFrom) {
    query = query.gte("date", dateFrom);
  }
  if (dateTo) {
    query = query.lte("date", dateTo);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(`Gagal memuat data analitik transaksi: ${error.message}`);
  }

  return (data ?? []).map((row) => ({
    ...(row as unknown as Omit<TransactionWithCategory, "amount"> & {
      amount: number | string;
    }),
    amount: Number(row.amount),
  }));
}

export async function createTransaction(
  workspaceId: string,
  payload: UpsertTransactionPayload,
): Promise<Transaction> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("transactions")
    .insert({
      workspace_id: workspaceId,
      description: payload.description.trim(),
      amount: payload.amount,
      type: payload.type,
      category_id: payload.category_id,
      date: payload.date,
      notes: payload.notes?.trim() ? payload.notes.trim() : null,
    })
    .select("*")
    .single<Transaction>();

  if (error) {
    throw new Error(`Gagal menambahkan transaksi: ${error.message}`);
  }

  return {
    ...data,
    amount: Number(data.amount),
  };
}

export async function updateTransaction(
  workspaceId: string,
  transactionId: string,
  payload: UpsertTransactionPayload,
): Promise<Transaction> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("transactions")
    .update({
      description: payload.description.trim(),
      amount: payload.amount,
      type: payload.type,
      category_id: payload.category_id,
      date: payload.date,
      notes: payload.notes?.trim() ? payload.notes.trim() : null,
    })
    .eq("id", transactionId)
    .eq("workspace_id", workspaceId)
    .select("*")
    .single<Transaction>();

  if (error) {
    throw new Error(`Gagal memperbarui transaksi: ${error.message}`);
  }

  return {
    ...data,
    amount: Number(data.amount),
  };
}

export async function deleteTransaction(
  workspaceId: string,
  transactionId: string,
): Promise<void> {
  const supabase = getSupabaseClient();
  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", transactionId)
    .eq("workspace_id", workspaceId);

  if (error) {
    throw new Error(`Gagal menghapus transaksi: ${error.message}`);
  }
}
