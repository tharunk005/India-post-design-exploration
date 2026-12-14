import type { ReactNode } from "react";
import type { DesignSystemId } from "@/design-system/types";
import { cn } from "@/lib/cn";

export interface DesignSystemScopeProps {
  design: DesignSystemId;
  children: ReactNode;
  className?: string;
}

/**
 * Activates one design system for a subtree.
 *
 * The `data-design` attribute is the switch that binds every `--ds-*` token.
 * Scopes can be nested; the nearest one wins. Never place two sibling scopes
 * inside the same visual container without a clear boundary.
 */
export function DesignSystemScope({
  design,
  children,
  className,
}: DesignSystemScopeProps) {
  return (
    <div data-design={design} className={cn(className)}>
      {children}
    </div>
  );
}
