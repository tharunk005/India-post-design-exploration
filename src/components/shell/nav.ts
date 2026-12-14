import {
  designSystemRoutes,
  compareRoute,
  overviewRoute,
} from "@/design-system/routes";

export interface PrimaryNavItem {
  label: string;
  href: string;
  activePrefix?: string;
}

export const primaryNavigation: readonly PrimaryNavItem[] = [
  { label: "Overview", href: overviewRoute },
  { label: "POSTMARK", href: designSystemRoutes.noir.liveExperience, activePrefix: "/noir" },
  { label: "EXPRESS", href: designSystemRoutes.heritage.liveExperience, activePrefix: "/heritage" },
  { label: "NEXT", href: designSystemRoutes.evolution.liveExperience, activePrefix: "/evolution" },
  { label: "Compare", href: compareRoute },
];

export function isNavItemActive(item: PrimaryNavItem, pathname: string) {
  if (item.activePrefix) {
    return pathname === item.activePrefix || pathname.startsWith(`${item.activePrefix}/`);
  }
  return pathname === item.href;
}