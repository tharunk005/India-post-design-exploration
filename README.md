# Porsche Design Exploration

One unified Next.js website exploring three independent visual directions for a
Porsche 911 GT3 RS story:

| Direction | Premise | Palette | Type |
| --- | --- | --- | --- |
| **NOIR** | Luxury minimalism | Obsidian, graphite, champagne | Cormorant Garamond + Inter |
| **HERITAGE** | Motorsport editorial | Ivory, racing red, midnight navy | Archivo + Newsreader |
| **E-VOLUTION** | Modern precision | Arctic white, deep navy, electric blue | Space Grotesk + Manrope + JetBrains Mono |

The site has one neutral application shell and a documented design system for
each direction. Every direction also has a reserved **live experience** route
for the fully implemented landing page, which is intentionally staged for the
next phase.

---

## Routes

| Route | View | Status |
| --- | --- | --- |
| `/` | Overview of the three directions | Complete |
| `/compare` | Side-by-side comparison | Complete |
| `/noir/design-system` | NOIR documentation and specimens | Complete |
| `/noir/live-experience` | NOIR landing-page route | Staged |
| `/heritage/design-system` | HERITAGE documentation and specimens | Complete |
| `/heritage/live-experience` | HERITAGE landing-page route | Staged |
| `/evolution/design-system` | E-VOLUTION documentation and specimens | Complete |
| `/evolution/live-experience` | E-VOLUTION landing-page route | Staged |

`/noir`, `/heritage` and `/evolution` redirect to their design-system view.

Each direction's two views share one route layout, so the direction's token
scope wraps both. The bare variant routes exist only as convenience aliases.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 with CSS custom properties |
| Motion | Framer Motion |
| Icons | Lucide React |
| Fonts | `next/font/google`, self-hosted at build time |

Tailwind is loaded through `@tailwindcss/turbopack` in `next.config.ts`. There
is no PostCSS config and no `tailwind.config` file; theme values are declared in
CSS with `@theme inline`.

---

## Getting started

```bash
cd porsche-design
npm install
npm run dev
```

Open `http://localhost:3000`. The overview route introduces the three
directions; it is neutral application chrome, not a fourth design system.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run `tsc --noEmit` |

---

## Project structure

```text
porsche-design/
├─ documentation/
│  ├─ design-overview.md        # Architecture, routes, tokens, governance
│  ├─ noir.md                   # NOIR deep dive
│  ├─ heritage.md               # HERITAGE deep dive
│  ├─ evolution.md              # E-VOLUTION deep dive
│  └─ component-guidelines.md   # Shared component contract
├─ public/
│  └─ images/
│     ├─ shared/                # Direction-neutral assets
│     ├─ noir/                  # NOIR imagery only
│     ├─ heritage/              # HERITAGE imagery only
│     └─ evolution/             # E-VOLUTION imagery only
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx             # Fonts, metadata, shell, global CSS
│  │  ├─ page.tsx               # Overview
│  │  ├─ compare/page.tsx       # Comparison
│  │  ├─ noir/
│  │  │  ├─ layout.tsx          # NOIR token scope + view tabs
│  │  │  ├─ page.tsx            # Redirect to design-system
│  │  │  ├─ design-system/page.tsx
│  │  │  └─ live-experience/page.tsx
│  │  ├─ heritage/              # Same structure as noir
│  │  └─ evolution/             # Same structure as noir
│  ├─ components/
│  │  ├─ shared/                # Variant-agnostic design-system components
│  │  ├─ shell/                 # Neutral application chrome
│  │  └─ design-system/         # Overview, comparison and doc-view building blocks
│  ├─ design-system/
│  │  ├─ fonts.ts               # Seven font families and variables
│  │  ├─ index.ts               # Registry of the three systems
│  │  ├─ routes.ts              # Canonical route map
│  │  ├─ types.ts               # Shared TypeScript contracts
│  │  ├─ noir/
│  │  │  ├─ config.ts           # Metadata, palette, motion preset
│  │  │  ├─ content.ts          # Long-form design-system copy
│  │  │  └─ tokens.css          # Scoped CSS custom properties
│  │  ├─ heritage/
│  │  └─ evolution/
│  ├─ lib/
│  │  └─ cn.ts                  # Class-name join helper
│  └─ styles/
│     ├─ globals.css            # Tailwind entry and @theme mapping
│     ├─ base.css               # Resets, shell values, focus, reduced motion
│     └─ typography.css         # Semantic ds-* classes
├─ next.config.ts
├─ package.json
└─ tsconfig.json
```

### Where to make a change

