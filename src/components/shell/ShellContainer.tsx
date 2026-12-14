import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ShellContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Width and gutter for the neutral application shell (header, footer, overview
 * and comparison). Variant pages use `<Container>` so they follow their own
 * design-system spacing tokens instead.
 */
export function ShellContainer({ children, className }: ShellContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[96rem] px-5 sm:px-8 lg:px-10",
        className,
      )}
    >
      {children}
    </div>
  );
}
