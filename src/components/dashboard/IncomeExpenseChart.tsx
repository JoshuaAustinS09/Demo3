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
    { name: "Pemasukan", value: summary.totalIncome, color: "#7B78FF" },
    { name: "Pengeluaran", value: summary.totalExpenses, color: "#F48C64" },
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
          <div className="flex h-64 items-center justify-center text-sm text-[#9CA3AF]">
            Belum ada data pada periode ini.
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#2E3038" />
                <XAxis
                  dataKey="name"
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
                  formatter={(value) => [
                    formatCurrency(Number(value ?? 0), currency),
                    "Nominal",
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
                <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={64}>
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