| Task | File |
| --- | --- |
| Change a colour, size, space or motion value | `src/design-system/<direction>/tokens.css` |
| Change metadata shown in cards and docs | `src/design-system/<direction>/config.ts` |
| Change long-form design-system copy | `src/design-system/<direction>/content.ts` |
| Add or swap a font | `src/design-system/fonts.ts` |
| Rename or add a route | `src/design-system/routes.ts` |
| Change navigation items | `src/components/shell/nav.ts` |
| Add a Tailwind utility mapping | `src/styles/globals.css` |
| Add a semantic type class | `src/styles/typography.css` |
| Add a reusable design-system component | `src/components/shared/` |
| Document a direction | `documentation/<direction>.md` |

---

## How the token architecture works

Three layers:

1. **Font variables** — `fonts.ts` exposes `--font-*` variables on `<html>`.
2. **Variant tokens** — each `tokens.css` defines the full `--ds-*` vocabulary
   inside `[data-design="<id>"]`.
3. **Semantic classes and utilities** — `globals.css` maps `--ds-*` tokens into
   Tailwind via `@theme inline`; `typography.css` adds `ds-*` classes.

`DesignSystemScope` renders the `data-design` attribute, so tokens activate for
a subtree and cannot leak:

```tsx
import { DesignSystemScope, Container, SectionHeading } from "@/components/shared";

<DesignSystemScope design="noir">
  <Container>
    <SectionHeading eyebrow="Performance" title="Built for the limit" />
  </Container>
</DesignSystemScope>
```

On the live site, each direction's `layout.tsx` renders `VariantShell`, which
wraps both routes in that direction's scope. Individual pages therefore never
activate a system by hand.

Rules that keep the three systems separate:

- A component reads tokens, never variant configs or hex values.
- No shared component contains `if (design === "...")`.
- No token points at another direction's value.
- Variant-only tokens belong only to the direction that uses it.
- The neutral shell uses `--shell-*` values and never appears inside a variant
  page. Variant pages use `--ds-*` values and never style the shell.

Full detail: [`documentation/design-overview.md`](./documentation/design-overview.md).

---

## Shared components

Design-system components (variant-aware, scoped):

| Component | Purpose |
| --- | --- |
| `DesignSystemScope` | Activates a direction for a subtree |
| `Container` | Width and gutter |
| `Eyebrow` | Small context label |
| `SectionHeading` | Standard section header |
| `Button` / `ButtonLink` | Three variants, two correct elements |
| `TextLink` | Inline directional link |
| `TokenSwatch` | Palette token reference |
| `Reveal` | Variant-driven enter animation |

Application chrome (neutral, never variant-aware):

| Component | Purpose |
| --- | --- |
| `SiteHeader` / `SiteFooter` | Shared site frame |
| `ShellContainer` / `ShellAction` | Neutral width and call to action |
| `VariantShell` / `VariantBar` / `VariantTabs` | Route-level variant scope and view switcher |
| `PaletteStrip` / `DocSection` | Documentation surfaces |

APIs, states, accessibility requirements and extension rules:
[`documentation/component-guidelines.md`](./documentation/component-guidelines.md).

---

## Fonts

| Direction | Display | Text | Label / data |
| --- | --- | --- | --- |
| NOIR | Cormorant Garamond | Inter | Inter |
| HERITAGE | Archivo | Newsreader | Archivo |
| E-VOLUTION | Space Grotesk | Manrope | JetBrains Mono |

All seven families are still loaded in the root layout. Route-level font loading
is a follow-up optimisation: move each family into its route layout so a page
downloads only its own fonts.

---

## Imagery

`public/images/` is organised per direction. The folders are empty in this
stage and contain `.gitkeep` files so the structure survives version control.
Naming and licensing rules are in [`public/images/README.md`](./public/images/README.md).

Do not commit unlicensed Porsche photography, logos or trademarks. Confirm usage
rights before adding brand assets.

---

## Scope and status

Complete:

- Next.js 16 project with TypeScript and Tailwind CSS 4.
- Three isolated token sets and three TypeScript configs.
- Seven self-hosted font families mapped to four typographic roles.
- Shared component library and neutral application shell.
- Unified routes: overview, comparison, and two views per direction.
- Overview and comparison pages that render each direction in its real scope.
- Nine-section design-system views per direction.
- Staged live-experience routes with documented boundaries.
- Five documentation files and the asset convention.

Staged for the next phase:

- The three landing-page compositions.
- Page-specific content and licensed imagery.
- Route-level font loading.
- Automated accessibility and visual regression tests (no test runner is
  configured yet).

When a landing page is approved, build it inside the existing
`live-experience/page.tsx` using the direction's own tokens and components only,
then review it against that direction's document.

---

## Verification

From `porsche-design/`:

```bash
npm run lint
npm run typecheck
npm run build
```

All three pass. The production build statically prerenders the overview,
comparison and all six variant views (the bare variant routes are redirects).
There is no automated test suite yet; behavioural checks are manual.
