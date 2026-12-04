import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shared/Card";
import { formatCurrency } from "@/utils/formatters";
import type { MonthlyTrendItem } from "@/utils/finance";

interface MonthlySummaryTableProps {
  items: MonthlyTrendItem[];
  currency: string;
}

export function MonthlySummaryTable({
  items,
  currency,
}: MonthlySummaryTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ringkasan Keuangan Bulanan</CardTitle>
        <CardDescription>
          Rincian pemasukan, pengeluaran, dan net income per bulan.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#64748B]">
            Belum ada data bulanan pada filter yang dipilih.
          </p>
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="space-y-3 md:hidden">
              {items.map((row) => (
                <div
                  key={row.monthKey}
                  className="rounded-md border border-[#E2E8F0] p-3 text-sm"
                >
                  <p className="font-display font-semibold text-[#172B4D]">
                    {row.monthLabel}
                  </p>
                  <div className="mt-2 space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Pemasukan</span>
                      <span className="font-medium tabular-nums text-[#16A34A]">
                        {formatCurrency(row.income, currency)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">Pengeluaran</span>
                      <span className="font-medium tabular-nums text-[#DC2626]">
                        {formatCurrency(row.expense, currency)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#E2E8F0] pt-1">
                      <span className="font-medium text-[#334155]">
                        Net Income
                      </span>
                      <span
                        className={`font-semibold tabular-nums ${
                          row.netIncome >= 0
                            ? "text-[#16A34A]"
                            : "text-[#DC2626]"
                        }`}
                      >
                        {formatCurrency(row.netIncome, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop / Tablet Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F1F5F9] text-xs font-medium uppercase tracking-wider text-[#64748B]">
                    <th className="px-4 py-2.5">Bulan</th>
                    <th className="px-4 py-2.5 text-right">Pemasukan</th>
                    <th className="px-4 py-2.5 text-right">Pengeluaran</th>
                    <th className="px-4 py-2.5 text-right">Net Income</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {items.map((row) => (
                    <tr key={row.monthKey} className="hover:bg-[#F8FAFC]">
                      <td className="px-4 py-2.5 font-medium text-[#172B4D]">
                        {row.monthLabel}
                      </td>
                      <td className="px-4 py-2.5 text-right font-medium tabular-nums text-[#16A34A]">
                        {formatCurrency(row.income, currency)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-medium tabular-nums text-[#DC2626]">
                        {formatCurrency(row.expense, currency)}
                      </td>
                      <td
                        className={`px-4 py-2.5 text-right font-semibold tabular-nums ${
                          row.netIncome >= 0
                            ? "text-[#16A34A]"
                            : "text-[#DC2626]"
                        }`}
                      >
                        {formatCurrency(row.netIncome, currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
