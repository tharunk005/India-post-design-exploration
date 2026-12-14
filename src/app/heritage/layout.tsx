import type { ReactNode } from "react";
import { VariantShell } from "@/components/shell/VariantShell";
import { getDesignSystem } from "@/design-system";

/**
 * HERITAGE route layout.
 * Both HERITAGE views share one scope, so tokens cannot leak to another
 * direction.
 */
export default function HeritageLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <VariantShell system={getDesignSystem("heritage")}>
      {children}
    </VariantShell>
  );
}
