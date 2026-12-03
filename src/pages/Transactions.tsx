import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";

export function Transactions() {
  return (
    <div>
      <PageHeader
        title="Transactions"
        description="Kelola catatan pemasukan dan pengeluaran bisnis Anda."
      />
      <EmptyState
        title="Daftar transaksi belum tersedia"
        description="Fitur CRUD transaksi, pencarian, filter, sorting, dan pagination akan diimplementasikan pada Phase 3."
      />
    </div>
  );
}
