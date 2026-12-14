import { Container } from "@/components/shared";
import type { DesignSystemRouteSet } from "@/design-system/routes";
import type { DesignSystemConfig } from "@/design-system/types";
import { VariantTabs } from "./VariantTabs";

export interface VariantBarProps {
  system: DesignSystemConfig;
  routes: DesignSystemRouteSet;
}

/**
 * Direction-specific bar above both views.
 *
 * It sits inside the `DesignSystemScope` rendered by `VariantShell`, so its
 * typography and rules already belong to the active direction.
 */
export function VariantBar({ system, routes }: VariantBarProps) {
  return (
    <div className="border-b border-line">
      <Container
        size="wide"
        className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p className="ds-eyebrow">{system.name}</p>
          <p className="ds-mono text-ink-muted">{system.tagline}</p>
        </div>
        <VariantTabs name={system.name} routes={routes} />
      </Container>
    </div>
  );
}
