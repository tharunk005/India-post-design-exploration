import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-accent bg-accent text-on-accent hover:border-accent-strong hover:bg-accent-strong",
  secondary:
    "border-line-strong bg-transparent text-ink hover:border-accent hover:text-accent",
  ghost:
    "border-transparent bg-transparent text-ink-muted hover:text-ink",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2",
  md: "px-[var(--ds-space-button-x)] py-[var(--ds-space-button-y)]",
};

/**
 * Shared button appearance used by both `<Button>` and `<ButtonLink>`.
 * Kept in one place so anchor and button elements can never drift apart.
 */
export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(
    "ds-button-label ds-transition inline-flex items-center justify-center gap-2.5 rounded-control border",
    "disabled:pointer-events-none disabled:opacity-40",
    sizeClasses[size],
    variantClasses[variant],
    className,
  );
}
