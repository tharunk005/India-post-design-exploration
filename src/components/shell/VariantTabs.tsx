"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DesignSystemRouteSet } from "@/design-system/routes";
import { cn } from "@/lib/cn";

export interface VariantTabsProps {
  name: string;
  routes: DesignSystemRouteSet;
}

/**
 * Switches between the two views of one direction.
 *
 * These tabs live inside the variant scope, so they deliberately use `ds-*`
 * classes and variant tokens rather than the neutral shell styles.
 */
export function VariantTabs({ name, routes }: VariantTabsProps) {
  const pathname = usePathname();

  const tabs = [
    { label: "Design system", href: routes.designSystem },
    {
      label: "Live experience",
      href: routes.liveExperience,
      note: "In progress",
    },
  ];

  return (
    <nav aria-label={`${name} views`}>
      <ul className="flex flex-wrap items-center gap-1">
        {tabs.map((tab) => {
          const active = pathname === tab.href;

          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "ds-button-label ds-transition inline-flex items-center gap-2 border px-3 py-2",
                  active
                    ? "border-accent bg-accent text-on-accent"
                    : "border-line text-ink-muted hover:border-accent hover:text-accent",
                )}
              >
                {tab.label}
                {tab.note ? (
                  <span className="ds-mono text-[10px] lowercase tracking-normal opacity-70">
                    {tab.note}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
