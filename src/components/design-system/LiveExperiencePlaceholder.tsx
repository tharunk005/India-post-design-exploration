import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Reveal,
} from "@/components/shared";
import { designSystemRoutes } from "@/design-system/routes";
import type { DesignSystemConfig } from "@/design-system/types";
import { PaletteStrip } from "./PaletteStrip";

export interface LiveExperiencePlaceholderProps {
  system: DesignSystemConfig;
}

const buildOrder = [
  {
    index: "01",
    title: "Compose the page",
    description:
      "Build the landing-page sections from this direction's documented patterns and shared components.",
  },
  {
    index: "02",
    title: "Add licensed imagery",
    description:
      "Place approved photography in the matching asset folder. No brand asset is committed yet.",
  },
  {
    index: "03",
    title: "Verify before publishing",
    description:
      "Check contrast, keyboard order, reduced motion, responsive layouts and 200% zoom.",
  },
] as const;

/**
 * Explicit staging view for a LIVE EXPERIENCE route.
 *
 * The route exists, is scoped to the correct direction and is navigable, but
 * the landing-page composition is intentionally deferred to the next phase.
 * This keeps the information architecture complete without pretending the page
 * is finished.
 */
export function LiveExperiencePlaceholder({
  system,
}: LiveExperiencePlaceholderProps) {
  const routes = designSystemRoutes[system.id];

  return (
    <>
      <header className="border-b border-line">
        <Container
          size="wide"
          className="py-[calc(var(--ds-space-block)*1.15)]"
        >
          <Reveal preset={system.motion}>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <Eyebrow>Live experience · staged</Eyebrow>
              <p className="ds-mono text-ink-muted">
                {system.name} / landing page
              </p>
            </div>

            <h1 className="ds-display mt-8">{system.name}</h1>
            <p className="ds-body-lg ds-measure mt-6 text-ink-muted">
              This route is reserved for the fully implemented landing page.
              The design system is already active here, but the page composition
              belongs to the next phase.
            </p>
          </Reveal>
        </Container>
      </header>

      <Container size="wide" className="py-[var(--ds-space-section-y)]">
        <div className="ds-card p-[var(--ds-space-card)]">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="ds-label">Status</p>
              <p className="ds-h2 mt-3">
                The design system is ready. The page comes next.
              </p>
              <p className="ds-body ds-measure mt-4 text-ink-muted">
                The live experience will use this direction&apos;s tokens,
                typography, spacing and motion without introducing a second
                visual language. Until then, this route documents that boundary
                instead of showing an unfinished landing page.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink
                  href={routes.designSystem}
                  variant="secondary"
                  icon={ArrowLeft}
                >
                  Open design system
                </ButtonLink>
                <ButtonLink href="/compare" variant="ghost" icon={ArrowRight}>
                  Compare directions
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="ds-label">Active palette</p>
              <PaletteStrip
                palette={system.palette}
                label={`${system.name} palette`}
                className="mt-3"
              />

              <dl className="mt-5 space-y-3">
                {[
                  { label: "Display", value: system.typography.display },
                  { label: "Text", value: system.typography.text },
                  { label: "Label", value: system.typography.label },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-line pb-2"
                  >
                    <dt className="ds-label">{row.label}</dt>
                    <dd className="ds-small text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="ds-caption mt-4">
                These values resolve from the same scoped tokens used by the
                design-system view.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {buildOrder.map((step) => (
            <div key={step.index} className="border-t border-line pt-5">
              <p className="ds-mono text-ink-muted">{step.index}</p>
              <p className="ds-h3 mt-2">{step.title}</p>
              <p className="ds-small mt-2 text-ink-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
