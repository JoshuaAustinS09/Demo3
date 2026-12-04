import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shared/Card";
import { formatCurrency } from "@/utils/formatters";
import type { FinancialSummary } from "@/utils/finance";

interface IncomeExpenseChartProps {
  summary: FinancialSummary;
  currency: string;
}

export function IncomeExpenseChart({
  summary,
  currency,
}: IncomeExpenseChartProps) {
  const data = [
    { name: "Pemasukan", value: summary.totalIncome, color: "#16A34A" },
    { name: "Pengeluaran", value: summary.totalExpenses, color: "#DC2626" },
  ];

  const hasData = summary.totalIncome > 0 || summary.totalExpenses > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Perbandingan Pemasukan &amp; Pengeluaran</CardTitle>
        <CardDescription>
          Perbandingan total pemasukan dan pengeluaran pada periode terpilih.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!hasData ? (
          <div className="flex h-64 items-center justify-center text-sm text-[#64748B]">
            Belum ada data pada periode ini.
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#64748B", fontSize: 12 }}
                  axisLine={{ stroke: "#E2E8F0" }}
                />
                <YAxis
                  tick={{ fill: "#64748B", fontSize: 11 }}
                  axisLine={{ stroke: "#E2E8F0" }}
                  width={72}
                  tickFormatter={(v: number) =>
                    new Intl.NumberFormat("id-ID", {
                      notation: "compact",
                      compactDisplay: "short",
                    }).format(v)
                  }
                />
                <Tooltip
                  formatter={(value) => [
                    formatCurrency(Number(value ?? 0), currency),
                    "Nominal",
                  ]}
                  contentStyle={{
                    borderRadius: "8px",
                    borderColor: "#E2E8F0",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={72}>
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
