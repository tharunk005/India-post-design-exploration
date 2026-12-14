import { ArrowRight, Check, Minus } from "lucide-react";
import {
  Button,
  ButtonLink,
  Container,
  Eyebrow,
  Reveal,
  TextLink,
  TokenSwatch,
} from "@/components/shared";
import { designSystems } from "@/design-system";
import { designSystemRoutes } from "@/design-system/routes";
import type {
  DesignSystemConfig,
  DesignSystemContent,
} from "@/design-system/types";
import { DocSection } from "./DocSection";

export interface DesignSystemViewProps {
  system: DesignSystemConfig;
  content: DesignSystemContent;
}

const sectionLinks = [
  { id: "colour", label: "Colour" },
  { id: "typography", label: "Typography" },
  { id: "spacing", label: "Spacing" },
  { id: "layout", label: "Layout" },
  { id: "components", label: "Components" },
  { id: "states", label: "Interaction states" },
  { id: "motion", label: "Motion" },
  { id: "usage", label: "Usage" },
  { id: "accessibility", label: "Accessibility" },
] as const;

/** Tokens every direction shares for structure, focus and inverse surfaces. */
const structureTokens = [
  "--ds-color-line",
  "--ds-color-line-strong",
  "--ds-color-focus",
  "--ds-color-inverse-canvas",
  "--ds-color-inverse-ink",
] as const;

/**
 * The DESIGN SYSTEM view for one direction.
 *
 * It renders inside `VariantShell`, which has already activated the direction's
 * token scope. Every specimen therefore uses the real system rather than a
 * screenshot or a parallel documentation theme.
 */
