import Link from "next/link";
import { designSystems } from "@/design-system";
import { compareRoute, designSystemRoutes, overviewRoute } from "@/design-system/routes";
import { ShellContainer } from "./ShellContainer";

const linkClasses = "text-sm text-shell-muted transition-colors hover:text-shell-ink";

export function SiteFooter() {
  return (
    <footer className="border-t border-shell-line bg-shell-canvas">
      <ShellContainer className="grid gap-10 py-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-bold tracking-wide">INDIA POST / DESIGN EXPLORATION</p>
          <p className="mt-4 max-w-[44ch] text-sm leading-6 text-shell-muted">
            Three independent design directions exploring how India's postal
            services could be presented through clearer, more useful digital experiences.
          </p>
          <p className="mt-4 text-xs leading-5 text-shell-muted">
            Concept project only. Not affiliated with or endorsed by India Post.
          </p>
        </div>

        <nav aria-label="Design directions" className="lg:col-span-4">
          <p className="text-[10px] uppercase tracking-[.18em] text-shell-muted">Directions</p>
          <ul className="mt-4 grid gap-3">
            {designSystems.map((system) => (
              <li key={system.id}>
                <Link href={designSystemRoutes[system.id].designSystem} className={linkClasses}>
                  {system.name} design system
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="text-[10px] uppercase tracking-[.18em] text-shell-muted">Explore</p>
          <ul className="mt-4 grid gap-3">
            <li><Link href={overviewRoute} className={linkClasses}>Overview</Link></li>
            <li><Link href={compareRoute} className={linkClasses}>Compare directions</Link></li>
          </ul>
        </div>
      </ShellContainer>

      <ShellContainer className="flex flex-wrap justify-between gap-3 border-t border-shell-line py-4">
        <p className="text-[10px] text-shell-muted">NEXT.JS · REACT · TYPESCRIPT · TAILWIND CSS</p>
        <p className="text-[10px] text-shell-muted">A DIGITAL EXPERIENCE CONCEPT</p>
      </ShellContainer>
    </footer>
  );
}