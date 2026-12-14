import type { ReactNode } from "react";
import { VariantShell } from "@/components/shell/VariantShell";
import { getDesignSystem } from "@/design-system";

/**
 * NOIR route layout.
 * Both NOIR views share one scope, so tokens cannot leak to another direction.
 */
export default function NoirLayout({ children }: { children: ReactNode }) {
  return (
    <VariantShell system={getDesignSystem("noir")}>{children}</VariantShell>
  );
}
