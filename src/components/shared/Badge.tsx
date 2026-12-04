import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "bg-[#262830] text-[#9CA3AF]",
        income: "bg-[#22C55E]/15 text-[#22C55E]",
        expense: "bg-[#EF4444]/15 text-[#EF4444]",
        warning: "bg-[#F59E0B]/15 text-[#F59E0B]",
        primary: "bg-[#7B78FF]/15 text-[#7B78FF]",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props} />
  );
}
