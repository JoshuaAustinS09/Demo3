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
      ? "text-[#16A34A]"
      : summary.netIncome < 0
        ? "text-[#DC2626]"
        : "text-[#172B4D]";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-[#64748B]">
            Total Pemasukan
          </CardTitle>
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#DCFCE7] text-[#16A34A]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </CardHeader>
        <CardContent>
          <p className="font-display text-2xl font-bold tabular-nums text-[#16A34A]">
            {formatCurrency(summary.totalIncome, currency)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-[#64748B]">
            Total Pengeluaran
          </CardTitle>
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#FEE2E2] text-[#DC2626]">
            <ArrowDownRight className="h-4 w-4" />
          </span>
        </CardHeader>
        <CardContent>
          <p className="font-display text-2xl font-bold tabular-nums text-[#DC2626]">
            {formatCurrency(summary.totalExpenses, currency)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-[#64748B]">
            Net Income
          </CardTitle>
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#DBEAFE] text-[#2563EB]">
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
          <CardTitle className="text-sm font-medium text-[#64748B]">
            Total Transaksi
          </CardTitle>
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F1F5F9] text-[#334155]">
            <Receipt className="h-4 w-4" />
          </span>
        </CardHeader>
        <CardContent>
          <p className="font-display text-2xl font-bold tabular-nums text-[#172B4D]">
            {summary.transactionCount}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
