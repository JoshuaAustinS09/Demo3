import { useState } from "react";
import { Menu, RefreshCw, Wallet } from "lucide-react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { useWorkspace } from "@/hooks/useWorkspace";
import { Skeleton } from "@/components/shared/Skeleton";
import { ErrorState } from "@/components/shared/ErrorState";
import { Button } from "@/components/shared/Button";

export function AppLayout() {
  const [tabletCollapsed, setTabletCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { status, error, retryInitialization, recoverSession } = useWorkspace();

  return (
    <div className="flex min-h-screen bg-[#121316] text-[#F8FAFC]">
      <Sidebar
        collapsed={tabletCollapsed}
        onToggleCollapse={() => setTabletCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#2E3038] bg-[#18191D] px-4 md:hidden">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7B78FF] text-white">
              <Wallet className="h-4 w-4" />
            </div>
            <span className="font-display text-base font-bold tracking-tight text-[#F8FAFC]">
              Finora
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Buka menu navigasi"
            className="rounded-lg border border-[#2E3038] bg-[#262830] p-1.5 text-[#F8FAFC] hover:bg-[#2E3038]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {status === "loading" ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-72 max-w-full" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
              </div>
              <Skeleton className="h-64 w-full" />
            </div>
          ) : status === "error" ? (
            <div className="mx-auto max-w-lg py-8">
              <ErrorState
                title="Gagal menyiapkan sesi demo"
                description={
                  error ??
                  "Koneksi ke server demo mengalami kendala. Silakan coba lagi."
                }
                onRetry={() => void retryInitialization()}
              />
              <div className="mt-4 flex justify-center">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => void recoverSession()}
                >
                  <RefreshCw className="h-4 w-4" />
                  Pulihkan dengan Sesi Baru
                </Button>
              </div>
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
}
