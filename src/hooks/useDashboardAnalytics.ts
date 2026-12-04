import { useCallback, useEffect, useMemo, useState } from "react";
import { useWorkspace } from "@/hooks/useWorkspace";
import { listTransactionsForAnalytics } from "@/services/transactionService";
import {
  calculateExpenseByCategory,
  calculateFinancialSummary,
  calculateMonthlyTrend,
  getDateRangeForPeriod,
} from "@/utils/finance";
import type { ReportPeriod, TransactionWithCategory } from "@/types";

export function useDashboardAnalytics() {
  const { workspace } = useWorkspace();
  const workspaceId = workspace?.id ?? null;

  const [period, setPeriod] = useState<ReportPeriod>(
    workspace?.default_report_period ?? "this_month",
  );
  const [transactions, setTransactions] = useState<TransactionWithCategory[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (workspace?.default_report_period) {
      setPeriod(workspace.default_report_period);
    }
  }, [workspace?.default_report_period]);

  const fetchAnalytics = useCallback(async () => {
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
      setTransactions(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal memuat ringkasan keuangan dashboard.",
      );
    } finally {
      setLoading(false);
    }
  }, [workspaceId, period]);

  useEffect(() => {
    void fetchAnalytics();
  }, [fetchAnalytics]);

  const summary = useMemo(
    () => calculateFinancialSummary(transactions),
    [transactions],
  );

  const expenseByCategory = useMemo(
    () => calculateExpenseByCategory(transactions),
    [transactions],
  );

  const monthlyTrend = useMemo(
    () => calculateMonthlyTrend(transactions),
    [transactions],
  );

  const recentTransactions = useMemo(
    () => transactions.slice(0, 6),
    [transactions],
  );

  return {
    period,
    setPeriod,
    summary,
    expenseByCategory,
    monthlyTrend,
    recentTransactions,
    loading,
    error,
    refetch: fetchAnalytics,
  };
}
