import type { DesignSystemConfig } from "../types";

export const heritage = {
  id: "heritage",
  name: "EXPRESS",
  label: "Express",
  tagline: "Every delivery in motion",
  summary:
    "A high-energy delivery experience where bold postal red, route graphics and decisive service actions make sending and tracking feel immediate.",
  philosophy: [
    "Make the next action unmistakably clear.",
    "Use movement and route graphics to communicate delivery.",
    "Build hierarchy through bold typography and strong contrast.",
    "Keep tracking and booking at the centre of the experience.",
  ],
  bestFor:
    "High-volume delivery journeys, Speed Post discovery and action-oriented parcel services.",
  documentation: "documentation/heritage.md",
  palette: [
    { label: "Signal White", token: "--ds-color-canvas", role: "Main background" },
    { label: "Paper White", token: "--ds-color-surface", role: "Content panels" },
    { label: "Postal Red", token: "--ds-color-accent", role: "Primary actions" },
    { label: "Deep Navy", token: "--ds-color-secondary", role: "Strong contrast" },
    { label: "Signal Yellow", token: "--ds-color-signal", role: "Highlights" },
    { label: "Delivery Ink", token: "--ds-color-ink", role: "Primary typography" },
  ],
  typography: {
    display: "Archivo",
    text: "Newsreader",
    label: "Archivo",
    mono: "Archivo",
    rules: [
      "Use bold uppercase headlines for urgency and clarity.",
      "Use editorial body text for supporting information.",
      "Make service actions visually dominant.",
      "Use route numbers and labels as functional details.",
    ],
  },
  layout: {
    container: "--ds-container-wide (84rem)",
    columns: 12,
    grid: "Bold asymmetric compositions with route-inspired horizontal movement.",
    sectionRhythm: "Compact, energetic sections with strong visual breaks.",
  },
  motion: {
    durationMs: 420,
    staggerMs: 75,
    distance: 14,
    ease: [0.22, 1, 0.36, 1],
  },
} satisfies DesignSystemConfig;