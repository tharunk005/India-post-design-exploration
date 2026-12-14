import { evolution } from "./evolution/config";
import { evolutionContent } from "./evolution/content";
import { heritage } from "./heritage/config";
import { heritageContent } from "./heritage/content";
import { noir } from "./noir/config";
import { noirContent } from "./noir/content";
import type {
  DesignSystemConfig,
  DesignSystemContent,
  DesignSystemId,
} from "./types";

/**
 * The public registry of approved directions.
 * Keep the order stable: it is used by navigation, overview and comparison.
 */
export const designSystems = [noir, heritage, evolution] as const;

export const designSystemById: Record<DesignSystemId, DesignSystemConfig> = {
  noir,
  heritage,
  evolution,
};

/**
 * Long-form copy for the DESIGN SYSTEM view.
 *
 * It is separate from `config.ts` so compact surfaces (cards, comparison)
 * never have to import the full documentation copy.
 */
export const designSystemContent: Record<
  DesignSystemId,
  DesignSystemContent
> = {
  noir: noirContent,
  heritage: heritageContent,
  evolution: evolutionContent,
};

/** Typed lookup that never returns `undefined` for a known design system. */
export function getDesignSystem(id: DesignSystemId): DesignSystemConfig {
  return designSystemById[id];
}

/** Typed lookup for the long-form DESIGN SYSTEM view content. */
export function getDesignSystemContent(id: DesignSystemId): DesignSystemContent {
  return designSystemContent[id];
}

export { designSystemRoutes, overviewRoute, compareRoute } from "./routes";
export type { DesignSystemRouteSet } from "./routes";
