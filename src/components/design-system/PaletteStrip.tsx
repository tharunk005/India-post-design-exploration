import type { PaletteEntry } from "@/design-system/types";
import { cn } from "@/lib/cn";

export interface PaletteStripProps {
  palette: readonly PaletteEntry[];
  /** Accessible name, e.g. "NOIR palette". */
  label: string;
  className?: string;
}

/**
 * Compact palette band used on summary cards and the comparison view.
 * Each segment paints with its token reference, so it always matches the
 * active design system's `tokens.css`.
 */
export function PaletteStrip({ palette, label, className }: PaletteStripProps) {
  return (
    <div
      className={cn("grid h-8 overflow-hidden border border-line", className)}
      style={{
        gridTemplateColumns: `repeat(${palette.length}, minmax(0, 1fr))`,
      }}
      role="img"
      aria-label={`${label}: ${palette.map((entry) => entry.label).join(", ")}`}
    >
      {palette.map((entry) => (
        <span
          key={entry.token}
          style={{ backgroundColor: `var(${entry.token})` }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
