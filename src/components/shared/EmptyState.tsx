import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export function EmptyState({
  title,
  description,
  action,
  icon,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#2E3038] bg-[#1E1F24] px-6 py-12 text-center">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#262830] text-[#9CA3AF]">
        {icon ?? <Inbox className="h-5 w-5" />}
      </div>
      <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-[#9CA3AF]">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
