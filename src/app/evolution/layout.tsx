import type { ReactNode } from "react";
import { VariantShell } from "@/components/shell/VariantShell";
import { getDesignSystem } from "@/design-system";

/**
 * E-VOLUTION route layout.
 * Both E-VOLUTION views share one scope, so tokens cannot leak to another
 * direction.
 */
export default function EvolutionLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <VariantShell system={getDesignSystem("evolution")}>
      {children}
    </VariantShell>
  );
}
