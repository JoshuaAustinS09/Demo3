import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { formatCurrency } from "@/utils/formatters";
import type { CategoryExpenseItem } from "@/utils/finance";

interface CategoryExpenseAnalysisProps {
  items: CategoryExpenseItem[];
  topCategory: CategoryExpenseItem | null;
  currency: string;
}

export function CategoryExpenseAnalysis({
  items,
  topCategory,
  currency,
}: CategoryExpenseAnalysisProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Analisis Pengeluaran per Kategori</CardTitle>
        <CardDescription>
          Kategori dengan pengeluaran terbesar dan persentase distribusinya.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#9CA3AF]">
            Belum ada data pengeluaran pada filter yang dipilih.
          </p>
        ) : (
          <>
            {topCategory ? (
              <div className="flex flex-col gap-2 rounded-lg border border-[#2E3038] bg-[#262830]/60 p-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Badge variant="warning">Pengeluaran Terbesar</Badge>
                  <p className="mt-1.5 flex items-center gap-2 font-display text-base font-semibold text-[#F8FAFC]">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: topCategory.color }}
                    />
                    {topCategory.name}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-display text-lg font-bold tabular-nums text-[#EF4444]">
                    {formatCurrency(topCategory.amount, currency)}
                  </p>
                  <p className="text-xs tabular-nums text-[#9CA3AF]">
                    {topCategory.percentage}% dari total pengeluaran
                  </p>
                </div>
              </div>
            ) : null}

            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.categoryId} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="flex min-w-0 items-center gap-2 font-medium text-[#9CA3AF]">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="shrink-0 tabular-nums text-[#F8FAFC]">
                      <span className="font-semibold">
                        {formatCurrency(item.amount, currency)}
                      </span>
                      <span className="ml-1.5 text-xs text-[#6B7280]">
                        ({item.percentage}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#262830]">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.min(100, item.percentage)}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
