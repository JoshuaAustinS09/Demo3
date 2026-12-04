import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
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
import type { MonthlyTrendItem } from "@/utils/finance";

interface MonthlyTrendChartProps {
  items: MonthlyTrendItem[];
  currency: string;
}

export function MonthlyTrendChart({ items, currency }: MonthlyTrendChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tren Keuangan Bulanan</CardTitle>
        <CardDescription>
          Pergerakan pemasukan, pengeluaran, dan net income per bulan.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <div className="flex h-64 items-center justify-center text-sm text-[#9CA3AF]">
            Belum ada data tren bulanan pada periode ini.
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={items}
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
                <Line
                  type="monotone"
                  dataKey="income"
                  name="Pemasukan"
                  stroke="#7B78FF"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: "#7B78FF" }}
                />
                <Line
                  type="monotone"
                  dataKey="expense"
                  name="Pengeluaran"
                  stroke="#F48C64"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: "#F48C64" }}
                />
                <Line
                  type="monotone"
                  dataKey="netIncome"
                  name="Net Income"
                  stroke="#F5C451"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#F5C451" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
