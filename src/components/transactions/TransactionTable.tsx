import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { formatCurrency, formatDate } from "@/utils/formatters";
import type {
  TransactionFiltersState,
  TransactionWithCategory,
} from "@/types";

interface TransactionTableProps {
  items: TransactionWithCategory[];
  total: number;
  currency: string;
  filters: TransactionFiltersState;
  onSortChange: (sortBy: "date" | "amount") => void;
  onPageChange: (page: number) => void;
  onEdit: (tx: TransactionWithCategory) => void;
  onDelete: (tx: TransactionWithCategory) => void;
}

export function TransactionTable({
  items,
  total,
  currency,
  filters,
  onSortChange,
  onPageChange,
  onEdit,
  onDelete,
}: TransactionTableProps) {
  const totalPages = Math.max(1, Math.ceil(total / filters.pageSize));
  const startIndex = (filters.page - 1) * filters.pageSize + 1;
  const endIndex = Math.min(total, filters.page * filters.pageSize);

  const renderSortIcon = (col: "date" | "amount") => {
    if (filters.sortBy !== col) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-[#6B7280]" />;
    }
    return filters.sortOrder === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5 text-[#7B78FF]" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-[#7B78FF]" />
    );
  };

  return (
    <div className="space-y-4">
      {/* Mobile Card List (< md) */}
      <div className="space-y-3 md:hidden">
        <div className="flex items-center justify-between rounded-xl border border-[#2E3038] bg-[#1E1F24] px-3 py-2 text-xs text-[#9CA3AF]">
          <span>Urutkan:</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSortChange("date")}
              className="inline-flex items-center gap-1 rounded px-2 py-1 font-medium text-[#F8FAFC] hover:bg-[#262830]"
            >
              Tanggal {renderSortIcon("date")}
            </button>
            <button
              type="button"
              onClick={() => onSortChange("amount")}
              className="inline-flex items-center gap-1 rounded px-2 py-1 font-medium text-[#F8FAFC] hover:bg-[#262830]"
            >
              Nominal {renderSortIcon("amount")}
            </button>
          </div>
        </div>

        {items.map((tx) => (
          <div
            key={tx.id}
            className="rounded-xl border border-[#2E3038] bg-[#1E1F24] p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#F8FAFC]">
                  {tx.description}
                </p>
                <p className="mt-0.5 text-xs text-[#6B7280]">
                  {formatDate(tx.date)}
                </p>
              </div>
              <p
                className={`shrink-0 font-display text-sm font-bold tabular-nums ${
                  tx.type === "Income" ? "text-[#22C55E]" : "text-[#EF4444]"
                }`}
              >
                {tx.type === "Income" ? "+" : "-"}
                {formatCurrency(tx.amount, currency)}
              </p>
            </div>

            {tx.notes ? (
              <p className="mt-2 line-clamp-2 text-xs text-[#9CA3AF]">
                {tx.notes}
              </p>
            ) : null}

            <div className="mt-3 flex items-center justify-between border-t border-[#2E3038] pt-3">
              <div className="flex items-center gap-2">
                <Badge variant={tx.type === "Income" ? "income" : "expense"}>
                  {tx.type}
                </Badge>
                {tx.category ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9CA3AF]">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: tx.category.color }}
                    />
                    {tx.category.name}
                  </span>
                ) : null}
              </div>

              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  aria-label={`Edit ${tx.description}`}
                  onClick={() => onEdit(tx)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  aria-label={`Hapus ${tx.description}`}
                  className="text-[#EF4444] hover:bg-[#EF4444]/15 hover:text-[#EF4444]"
                  onClick={() => onDelete(tx)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop & Tablet Table (>= md) */}
      <div className="hidden overflow-hidden rounded-xl border border-[#2E3038] bg-[#1E1F24] md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#2E3038] bg-[#262830] text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                <th className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onSortChange("date")}
                    className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC] hover:text-[#7B78FF]"
                  >
                    Tanggal
                    {renderSortIcon("date")}
                  </button>
                </th>
                <th className="px-4 py-3">Deskripsi</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Tipe</th>
                <th className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onSortChange("amount")}
                    className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC] hover:text-[#7B78FF]"
                  >
                    Nominal
                    {renderSortIcon("amount")}
                  </button>
                </th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E3038]">
              {items.map((tx) => (
                <tr
                  key={tx.id}
                  className="transition-colors hover:bg-[#262830]/60"
                >
                  <td className="whitespace-nowrap px-4 py-3 text-[#9CA3AF]">
                    {formatDate(tx.date)}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#F8FAFC]">
                      {tx.description}
                    </p>
                    {tx.notes ? (
                      <p className="mt-0.5 max-w-xs truncate text-xs text-[#6B7280]">
                        {tx.notes}
                      </p>
                    ) : null}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {tx.category ? (
                      <span className="inline-flex items-center gap-2 text-[#9CA3AF]">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: tx.category.color }}
                        />
                        {tx.category.name}
                      </span>
                    ) : (
                      <span className="text-[#6B7280]">-</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <Badge
                      variant={tx.type === "Income" ? "income" : "expense"}
                    >
                      {tx.type}
                    </Badge>
                  </td>
                  <td
                    className={`whitespace-nowrap px-4 py-3 text-right font-semibold tabular-nums ${
                      tx.type === "Income"
                        ? "text-[#22C55E]"
                        : "text-[#EF4444]"
                    }`}
                  >
                    {tx.type === "Income" ? "+" : "-"}
                    {formatCurrency(tx.amount, currency)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        aria-label={`Edit ${tx.description}`}
                        onClick={() => onEdit(tx)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        aria-label={`Hapus ${tx.description}`}
                        className="text-[#EF4444] hover:bg-[#EF4444]/15 hover:text-[#EF4444]"
                        onClick={() => onDelete(tx)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Bar */}
      <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-[#2E3038] bg-[#1E1F24] px-4 py-3 text-sm sm:flex-row">
        <p className="text-xs tabular-nums text-[#9CA3AF]">
          Menampilkan {startIndex}–{endIndex} dari {total} transaksi
        </p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={filters.page <= 1}
            onClick={() => onPageChange(filters.page - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
            Sebelumnya
          </Button>
          <span className="px-2 text-xs font-medium tabular-nums text-[#F8FAFC]">
            Hal {filters.page} / {totalPages}
          </span>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={filters.page >= totalPages}
            onClick={() => onPageChange(filters.page + 1)}
          >
            Berikutnya
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
