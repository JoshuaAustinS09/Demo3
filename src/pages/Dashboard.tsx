import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/shared/Button";
import { Skeleton } from "@/components/shared/Skeleton";
import { ErrorState } from "@/components/shared/ErrorState";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { IncomeExpenseChart } from "@/components/dashboard/IncomeExpenseChart";
import { ExpenseDistributionChart } from "@/components/dashboard/ExpenseDistributionChart";
import { MonthlyTrendChart } from "@/components/dashboard/MonthlyTrendChart";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { useWorkspace } from "@/hooks/useWorkspace";
import { useDashboardAnalytics } from "@/hooks/useDashboardAnalytics";
import { REPORT_PERIOD_OPTIONS } from "@/utils/finance";
import type { ReportPeriod } from "@/types";

export function Dashboard() {
  const { workspace } = useWorkspace();
  const currency = workspace?.currency ?? "IDR";
  const {
    period,
    setPeriod,
    summary,
    expenseByCategory,
    monthlyTrend,
    recentTransactions,
    loading,
    error,
    refetch,
  } = useDashboardAnalytics();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Ringkasan kondisi keuangan bisnis Anda secara menyeluruh."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Pilih periode laporan"
              value={period}
              onChange={(e) => setPeriod(e.target.value as ReportPeriod)}
              className="h-9 rounded-lg border border-[#2E3038] bg-[#1E1F24] px-3 text-sm font-medium text-[#F8FAFC] focus:border-[#7B78FF] focus:outline-none"
            >
              {REPORT_PERIOD_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <Button asChild size="md">
              <Link to="/transactions">
                <Plus className="h-4 w-4" />
                Catat Transaksi
              </Link>
            </Button>
          </div>
        }
      />

      {loading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Skeleton className="h-80 w-full" />
            <Skeleton className="h-80 w-full" />
          </div>
          <Skeleton className="h-80 w-full" />
        </div>
      ) : error ? (
        <ErrorState description={error} onRetry={() => void refetch()} />
      ) : (
        <>
          <SummaryCards summary={summary} currency={currency} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <IncomeExpenseChart summary={summary} currency={currency} />
            <ExpenseDistributionChart
              items={expenseByCategory}
              currency={currency}
            />
          </div>

          <MonthlyTrendChart items={monthlyTrend} currency={currency} />

          <RecentTransactions items={recentTransactions} currency={currency} />
        </>
      )}
    </div>
  );
}
