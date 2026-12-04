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
import { useWorkspace } from "@/hooks/useWorkspace";

export function Settings() {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const { workspace, userId, recoverSession } = useWorkspace();

  const handlePreviewReset = () => {
    setConfirmResetOpen(false);
    toast.info(
      "Reset Demo Data akan mengembalikan data transaksi & kategori pada Phase 6.",
    );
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
            <CardTitle>Informasi Workspace Aktif</CardTitle>
            <CardDescription>
              Sesi demo terisolasi otomatis menggunakan Supabase Anonymous Auth &amp; RLS.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
              <span className="text-[#64748B]">Nama Bisnis</span>
              <span className="font-medium text-[#172B4D]">
                {workspace?.name ?? "-"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
              <span className="text-[#64748B]">Workspace ID</span>
              <span className="truncate font-mono text-xs text-[#334155]">
                {workspace?.id ?? "-"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
              <span className="text-[#64748B]">User ID (Anonim)</span>
              <span className="truncate font-mono text-xs text-[#334155]">
                {userId ?? "-"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
              <span className="text-[#64748B]">Mata Uang Default</span>
              <Badge variant="primary">
                {workspace?.currency ?? "IDR"} (id-ID)
              </Badge>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#64748B]">Zona Waktu</span>
              <span className="font-medium text-[#172B4D]">Asia/Jakarta</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Demo Workspace &amp; Pemulihan Sesi</CardTitle>
            <CardDescription>
              Kelola reset data demo atau buat sesi workspace terisolasi baru.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="destructive"
              onClick={() => setConfirmResetOpen(true)}
            >
              Reset Demo Data
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => void recoverSession()}
            >
              Buat Sesi Demo Baru
            </Button>
          </CardContent>
        </Card>
      </div>

      <ConfirmationDialog
        open={confirmResetOpen}
        onOpenChange={setConfirmResetOpen}
        title="Reset Demo Data?"
        description="Tindakan ini akan mengembalikan seluruh data workspace ke data contoh awal. Fitur pengisian & reset data contoh akan aktif penuh pada Phase 6."
        confirmLabel="Ya, Reset Data"
        onConfirm={handlePreviewReset}
      />
    </div>
  );
}
