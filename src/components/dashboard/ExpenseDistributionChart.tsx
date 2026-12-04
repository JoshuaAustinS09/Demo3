import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shared/Card";
import { formatCurrency } from "@/utils/formatters";
import type { CategoryExpenseItem } from "@/utils/finance";

interface ExpenseDistributionChartProps {
  items: CategoryExpenseItem[];
  currency: string;
}

export function ExpenseDistributionChart({
  items,
  currency,
}: ExpenseDistributionChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Distribusi Pengeluaran per Kategori</CardTitle>
        <CardDescription>
          Proporsi pengeluaran berdasarkan kategori pada periode terpilih.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <div className="flex h-64 items-center justify-center text-sm text-[#9CA3AF]">
            Belum ada pengeluaran pada periode ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={items}
                    dataKey="amount"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={80}
                    paddingAngle={3}
                    stroke="#1E1F24"
                    strokeWidth={2}
                  >
                    {items.map((entry) => (
                      <Cell key={entry.categoryId} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) =>
                      formatCurrency(Number(value ?? 0), currency)
                    }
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
                </PieChart>
              </ResponsiveContainer>
            </div>

            <ul className="space-y-2.5 text-sm">
              {items.map((item) => (
                <li
                  key={item.categoryId}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="truncate text-[#9CA3AF]">
                      {item.name}
                    </span>
                  </div>
                  <div className="shrink-0 text-right tabular-nums">
                    <span className="font-medium text-[#F8FAFC]">
                      {item.percentage}%
                    </span>
                    <span className="ml-2 text-xs text-[#6B7280]">
                      ({formatCurrency(item.amount, currency)})
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
