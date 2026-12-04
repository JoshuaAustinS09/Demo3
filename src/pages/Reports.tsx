import { Download } from "lucide-react";
import { toast } from "sonner";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/shared/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shared/Card";
import { Skeleton } from "@/components/shared/Skeleton";
import { ErrorState } from "@/components/shared/ErrorState";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { MonthlyTrendChart } from "@/components/dashboard/MonthlyTrendChart";
import { MonthlySummaryTable } from "@/components/reports/MonthlySummaryTable";
import { CategoryExpenseAnalysis } from "@/components/reports/CategoryExpenseAnalysis";
import { useWorkspace } from "@/hooks/useWorkspace";
import { useReportsData } from "@/hooks/useReportsData";
import { REPORT_PERIOD_OPTIONS } from "@/utils/finance";
import { formatCurrency, getTodayJakartaDate } from "@/utils/formatters";
import { buildTransactionsCsv, downloadCsvFile } from "@/utils/csvExport";
import type { ReportPeriod, TransactionType } from "@/types";

export function Reports() {
  const { workspace } = useWorkspace();
  const currency = workspace?.currency ?? "IDR";
  const {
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
    refetch,
  } = useReportsData();

  const handleExportCsv = () => {
    if (filteredTransactions.length === 0) {
      toast.info("Tidak ada data transaksi untuk diekspor pada filter ini.");
      return;
    }

    const csv = buildTransactionsCsv(filteredTransactions, currency);
    const filename = `finora-laporan-${getTodayJakartaDate()}.csv`;
    downloadCsvFile(filename, csv);
    toast.success(`Berhasil mengekspor ${filteredTransactions.length} transaksi ke CSV.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Laporan keuangan bulanan, perbandingan antarperiode, analisis kategori, dan ekspor CSV."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter periode laporan"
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

            <select
              aria-label="Filter tipe laporan"
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as "All" | TransactionType)
              }
              className="h-9 rounded-lg border border-[#2E3038] bg-[#1E1F24] px-3 text-sm font-medium text-[#F8FAFC] focus:border-[#7B78FF] focus:outline-none"
            >
              <option value="All">Semua Tipe</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>

            <Button
              type="button"
              onClick={handleExportCsv}
              disabled={loading || filteredTransactions.length === 0}
            >
              <Download className="h-4 w-4" />
              Export CSV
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
          <Skeleton className="h-72 w-full" />
          <Skeleton className="h-72 w-full" />
        </div>
      ) : error ? (
        <ErrorState description={error} onRetry={() => void refetch()} />
      ) : (
        <>
          <SummaryCards summary={summary} currency={currency} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Perbandingan Antarbulan</CardTitle>
                <CardDescription>
                  Perbandingan pemasukan dan pengeluaran per bulan pada periode terpilih.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {monthlyTrend.length === 0 ? (
                  <div className="flex h-64 items-center justify-center text-sm text-[#9CA3AF]">
                    Belum ada data perbandingan pada filter ini.
                  </div>
                ) : (
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={monthlyTrend}
                        margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#2E3038" />
                        <XAxis
                          dataKey="monthLabel"
                          tick={{ fill: "#9CA3AF", fontSize: 12 }}
                          axisLine={{ stroke: "#2E3038" }}
                        />
                        <YAxis
                          tick={{ fill: "#6B7280", fontSize: 11 }}
                          axisLine={{ stroke: "#2E3038" }}
                          width={72}
                          tickFormatter={(v: number) =>
                            new Intl.NumberFormat("id-ID", {
                              notation: "compact",
                              compactDisplay: "short",
                            }).format(v)
                          }
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(255,255,255,0.04)" }}
                          formatter={(value, name) => [
                            formatCurrency(Number(value ?? 0), currency),
                            String(name),
                          ]}
                          contentStyle={{
                            backgroundColor: "#1E1F24",
                            borderRadius: "10px",
                            borderColor: "#2E3038",
                            color: "#F8FAFC",
                            fontSize: "12px",
                          }}
                          labelStyle={{ color: "#9CA3AF", marginBottom: "4px" }}
                          itemStyle={{ color: "#F8FAFC" }}
                        />
                        <Legend wrapperStyle={{ fontSize: "12px", color: "#9CA3AF" }} />
                        <Bar
                          dataKey="income"
                          name="Pemasukan"
                          fill="#7B78FF"
                          radius={[6, 6, 0, 0]}
                        />
                        <Bar
                          dataKey="expense"
                          name="Pengeluaran"
                          fill="#F48C64"
                          radius={[6, 6, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>

            <MonthlyTrendChart items={monthlyTrend} currency={currency} />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <MonthlySummaryTable items={monthlyTrend} currency={currency} />
            <CategoryExpenseAnalysis
              items={expenseByCategory}
              topCategory={topExpenseCategory}
              currency={currency}
            />
          </div>
        </>
      )}
    </div>
  );
}
