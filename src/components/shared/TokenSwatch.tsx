import { cn } from "@/lib/cn";

export interface TokenSwatchProps {
  label: string;
  /** CSS custom property name, e.g. "--ds-color-accent". */
  token: string;
  /** Optional technical value (hex/value) shown in documentation contexts. */
  value?: string;
  className?: string;
}

/**
 * Displays one palette token without hard-coding its colour.
 * The swatch paints with `var(token)`, so it always matches the token file.
 */
export function TokenSwatch({
  label,
  token,
  value,
  className,
}: TokenSwatchProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <div
        className="h-11 w-full rounded-[2px] border"
        style={{
          backgroundColor: `var(${token})`,
          borderColor: "var(--ds-color-line)",
        }}
        aria-hidden="true"
      />
      <p className="ds-label mt-2 truncate">{label}</p>
      <p className="ds-mono truncate text-ink-muted">{value ?? token}</p>
    </div>
  );
}
