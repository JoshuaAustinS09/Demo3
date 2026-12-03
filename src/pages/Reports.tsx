import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";

export function Reports() {
  return (
    <div>
      <PageHeader
        title="Reports"
        description="Laporan keuangan bulanan, analisis kategori, dan ekspor CSV."
      />
      <EmptyState
        title="Laporan keuangan belum tersedia"
        description="Laporan bulanan, tren keuangan, dan ekspor CSV akan diimplementasikan pada Phase 5."
      />
    </div>
  );
}
