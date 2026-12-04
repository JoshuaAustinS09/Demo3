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
          <p className="py-6 text-center text-sm text-[#9CA3AF]">
            Belum ada data bulanan pada filter yang dipilih.
          </p>
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="space-y-3 md:hidden">
              {items.map((row) => (
                <div
                  key={row.monthKey}
                  className="rounded-lg border border-[#2E3038] bg-[#262830]/50 p-3 text-sm"
                >
                  <p className="font-display font-semibold text-[#F8FAFC]">
                    {row.monthLabel}
                  </p>
                  <div className="mt-2 space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#9CA3AF]">Pemasukan</span>
                      <span className="font-medium tabular-nums text-[#22C55E]">
                        {formatCurrency(row.income, currency)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9CA3AF]">Pengeluaran</span>
                      <span className="font-medium tabular-nums text-[#EF4444]">
                        {formatCurrency(row.expense, currency)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#2E3038] pt-1">
                      <span className="font-medium text-[#F8FAFC]">
                        Net Income
                      </span>
                      <span
                        className={`font-semibold tabular-nums ${
                          row.netIncome >= 0
                            ? "text-[#22C55E]"
                            : "text-[#EF4444]"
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
                  <tr className="border-b border-[#2E3038] bg-[#262830] text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                    <th className="px-4 py-2.5">Bulan</th>
                    <th className="px-4 py-2.5 text-right">Pemasukan</th>
                    <th className="px-4 py-2.5 text-right">Pengeluaran</th>
                    <th className="px-4 py-2.5 text-right">Net Income</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E3038]">
                  {items.map((row) => (
                    <tr
                      key={row.monthKey}
                      className="hover:bg-[#262830]/60"
                    >
                      <td className="px-4 py-2.5 font-medium text-[#F8FAFC]">
                        {row.monthLabel}
                      </td>
                      <td className="px-4 py-2.5 text-right font-medium tabular-nums text-[#22C55E]">
                        {formatCurrency(row.income, currency)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-medium tabular-nums text-[#EF4444]">
                        {formatCurrency(row.expense, currency)}
                      </td>
                      <td
                        className={`px-4 py-2.5 text-right font-semibold tabular-nums ${
                          row.netIncome >= 0
                            ? "text-[#22C55E]"
                            : "text-[#EF4444]"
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
