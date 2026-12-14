"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { ShellContainer } from "./ShellContainer";
import { isNavItemActive, primaryNavigation } from "./nav";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-3"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-shell-line bg-shell-canvas">
        <ShellContainer className="flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center bg-[#d71920] text-lg font-bold text-white">
              इ
            </span>
            <span>
              <span className="block text-sm font-bold tracking-wide">INDIA POST</span>
              <span className="block text-[9px] uppercase tracking-[.16em] text-shell-muted">
                Independent design exploration
              </span>
            </span>
          </Link>

          <nav aria-label="Primary navigation">
            <ul className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {primaryNavigation.map((item) => {
                const active = isNavItemActive(item, pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex border-b-2 px-2 py-2 text-[10px] font-semibold tracking-[.12em] transition-colors sm:text-[11px]",
                        active
                          ? "border-[#d71920] text-shell-ink"
                          : "border-transparent text-shell-muted hover:text-shell-ink",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </ShellContainer>
      </header>
    </>
  );
}