/**
 * Shared contracts for the three design-system directions.
 *
 * Runtime styling lives in CSS custom properties (see `tokens.css` inside each
 * variant folder). The TypeScript configs in this folder intentionally hold
 * metadata only: names, usage rules, palette token references and motion values
 * that JavaScript needs (Framer Motion cannot read CSS variables directly).
 */

/** The approved creative directions. Never use these outside their own scope. */
export type DesignSystemId = "noir" | "heritage" | "evolution";

/**
 * A palette entry used by documentation surfaces and the project index.
 * `token` is a CSS custom property name, not a hex value, so the CSS files
 * remain the single source of truth for actual colours.
 */
export interface PaletteEntry {
  label: string;
  token: string;
  role: string;
}

export interface TypographySpec {
  /** Display family used for headlines. */
  display: string;
  /** Text family used for body copy. */
  text: string;
  /** Family used for eyebrows, labels and controls. */
  label: string;
  /** Data/specification family, when the direction uses one. */
  mono: string;
  /** Non-negotiable typography rules for this direction. */
  rules: readonly string[];
}

/**
 * Numeric mirror of the CSS motion tokens. Framer Motion needs numbers, so the
 * values are duplicated here on purpose. Keep both in sync when tuning motion.
 */
export interface MotionPreset {
  durationMs: number;
  staggerMs: number;
  /** Vertical travel in pixels for enter animations. */
  distance: number;
  /** Cubic-bezier control points. */
  ease: [number, number, number, number];
}

export interface LayoutSpec {
  /** Container token used by the variant. */
  container: string;
  columns: number;
  grid: string;
  sectionRhythm: string;
}

export interface DesignSystemConfig {
  id: DesignSystemId;
  /** Uppercase wordmark, e.g. "NOIR". */
  name: string;
  /** Human-readable label, e.g. "Noir". */
  label: string;
  tagline: string;
  summary: string;
  philosophy: readonly string[];
  /** One-line answer to "when should I choose this direction?" */
  bestFor: string;
  /** Deep-dive document path, relative to the project root. */
  documentation: string;
  palette: readonly PaletteEntry[];
  typography: TypographySpec;
  layout: LayoutSpec;
  motion: MotionPreset;
}

/* -------------------------------------------------------------------------
 * Design-system view content
 *
 * The overview and comparison pages use the compact `DesignSystemConfig`.
 * The longer DESIGN SYSTEM view uses the structures below so its copy stays
 * out of the shared components. Each variant owns one `content.ts` file.
 * ---------------------------------------------------------------------- */

export interface SpacingEntry {
  /** CSS custom property name, e.g. "--ds-space-section-y". */
  token: string;
  label: string;
  usage: string;
}

export interface ComponentExpression {
  /** Shared component or surface class, e.g. "Button — primary". */
  name: string;
  /** How this direction expresses it. */
  expression: string;
}

export interface InteractionRow {
  state: string;
  primary: string;
  secondary: string;
  link: string;
}

export interface DesignSystemContent {
  usage: {
    intro: string;
    when: readonly string[];
    avoid: readonly string[];
  };
  spacing: {
    note: string;
    entries: readonly SpacingEntry[];
  };
  layoutRules: readonly string[];
  components: readonly ComponentExpression[];
  states: readonly InteractionRow[];
  motion: {
    note: string;
    choreography: readonly string[];
  };
  accessibility: readonly string[];
}

