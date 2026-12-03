import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/PageHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { ConfirmationDialog } from "@/components/shared/ConfirmationDialog";
import { Badge } from "@/components/shared/Badge";

export function Settings() {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const handlePreviewReset = () => {
    setConfirmResetOpen(false);
    toast.info("Reset Demo Data akan diaktifkan setelah integrasi Supabase pada Phase 6.");
  };

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Konfigurasi workspace bisnis, mata uang, dan pengaturan demo."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Konfigurasi Default Sistem</CardTitle>
            <CardDescription>
              Pengaturan standar aplikasi sebelum integrasi workspace Supabase.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
              <span className="text-[#64748B]">Mata Uang Default</span>
              <Badge variant="primary">IDR (id-ID)</Badge>
            </div>
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
              <span className="text-[#64748B]">Zona Waktu</span>
              <span className="font-medium text-[#172B4D]">Asia/Jakarta</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Periode Laporan Default</span>
              <span className="font-medium text-[#172B4D]">This Month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Demo Workspace</CardTitle>
            <CardDescription>
              Uji komponen confirmation dialog dan toast notification untuk fitur Reset Demo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              type="button"
              variant="destructive"
              onClick={() => setConfirmResetOpen(true)}
            >
              Reset Demo Data
            </Button>
          </CardContent>
        </Card>
      </div>

      <ConfirmationDialog
        open={confirmResetOpen}
        onOpenChange={setConfirmResetOpen}
        title="Reset Demo Data?"
        description="Tindakan ini akan mengembalikan seluruh data workspace ke data contoh awal. Pada Phase 1, aksi ini menampilkan pratinjau alur konfirmasi."
        confirmLabel="Ya, Reset Data"
        onConfirm={handlePreviewReset}
      />
    </div>
  );
}
