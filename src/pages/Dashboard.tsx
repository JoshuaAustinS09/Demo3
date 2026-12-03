import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/Card";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/shared/Button";

export function Dashboard() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Ringkasan kondisi keuangan bisnis Anda secara menyeluruh."
        action={
          <Button asChild size="md">
            <Link to="/transactions">
              Kelola Transaksi
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-[#64748B]">
              Total Pemasukan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-bold tabular-nums text-[#16A34A]">
              Rp 0
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-[#64748B]">
              Total Pengeluaran
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-bold tabular-nums text-[#DC2626]">
              Rp 0
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-[#64748B]">
              Net Income
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-bold tabular-nums text-[#172B4D]">
              Rp 0
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-[#64748B]">
              Total Transaksi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-bold tabular-nums text-[#172B4D]">
              0
            </p>
          </CardContent>
        </Card>
      </div>

      <EmptyState
        title="Belum ada data transaksi"
        description="Integrasi database Supabase dan data analitik akan dihubungkan pada Phase 2–4."
      />
    </div>
  );
}
