import type { DesignSystemConfig } from "../types";

export const evolution = {
  id: "evolution",
  name: "NEXT",
  label: "Next",
  tagline: "Postal services, made simpler",
  summary:
    "A digital-first public service experience built around accessibility, clarity and straightforward journeys across India's postal ecosystem.",
  philosophy: [
    "Design around what citizens need to accomplish.",
    "Make navigation predictable and easy to understand.",
    "Reduce cognitive load through clear service categories.",
    "Build accessible, responsive and consistent interactions.",
  ],
  bestFor:
    "Everyday postal tasks, digital service discovery and accessible citizen-facing experiences.",
  documentation: "documentation/evolution.md",
  palette: [
    { label: "Digital White", token: "--ds-color-canvas", role: "Main background" },
    { label: "Pure White", token: "--ds-color-surface", role: "Cards and panels" },
    { label: "Digital Blue", token: "--ds-color-accent", role: "Primary actions" },
    { label: "Deep Navy", token: "--ds-color-ink", role: "Primary typography" },
    { label: "Muted Slate", token: "--ds-color-ink-muted", role: "Supporting text" },
    { label: "Soft Blue", token: "--ds-color-accent-soft", role: "Highlighted surfaces" },
  ],
  typography: {
    display: "Space Grotesk",
    text: "Manrope",
    label: "JetBrains Mono",
    mono: "JetBrains Mono",
    rules: [
      "Use clean geometric typography for headings.",
      "Keep body copy simple and readable.",
      "Use consistent labels for service categories.",
      "Maintain strong contrast and visible focus states.",
    ],
  },
  layout: {
    container: "--ds-container-wide (90rem)",
    columns: 12,
    grid: "Structured service grid with predictable responsive behaviour.",
    sectionRhythm: "Consistent spacing and modular content groups.",
  },
  motion: {
    durationMs: 350,
    staggerMs: 60,
    distance: 10,
    ease: [0.2, 0, 0, 1],
  },
} satisfies DesignSystemConfig;