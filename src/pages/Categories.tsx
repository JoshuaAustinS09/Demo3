import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";

export function Categories() {
  return (
    <div>
      <PageHeader
        title="Categories"
        description="Atur kategori pemasukan dan pengeluaran beserta warna penandanya."
      />
      <EmptyState
        title="Kategori belum tersedia"
        description="Pengelolaan kategori pemasukan dan pengeluaran akan diimplementasikan pada Phase 3."
      />
    </div>
  );
}
