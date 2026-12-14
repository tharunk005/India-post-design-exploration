import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Standard section header: optional eyebrow, one heading level and a short
 * intro. Keeps heading order and spacing consistent across landing pages.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn(centered && "mx-auto text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className={cn("ds-h2", eyebrow && "mt-3")}>{title}</h2>
      {description ? (
        <p
          className={cn(
            "ds-body ds-measure mt-5 text-ink-muted",
            centered && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
