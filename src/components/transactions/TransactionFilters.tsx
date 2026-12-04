import { RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/shared/Button";
import type {
  Category,
  TransactionFiltersState,
  TransactionType,
} from "@/types";

interface TransactionFiltersProps {
  filters: TransactionFiltersState;
  categories: Category[];
  onChange: (patch: Partial<TransactionFiltersState>) => void;
  onReset: () => void;
}

export function TransactionFilters({
  filters,
  categories,
  onChange,
  onReset,
}: TransactionFiltersProps) {
  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.type !== "All" ||
    filters.categoryId !== "" ||
    filters.dateFrom !== "" ||
    filters.dateTo !== "";

  const visibleCategories =
    filters.type === "All"
      ? categories
      : categories.filter((c) => c.type === filters.type);

  return (
    <div className="mb-4 rounded-lg border border-[#E2E8F0] bg-white p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            aria-label="Cari deskripsi transaksi"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Cari deskripsi..."
            className="h-10 w-full rounded-md border border-[#E2E8F0] bg-white pl-9 pr-3 text-sm text-[#172B4D] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter tipe transaksi"
          value={filters.type}
          onChange={(e) =>
            onChange({
              type: e.target.value as "All" | TransactionType,
              categoryId: "",
            })
          }
          className="h-10 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-sm text-[#172B4D] focus:border-[#2563EB] focus:outline-none"
        >
          <option value="All">Semua Tipe</option>
          <option value="Income">Income (Pemasukan)</option>
          <option value="Expense">Expense (Pengeluaran)</option>
        </select>

        <select
          aria-label="Filter kategori"
          value={filters.categoryId}
          onChange={(e) => onChange({ categoryId: e.target.value })}
          className="h-10 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-sm text-[#172B4D] focus:border-[#2563EB] focus:outline-none"
        >
          <option value="">Semua Kategori</option>
          {visibleCategories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          aria-label="Dari tanggal"
          value={filters.dateFrom}
          onChange={(e) => onChange({ dateFrom: e.target.value })}
          className="h-10 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-sm text-[#172B4D] focus:border-[#2563EB] focus:outline-none"
        />

        <input
          type="date"
          aria-label="Sampai tanggal"
          value={filters.dateTo}
          onChange={(e) => onChange({ dateTo: e.target.value })}
          className="h-10 w-full rounded-md border border-[#E2E8F0] bg-white px-3 text-sm text-[#172B4D] focus:border-[#2563EB] focus:outline-none"
        />
      </div>

      {hasActiveFilters ? (
        <div className="mt-3 flex justify-end border-t border-[#E2E8F0] pt-3">
          <Button type="button" variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw className="h-3.5 w-3.5" />
            Hapus Semua Filter
          </Button>
        </div>
      ) : null}
    </div>
  );
}