export function DesignSystemView({
  system,
  content,
}: DesignSystemViewProps) {
  const routes = designSystemRoutes[system.id];
  const position =
    designSystems.findIndex((item) => item.id === system.id) + 1;
  const nextSystem = designSystems[position % designSystems.length];

  const typeRoles = [
    { label: "Display", value: system.typography.display },
    { label: "Text", value: system.typography.text },
    { label: "Label", value: system.typography.label },
    { label: "Data", value: system.typography.mono },
  ];

  const layoutFacts = [
    { label: "Container", value: system.layout.container },
    { label: "Columns", value: `${system.layout.columns} columns` },
    { label: "Grid", value: system.layout.grid },
    { label: "Section rhythm", value: system.layout.sectionRhythm },
  ];

  const motionFacts = [
    { label: "Enter", value: `${system.motion.durationMs}ms` },
    { label: "Stagger", value: `${system.motion.staggerMs}ms` },
    { label: "Travel", value: `${system.motion.distance}px` },
  ];

  return (
    <>
      {/* Variant hero ----------------------------------------------------- */}
      <header className="border-b border-line">
        <Container
          size="wide"
          className="py-[calc(var(--ds-space-block)*1.15)]"
        >
          <Reveal preset={system.motion}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <Eyebrow>
                  Design system · {String(position).padStart(2, "0")} / 03
                </Eyebrow>
                <p className="ds-mono mt-2 text-ink-muted">
                  {system.documentation}
                </p>
              </div>
              <TextLink href="/compare">Compare directions</TextLink>
            </div>

            <div className="mt-10 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="ds-display">{system.name}</h1>
                <p className="ds-body-lg ds-measure mt-6 text-ink-muted">
                  {system.summary}
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="border-t border-line pt-5">
                  <p className="ds-label">Tagline</p>
                  <p className="ds-h3 mt-2">{system.tagline}</p>
                </div>
                <div className="mt-5 border-t border-line pt-5">
                  <p className="ds-label">Best for</p>
                  <p className="ds-small mt-2 text-ink-muted">
                    {system.bestFor}
                  </p>
                </div>
                <div className="mt-6">
                  <ButtonLink
                    href={routes.liveExperience}
                    icon={ArrowRight}
                  >
                    Open live experience
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </header>

      {/* Section index ---------------------------------------------------- */}
      <nav aria-label="Design system sections" className="border-b border-line">
        <Container size="wide">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 py-4">
            {sectionLinks.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="ds-button-label ds-transition text-ink-muted hover:text-accent"
                >
                  <span className="ds-mono mr-2 opacity-60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <Container size="wide" className="pb-[var(--ds-space-section-y)]">
        {/* Colour --------------------------------------------------------- */}
        <DocSection
          id="colour"
          index="01"
          title="Colour"
          description="The palette and the role each colour is allowed to play."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {system.palette.map((entry) => (
              <div key={entry.token} className="border-t border-line pt-4">
                <TokenSwatch label={entry.label} token={entry.token} />
                <p className="ds-small mt-2 text-ink-muted">{entry.role}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-line pt-5">
            <p className="ds-label">Structure tokens</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {structureTokens.map((token) => (
                <li key={token} className="ds-mono text-ink-muted">
                  {token}
                </li>
              ))}
            </ul>
            <p className="ds-caption mt-4">
              Swatches paint with their token reference, so this page cannot
              drift from the colour values in tokens.css.
            </p>
          </div>
        </DocSection>

        {/* Typography ----------------------------------------------------- */}
        <DocSection
          id="typography"
          index="02"
          title="Typography"
          description="Four roles, one voice. Type carries most of this direction's character."
        >
          <div className="border-y border-line py-6">
            <p className="ds-label">
              Display / {system.typography.display}
            </p>
            <p className="ds-display mt-3">{system.name}</p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="ds-label">
                Heading / {system.typography.display}
              </p>
              <p className="ds-h2 mt-2">Built for the limit.</p>
            </div>
            <div>
              <p className="ds-label">Body / {system.typography.text}</p>
              <p className="ds-body mt-2 text-ink-muted">
                {system.summary}
              </p>
            </div>
          </div>

          <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
            {typeRoles.map((role) => (
              <div key={role.label} className="bg-canvas p-4">
                <dt className="ds-label">{role.label}</dt>
                <dd className="ds-body mt-1">{role.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 space-y-2">
            {system.typography.rules.map((rule) => (
              <li key={rule} className="flex gap-3">
                <span
                  className="mt-[0.65rem] h-px w-4 flex-none bg-accent"
                  aria-hidden="true"
                />
                <span className="ds-small text-ink-muted">{rule}</span>
              </li>
            ))}
          </ul>
        </DocSection>

        {/* Spacing -------------------------------------------------------- */}
        <DocSection
          id="spacing"
          index="03"
          title="Spacing"
          description="A semantic rhythm rather than a generic numeric scale."
        >
          <p className="ds-body text-ink-muted">{content.spacing.note}</p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <thead>
                <tr>
                  {["Token", "Role", "Usage"].map((label) => (
                    <th
                      key={label}
                      scope="col"
                      className="ds-label border-b border-line pb-2 pr-4"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.spacing.entries.map((entry) => (
                  <tr key={entry.token}>
                    <td className="ds-mono border-b border-line py-3 pr-4 align-top">
                      {entry.token}
                    </td>
                    <td className="ds-small border-b border-line py-3 pr-4 align-top">
                      {entry.label}
                    </td>
                    <td className="ds-small border-b border-line py-3 align-top text-ink-muted">
                      {entry.usage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 border border-line p-[var(--ds-space-card)]">
            <p className="ds-label">Card padding specimen</p>
            <p className="ds-small mt-2 text-ink-muted">
              This panel is padded with the card token, so the internal space
              changes with the active direction rather than with a fixed value.
            </p>
          </div>
        </DocSection>

        {/* Layout --------------------------------------------------------- */}
        <DocSection
          id="layout"
          index="04"
          title="Layout"
          description="How the grid, containers and section rhythm behave."
        >
          <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {layoutFacts.map((fact) => (
              <div key={fact.label} className="bg-canvas p-4">
                <dt className="ds-label">{fact.label}</dt>
                <dd className="ds-small mt-2 text-ink-muted">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 space-y-3">
            {content.layoutRules.map((rule) => (
              <li key={rule} className="flex gap-3">
                <span
                  className="mt-[0.65rem] h-px w-4 flex-none bg-accent"
                  aria-hidden="true"
                />
                <span className="ds-small text-ink-muted">{rule}</span>
              </li>
            ))}
          </ul>
        </DocSection>

        {/* Components ----------------------------------------------------- */}
        <DocSection
          id="components"
          index="05"
          title="Components"
          description="The shared library, expressed through this direction's tokens."
        >
          <div>
            <p className="ds-label">Actions</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <ButtonLink
                href={routes.liveExperience}
                icon={ArrowRight}
              >
                Live experience
              </ButtonLink>
              <ButtonLink href="/compare" variant="secondary">
                Compare
              </ButtonLink>
              <ButtonLink href="#states" variant="ghost">
                Interaction states
              </ButtonLink>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>
            <div className="mt-4">
              <TextLink href="#accessibility">Accessibility notes</TextLink>
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <p className="ds-label">Editorial</p>
            <div className="mt-3">
              <Eyebrow>Eyebrow specimen</Eyebrow>
              <p className="ds-h2 mt-2">Section heading specimen</p>
              <p className="ds-body ds-measure mt-3 text-ink-muted">
                {system.bestFor}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <p className="ds-label">Surface and rule</p>
            <div className="ds-card mt-3 p-[var(--ds-space-card)]">
              <p className="ds-label">Card</p>
              <p className="ds-h3 mt-2">Token-driven surface</p>
              <p className="ds-small mt-2 text-ink-muted">
                Background, border, radius and shadow all come from the active
                direction.
              </p>
            </div>
            <hr className="ds-rule mt-6" />
            <p className="ds-caption mt-2">ds-rule</p>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <p className="ds-label">Component expression</p>
            <dl className="mt-3 divide-y divide-line border-t border-line">
              {content.components.map((component) => (
                <div
                  key={component.name}
                  className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4"
                >
                  <dt className="ds-small">{component.name}</dt>
                  <dd className="ds-small text-ink-muted">
                    {component.expression}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </DocSection>

        {/* Interaction states -------------------------------------------- */}
        <DocSection
          id="states"
          index="06"
          title="Interaction states"
          description="Default, hover, focus, active and disabled behaviour."
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">
                Interaction states for primary buttons, secondary buttons and
                text links
              </caption>
              <thead>
                <tr>
                  {["State", "Primary", "Secondary", "Text link"].map(
                    (label) => (
                      <th
                        key={label}
                        scope="col"
                        className="ds-label border-b border-line pb-2 pr-4"
                      >
                        {label}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {content.states.map((row) => (
                  <tr key={row.state}>
                    <th
                      scope="row"
                      className="ds-label border-b border-line py-3 pr-4 align-top"
                    >
                      {row.state}
                    </th>
                    <td className="ds-small border-b border-line py-3 pr-4 align-top">
                      {row.primary}
                    </td>
                    <td className="ds-small border-b border-line py-3 pr-4 align-top">
                      {row.secondary}
                    </td>
                    <td className="ds-small border-b border-line py-3 align-top">
                      {row.link}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DocSection>

        {/* Motion --------------------------------------------------------- */}
        <DocSection
          id="motion"
          index="07"
          title="Motion"
          description="Timing, travel and choreography for this direction."
        >
          <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
            {motionFacts.map((fact) => (
              <div key={fact.label} className="bg-canvas p-4">
                <p className="ds-label">{fact.label}</p>
                <p className="ds-h3 mt-2">{fact.value}</p>
              </div>
            ))}
          </div>
          <p className="ds-mono mt-3 break-words text-ink-muted">
            cubic-bezier({system.motion.ease.join(", ")})
          </p>

          <p className="ds-body mt-6 text-ink-muted">{content.motion.note}</p>
          <ul className="mt-4 space-y-2">
            {content.motion.choreography.map((rule) => (
              <li key={rule} className="flex gap-3">
                <span
                  className="mt-[0.65rem] h-px w-4 flex-none bg-accent"
                  aria-hidden="true"
                />
                <span className="ds-small text-ink-muted">{rule}</span>
              </li>
            ))}
          </ul>
        </DocSection>

        {/* Usage ---------------------------------------------------------- */}
        <DocSection
          id="usage"
          index="08"
          title="Usage"
          description="When this direction is the right answer, and when it is not."
        >
          <p className="ds-body text-ink-muted">{content.usage.intro}</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="ds-label">Use when</p>
              <ul className="mt-3 space-y-2">
                {content.usage.when.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="ds-small text-ink-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="ds-label">Avoid when</p>
              <ul className="mt-3 space-y-2">
                {content.usage.avoid.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Minus
                      className="mt-0.5 size-4 shrink-0 text-ink-muted"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="ds-small text-ink-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </DocSection>

        {/* Accessibility -------------------------------------------------- */}
        <DocSection
          id="accessibility"
          index="09"
          title="Accessibility"
          description="Non-negotiable requirements for pages built with this direction."
        >
          <ul className="space-y-3">
            {content.accessibility.map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-accent"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span className="ds-small text-ink-muted">{item}</span>
              </li>
            ))}
          </ul>
          <p className="ds-caption mt-5">
            Measured contrast pairs and the full deep dive live in{" "}
            {system.documentation}.
          </p>
        </DocSection>
      </Container>

      {/* Continue --------------------------------------------------------- */}
      <div className="border-t border-line">
        <Container
          size="wide"
          className="flex flex-col gap-6 py-[var(--ds-space-block)] sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="ds-label">Continue</p>
            <p className="ds-h2 mt-2">Compare or read the next direction.</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <TextLink href="/compare">Compare all three</TextLink>
            <TextLink
              href={designSystemRoutes[nextSystem.id].designSystem}
            >
              Next: {nextSystem.name}
            </TextLink>
          </div>
        </Container>
      </div>
    </>
  );
}
