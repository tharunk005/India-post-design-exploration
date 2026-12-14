import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface DocSectionProps {
  id: string;
  index: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

/**
 * One section of a DESIGN SYSTEM view.
 *
 * The two-column layout (label + heading on the left, evidence on the right)
 * keeps the long documentation page scannable and gives the live specimens a
 * stable width in every direction.
 */
export function DocSection({
  id,
  index,
  title,
  description,
  children,
  className,
}: DocSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "scroll-mt-24 border-t border-line py-[var(--ds-space-block)]",
        className,
      )}
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="ds-mono text-ink-muted">{index}</p>
          <h2 id={headingId} className="ds-h2 mt-2">
            {title}
          </h2>
          {description ? (
            <p className="ds-small mt-4 text-ink-muted">{description}</p>
          ) : null}
        </div>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
