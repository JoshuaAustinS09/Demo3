import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { formatCurrency, formatDate } from "@/utils/formatters";
import type { TransactionWithCategory } from "@/types";

interface RecentTransactionsProps {
  items: TransactionWithCategory[];
  currency: string;
}

export function RecentTransactions({
  items,
  currency,
}: RecentTransactionsProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b border-[#2E3038] pb-4">
        <div>
          <CardTitle>Transaksi Terbaru</CardTitle>
          <CardDescription>
            Catatan transaksi terkini pada periode yang dipilih.
          </CardDescription>
        </div>
        <Button asChild variant="secondary" size="sm">
          <Link to="/transactions">
            Lihat Semua
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="pt-4">
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#9CA3AF]">
            Belum ada transaksi pada periode ini.
          </p>
        ) : (
          <ul className="divide-y divide-[#2E3038]">
            {items.map((tx) => (
              <li
                key={tx.id}
                className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#F8FAFC]">
                    {tx.description}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
                    <span>{formatDate(tx.date)}</span>
                    {tx.category ? (
                      <span className="inline-flex items-center gap-1.5 text-[#9CA3AF]">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: tx.category.color }}
                        />
                        {tx.category.name}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <Badge variant={tx.type === "Income" ? "income" : "expense"}>
                    {tx.type}
                  </Badge>
                  <span
                    className={`font-display text-sm font-semibold tabular-nums ${
                      tx.type === "Income"
                        ? "text-[#22C55E]"
                        : "text-[#EF4444]"
                    }`}
                  >
                    {tx.type === "Income" ? "+" : "-"}
                    {formatCurrency(tx.amount, currency)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
