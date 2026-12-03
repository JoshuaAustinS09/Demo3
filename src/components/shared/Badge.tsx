import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "bg-[#F1F5F9] text-[#334155]",
        income: "bg-[#DCFCE7] text-[#16A34A]",
        expense: "bg-[#FEE2E2] text-[#DC2626]",
        warning: "bg-[#FEF3C7] text-[#D97706]",
        primary: "bg-[#DBEAFE] text-[#2563EB]",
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
