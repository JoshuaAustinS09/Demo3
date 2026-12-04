import { useCallback, useEffect, useState } from "react";
import { useWorkspace } from "@/hooks/useWorkspace";
import {
  createTransaction,
  deleteTransaction,
  listTransactions,
  updateTransaction,
  type UpsertTransactionPayload,
} from "@/services/transactionService";
import type {
  TransactionFiltersState,
  TransactionWithCategory,
} from "@/types";

export const DEFAULT_TRANSACTION_FILTERS: TransactionFiltersState = {
  search: "",
  type: "All",
  categoryId: "",
  dateFrom: "",
  dateTo: "",
  sortBy: "date",
  sortOrder: "desc",
  page: 1,
  pageSize: 10,
};

export function useTransactions() {
  const { workspace } = useWorkspace();
  const workspaceId = workspace?.id ?? null;

  const [filters, setFilters] = useState<TransactionFiltersState>(
    DEFAULT_TRANSACTION_FILTERS,
  );
  const [items, setItems] = useState<TransactionWithCategory[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    if (!workspaceId) return;
    setLoading(true);
    setError(null);
    try {
      const result = await listTransactions(workspaceId, filters);
      setItems(result.items);
      setTotal(result.total);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memuat daftar transaksi.",
      );
    } finally {
      setLoading(false);
    }
  }, [workspaceId, filters]);

  useEffect(() => {
    void fetchTransactions();
  }, [fetchTransactions]);

  const updateFilters = useCallback(
    (patch: Partial<TransactionFiltersState>) => {
      setFilters((prev) => ({
        ...prev,
        ...patch,
        page: patch.page !== undefined ? patch.page : 1,
      }));
    },
    [],
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_TRANSACTION_FILTERS);
  }, []);

  const addTransaction = useCallback(
    async (payload: UpsertTransactionPayload) => {
      if (!workspaceId) throw new Error("Workspace belum siap.");
      const created = await createTransaction(workspaceId, payload);
      await fetchTransactions();
      return created;
    },
    [workspaceId, fetchTransactions],
  );

  const editTransaction = useCallback(
    async (transactionId: string, payload: UpsertTransactionPayload) => {
      if (!workspaceId) throw new Error("Workspace belum siap.");
      const updated = await updateTransaction(
        workspaceId,
        transactionId,
        payload,
      );
      await fetchTransactions();
      return updated;
    },
    [workspaceId, fetchTransactions],
  );

  const removeTransaction = useCallback(
    async (transactionId: string) => {
      if (!workspaceId) throw new Error("Workspace belum siap.");
      await deleteTransaction(workspaceId, transactionId);
      await fetchTransactions();
    },
    [workspaceId, fetchTransactions],
  );

  return {
    items,
    total,
    filters,
    loading,
    error,
    updateFilters,
    resetFilters,
    refetch: fetchTransactions,
    addTransaction,
    editTransaction,
    removeTransaction,
  };
}
