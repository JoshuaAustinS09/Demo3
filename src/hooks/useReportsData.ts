import { useCallback, useEffect, useMemo, useState } from "react";
import { useWorkspace } from "@/hooks/useWorkspace";
import { listTransactionsForAnalytics } from "@/services/transactionService";
import {
  calculateExpenseByCategory,
  calculateFinancialSummary,
  calculateMonthlyTrend,
  getDateRangeForPeriod,
} from "@/utils/finance";
import type {
  ReportPeriod,
  TransactionType,
  TransactionWithCategory,
} from "@/types";

export function useReportsData() {
  const { workspace } = useWorkspace();
  const workspaceId = workspace?.id ?? null;

  const [period, setPeriod] = useState<ReportPeriod>("last_6_months");
  const [typeFilter, setTypeFilter] = useState<"All" | TransactionType>("All");
  const [rawTransactions, setRawTransactions] = useState<
    TransactionWithCategory[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReportData = useCallback(async () => {
    if (!workspaceId) return;
    setLoading(true);
    setError(null);
    try {
      const { dateFrom, dateTo } = getDateRangeForPeriod(period);
      const data = await listTransactionsForAnalytics(
        workspaceId,
        dateFrom,
        dateTo,
      );
      setRawTransactions(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memuat data laporan.",
      );
    } finally {
      setLoading(false);
    }
  }, [workspaceId, period]);

  useEffect(() => {
    void fetchReportData();
  }, [fetchReportData]);

  const filteredTransactions = useMemo(() => {
    if (typeFilter === "All") return rawTransactions;
    return rawTransactions.filter((tx) => tx.type === typeFilter);
  }, [rawTransactions, typeFilter]);

  const summary = useMemo(
    () => calculateFinancialSummary(filteredTransactions),
    [filteredTransactions],
  );

  const monthlyTrend = useMemo(
    () => calculateMonthlyTrend(filteredTransactions),
    [filteredTransactions],
  );

  const expenseByCategory = useMemo(
    () => calculateExpenseByCategory(filteredTransactions),
    [filteredTransactions],
  );

  const topExpenseCategory = expenseByCategory[0] ?? null;

  return {
    period,
    setPeriod,
    typeFilter,
    setTypeFilter,
    filteredTransactions,
    summary,
    monthlyTrend,
    expenseByCategory,
    topExpenseCategory,
    loading,
    error,
    refetch: fetchReportData,
  };
}
