import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/shared/Button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Terjadi kesalahan",
  description = "Data tidak dapat dimuat saat ini. Silakan coba lagi beberapa saat.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-[#FECACA] bg-white px-6 py-10 text-center">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#FEE2E2] text-[#DC2626]">
        <AlertTriangle className="h-5 w-5" />
      </div>
      <h3 className="font-display text-base font-semibold text-[#172B4D]">
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-[#64748B]">{description}</p>
      {onRetry ? (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="mt-4"
          onClick={onRetry}
        >
          <RotateCcw className="h-4 w-4" />
          Coba Lagi
        </Button>
      ) : null}
    </div>
  );
}
