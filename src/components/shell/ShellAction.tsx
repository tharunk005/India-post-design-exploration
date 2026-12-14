import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export interface ShellActionProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

/**
 * Neutral call-to-action used by the overview and comparison pages.
 *
 * Shell actions are deliberately plain: they are application chrome, not part
 * of a design system. Inside a variant scope, use `<ButtonLink>` instead.
 */
export function ShellAction({
  href,
  children,
  variant = "primary",
  className,
}: ShellActionProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 border px-4 py-2.5 text-sm font-medium transition-colors",
        variant === "primary"
          ? "border-shell-ink bg-shell-ink text-shell-canvas hover:opacity-90"
          : "border-shell-line bg-transparent text-shell-ink hover:border-shell-ink",
        className,
      )}
    >
      {children}
    </Link>
  );
}
