import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerElement = "div" | "section" | "header" | "footer" | "main" | "nav";
type ContainerSize = "narrow" | "default" | "wide";

const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-[var(--ds-container-narrow)]",
  default: "max-w-[var(--ds-container-default)]",
  wide: "max-w-[var(--ds-container-wide)]",
};

export interface ContainerProps {
  children: ReactNode;
  /** Semantic element to render. Defaults to a plain `div`. */
  as?: ContainerElement;
  /** Uses the variant's narrow/default/wide container token. */
  size?: ContainerSize;
  className?: string;
}

/**
 * Centers content and applies the variant's gutter token.
 * Must be rendered inside a `<DesignSystemScope>` so the tokens resolve.
 */
export function Container({
  children,
  as: Tag = "div",
  size = "default",
  className,
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-[var(--ds-space-gutter)]",
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
