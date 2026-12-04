import { useEffect, useState, type FormEvent } from "react";
import { RotateCcw, Save } from "lucide-react";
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
import { updateWorkspaceSettings } from "@/services/workspaceService";
import { resetDemoWorkspace } from "@/services/demoSeedService";
import { REPORT_PERIOD_OPTIONS } from "@/utils/finance";
import { formatDate } from "@/utils/formatters";
import type { ReportPeriod } from "@/types";

const CURRENCY_OPTIONS = [
  { value: "IDR", label: "IDR — Rupiah Indonesia" },
  { value: "USD", label: "USD — US Dollar" },
  { value: "SGD", label: "SGD — Singapore Dollar" },
  { value: "MYR", label: "MYR — Malaysian Ringgit" },
];

export function Settings() {
  const { workspace, userId, refreshWorkspace, recoverSession } = useWorkspace();

  const [name, setName] = useState("");
  const [businessProfile, setBusinessProfile] = useState("");
  const [currency, setCurrency] = useState("IDR");
  const [defaultPeriod, setDefaultPeriod] = useState<ReportPeriod>("this_month");
  const [saving, setSaving] = useState(false);

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    if (workspace) {
      setName(workspace.name);
      setBusinessProfile(workspace.business_profile);
      setCurrency(workspace.currency);
      setDefaultPeriod(workspace.default_report_period);
    }
  }, [workspace]);

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!workspace) return;
    if (!name.trim()) {
      toast.error("Nama bisnis tidak boleh kosong.");
      return;
    }

    setSaving(true);
    try {
      await updateWorkspaceSettings(workspace.id, {
        name,
        business_profile: businessProfile,
        currency,
        default_report_period: defaultPeriod,
      });
      await refreshWorkspace();
      toast.success("Pengaturan workspace berhasil disimpan.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Gagal menyimpan pengaturan.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmReset = async () => {
    if (!workspace) return;
    setResetting(true);
    try {
      await resetDemoWorkspace(workspace.id);
      await refreshWorkspace();
      setConfirmResetOpen(false);
      toast.success("Data demo berhasil dikembalikan ke kondisi awal.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Gagal mereset data demo.",
      );
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Kelola profil bisnis, mata uang, periode laporan default, dan data demo."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pengaturan Bisnis &amp; Laporan</CardTitle>
            <CardDescription>
              Sesuaikan identitas bisnis, mata uang, dan periode laporan default.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => void handleSaveSettings(e)}
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="ws-name"
                  className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
                >
                  Nama Bisnis
                </label>
                <input
                  id="ws-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Kedai Kopi Nusantara"
                  className="h-10 w-full rounded-lg border border-[#2E3038] bg-[#262830] px-3 text-sm text-[#F8FAFC] placeholder:text-[#6B7280] focus:border-[#7B78FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ws-profile"
                  className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
                >
                  Profil / Bidang Usaha
                </label>
                <input
                  id="ws-profile"
                  type="text"
                  value={businessProfile}
                  onChange={(e) => setBusinessProfile(e.target.value)}
                  placeholder="Contoh: UMKM Kafe & Kuliner"
                  className="h-10 w-full rounded-lg border border-[#2E3038] bg-[#262830] px-3 text-sm text-[#F8FAFC] placeholder:text-[#6B7280] focus:border-[#7B78FF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ws-currency"
                    className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
                  >
                    Mata Uang
                  </label>
                  <select
                    id="ws-currency"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[#2E3038] bg-[#262830] px-3 text-sm text-[#F8FAFC] focus:border-[#7B78FF] focus:outline-none"
                  >
                    {CURRENCY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ws-period"
                    className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
                  >
                    Periode Default Dashboard
                  </label>
                  <select
                    id="ws-period"
                    value={defaultPeriod}
                    onChange={(e) =>
                      setDefaultPeriod(e.target.value as ReportPeriod)
                    }
                    className="h-10 w-full rounded-lg border border-[#2E3038] bg-[#262830] px-3 text-sm text-[#F8FAFC] focus:border-[#7B78FF] focus:outline-none"
                  >
                    {REPORT_PERIOD_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <Button type="submit" disabled={saving}>
                <Save className="h-4 w-4" />
                {saving ? "Menyimpan..." : "Simpan Pengaturan"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informasi Workspace Aktif</CardTitle>
              <CardDescription>
                Sesi demo terisolasi otomatis menggunakan Supabase Anonymous Auth &amp; RLS.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[#2E3038] pb-2">
                <span className="text-[#9CA3AF]">Workspace ID</span>
                <span className="truncate font-mono text-xs text-[#F8FAFC]">
                  {workspace?.id ?? "-"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-[#2E3038] pb-2">
                <span className="text-[#9CA3AF]">User ID (Anonim)</span>
                <span className="truncate font-mono text-xs text-[#F8FAFC]">
                  {userId ?? "-"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-[#2E3038] pb-2">
                <span className="text-[#9CA3AF]">Dibuat Pada</span>
                <span className="font-medium text-[#F8FAFC]">
                  {workspace?.created_at
                    ? formatDate(workspace.created_at.slice(0, 10))
                    : "-"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#9CA3AF]">Zona Waktu &amp; Locale</span>
                <Badge variant="primary">Asia/Jakarta (id-ID)</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Reset Demo Data</CardTitle>
              <CardDescription>
                Kembalikan transaksi &amp; kategori ke data contoh awal (6 bulan) sambil mempertahankan sesi Anda.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button
                type="button"
                variant="destructive"
                onClick={() => setConfirmResetOpen(true)}
              >
                <RotateCcw className="h-4 w-4" />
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
      </div>

      <ConfirmationDialog
        open={confirmResetOpen}
        onOpenChange={setConfirmResetOpen}
        title="Reset Demo Data?"
        description="Seluruh perubahan transaksi dan kategori Anda akan dihapus dan diganti dengan data contoh awal (6 bulan). Workspace dan sesi Anda tetap dipertahankan."
        confirmLabel="Ya, Reset Data"
        isLoading={resetting}
        onConfirm={() => void handleConfirmReset()}
      />
    </div>
  );
}
