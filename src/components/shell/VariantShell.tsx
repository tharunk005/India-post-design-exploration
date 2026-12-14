import type { ReactNode } from "react";
import { DesignSystemScope } from "@/components/shared";
import { designSystemRoutes } from "@/design-system/routes";
import type { DesignSystemConfig } from "@/design-system/types";
import { VariantBar } from "./VariantBar";

export interface VariantShellProps {
  system: DesignSystemConfig;
  children: ReactNode;
}

/**
 * Route-level wrapper for one direction.
 *
 * Every child route (`/noir/design-system`, `/noir/live-experience`, ...) is
 * automatically rendered inside that direction's token scope, so variant
 * styling cannot leak into the shared shell or into a sibling direction.
 */
export function VariantShell({ system, children }: VariantShellProps) {
  return (
    <DesignSystemScope design={system.id} className="flex flex-1 flex-col">
      <VariantBar system={system} routes={designSystemRoutes[system.id]} />
      {children}
    </DesignSystemScope>
  );
}
