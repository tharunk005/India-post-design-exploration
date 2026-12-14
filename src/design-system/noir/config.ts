import type { DesignSystemConfig } from "../types";

export const noir = {
  id: "noir",
  name: "POSTMARK",
  label: "Postmark",
  tagline: "The heritage of every delivery",
  summary:
    "An editorial interpretation of India's postal heritage, built around correspondence, archival typography, postal marks and enduring public trust.",
  philosophy: [
    "Treat the interface as a living postal archive.",
    "Use paper, ink and postal marks as meaningful visual materials.",
    "Let typography and editorial composition tell the story.",
    "Prioritise trust, familiarity and a human sense of correspondence.",
  ],
  bestFor:
    "Institutional storytelling, postal heritage and communicating the trust behind India's postal network.",
  documentation: "documentation/noir.md",
  palette: [
    { label: "Archive Paper", token: "--ds-color-canvas", role: "Main background" },
    { label: "Letter Paper", token: "--ds-color-surface", role: "Content surfaces" },
    { label: "Postal Red", token: "--ds-color-accent", role: "Important actions" },
    { label: "Deep Ink", token: "--ds-color-ink", role: "Primary typography" },
    { label: "Faded Ink", token: "--ds-color-ink-muted", role: "Supporting typography" },
    { label: "Archive Line", token: "--ds-color-line", role: "Editorial dividers" },
  ],
  typography: {
    display: "Cormorant Garamond",
    text: "Inter",
    label: "Inter",
    mono: "Inter",
    rules: [
      "Use expressive serif typography for editorial headlines.",
      "Keep service controls highly legible.",
      "Use uppercase micro-labels for archival references.",
      "Reserve postal red for meaningful actions.",
    ],
  },
  layout: {
    container: "--ds-container-wide (86rem)",
    columns: 12,
    grid: "Asymmetric editorial grid with overlapping postal artifacts.",
    sectionRhythm: "Generous editorial spacing with printed-page composition.",
  },
  motion: {
    durationMs: 700,
    staggerMs: 110,
    distance: 18,
    ease: [0.16, 1, 0.3, 1],
  },
} satisfies DesignSystemConfig;
