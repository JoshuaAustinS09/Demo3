import {
  ArrowDownRight,
  ArrowUpRight,
  Receipt,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/Card";
import { formatCurrency } from "@/utils/formatters";
import type { FinancialSummary } from "@/utils/finance";

interface SummaryCardsProps {
  summary: FinancialSummary;
  currency: string;
}

export function SummaryCards({ summary, currency }: SummaryCardsProps) {
  const netColor =
    summary.netIncome > 0
      ? "text-[#22C55E]"
      : summary.netIncome < 0
        ? "text-[#EF4444]"
        : "text-[#F8FAFC]";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Calm Highlighted Primary KPI Card */}
      <Card className="border-[#7B78FF]/35 bg-[#232530]">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-[#9CA3AF]">
            Total Pemasukan
          </CardTitle>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#22C55E]/15 text-[#22C55E]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </CardHeader>
        <CardContent>
          <p className="font-display text-2xl font-bold tabular-nums text-[#22C55E]">
            {formatCurrency(summary.totalIncome, currency)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-[#9CA3AF]">
            Total Pengeluaran
          </CardTitle>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EF4444]/15 text-[#EF4444]">
            <ArrowDownRight className="h-4 w-4" />
          </span>
        </CardHeader>
        <CardContent>
          <p className="font-display text-2xl font-bold tabular-nums text-[#EF4444]">
            {formatCurrency(summary.totalExpenses, currency)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-[#9CA3AF]">
            Net Income
          </CardTitle>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#22C55E]/15 text-[#22C55E]">
            <TrendingUp className="h-4 w-4" />
          </span>
        </CardHeader>
        <CardContent>
          <p className={`font-display text-2xl font-bold tabular-nums ${netColor}`}>
            {formatCurrency(summary.netIncome, currency)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-[#9CA3AF]">
            Total Transaksi
          </CardTitle>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F48C64]/15 text-[#F48C64]">
            <Receipt className="h-4 w-4" />
          </span>
        </CardHeader>
        <CardContent>
          <p className="font-display text-2xl font-bold tabular-nums text-[#F8FAFC]">
            {summary.transactionCount}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
