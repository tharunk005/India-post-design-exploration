import type { DesignSystemId } from "./types";

/**
 * Canonical routes for the three design directions.
 *
 * Keep every link in the application derived from this file. A route rename
 * should be a one-line change, not a search-and-replace across pages.
 */
export interface DesignSystemRouteSet {
  /** The documented visual design system. */
  designSystem: string;
  /** The fully implemented landing page. Staged until the next phase. */
  liveExperience: string;
}

export const designSystemRoutes: Record<
  DesignSystemId,
  DesignSystemRouteSet
> = {
  noir: {
    designSystem: "/noir/design-system",
    liveExperience: "/noir/live-experience",
  },
  heritage: {
    designSystem: "/heritage/design-system",
    liveExperience: "/heritage/live-experience",
  },
  evolution: {
    designSystem: "/evolution/design-system",
    liveExperience: "/evolution/live-experience",
  },
};

/** Shared routes outside the three directions. */
export const overviewRoute = "/";
export const compareRoute = "/compare";
