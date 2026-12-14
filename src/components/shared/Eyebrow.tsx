import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

/**
 * Small uppercase context label. The colour and tracking come from the active
 * design system, so this renders correctly in all three directions.
 */
export function Eyebrow({ children, className }: EyebrowProps) {
  return <p className={cn("ds-eyebrow", className)}>{children}</p>;
}
