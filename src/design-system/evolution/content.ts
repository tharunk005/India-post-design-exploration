import type { DesignSystemContent } from "../types";

/**
 * Long-form content for the E-VOLUTION DESIGN SYSTEM view.
 * Colours, type values and motion numbers live in `tokens.css` and `config.ts`;
 * this file only holds the editorial explanation around them.
 */
export const evolutionContent = {
  usage: {
    intro:
      "E-VOLUTION is the right choice when the car's capability is told through facts. It stays bright and structured while carrying dense specification, performance and engineering content.",
    when: [
      "The content is technical: specifications, performance figures, aerodynamics.",
      "The page needs to support dense information without visual stress.",
      "A modern, forward-looking product story is required.",
      "The audience values clarity and measurable detail over atmosphere.",
    ],
    avoid: [
      "A cinematic luxury reveal; that is NOIR.",
      "An archival or motorsport-history narrative; that is HERITAGE.",
      "Pages whose only content is a single atmospheric image.",
    ],
  },
  spacing: {
    note:
      "E-VOLUTION keeps a steadier rhythm than the other two directions. Differences between sections come from structure and content density, not dramatic spacing changes. Internal padding stays consistent so spec tables align across the page.",
    entries: [
      {
        token: "--ds-space-section-y",
        label: "Section rhythm",
        usage: "Measured distance between sections",
      },
      {
        token: "--ds-space-block",
        label: "Block",
        usage: "Space between related data blocks",
      },
      {
        token: "--ds-space-gutter",
        label: "Gutter",
        usage: "Outer page margins",
      },
      {
        token: "--ds-space-card",
        label: "Card / table",
        usage: "Internal padding for data surfaces",
      },
      {
        token: "--ds-space-button-x",
        label: "Control width",
        usage: "Horizontal button padding",
      },
      {
        token: "--ds-space-button-y",
        label: "Control height",
        usage: "Vertical button padding",
      },
    ],
  },
  layoutRules: [
    "Use 12 columns on an 8px baseline with a maximum content width of 90rem.",
    "Prefer a 6/6 hero split with type left and a technical image right.",
    "Use full-width spec tables with aligned numeric columns.",
    "Try a 4/4/4 card row for three capabilities.",
    "Reserve one navy inverse section for headline performance data.",
    "Align elements to the grid; optical alignment is acceptable only for type.",
    "Keep image aspect ratios consistent within a section.",
  ],
  components: [
    {
      name: "Container",
      expression: "Wide structured container, `wide` for tables",
    },
    {
      name: "Eyebrow",
      expression: "Electric blue mono label, 0.16em tracking",
    },
    {
      name: "SectionHeading",
      expression: "Space Grotesk heading plus factual intro",
    },
    {
      name: "Button — primary",
      expression: "Electric blue fill, white label, 2px radius",
    },
    {
      name: "Button — secondary",
      expression: "Hairline border, navy label",
    },
    {
      name: "TextLink",
      expression: "Blue label with a small arrow travel",
    },
    {
      name: "ds-card",
      expression: "White, 12px radius, hairline border, soft shadow",
    },
    {
      name: "ds-rule",
      expression: "Cool grey hairline used as a grid line",
    },
  ],
  states: [
    {
      state: "Default",
      primary: "Electric blue fill, white text",
      secondary: "Hairline border, navy text",
      link: "Electric blue label",
    },
    {
      state: "Hover",
      primary: "Deep blue fill",
      secondary: "Border becomes blue, text blue",
      link: "Deep blue",
    },
    {
      state: "Focus",
      primary: "2px blue outline, 3px offset",
      secondary: "Same",
      link: "Same",
    },
    {
      state: "Active",
      primary: "Deep blue, no scale",
      secondary: "Blue border",
      link: "Same",
    },
    {
      state: "Disabled",
      primary: "40% opacity, no pointer events",
      secondary: "Same",
      link: "Remove instead of disabling",
    },
  ],
  motion: {
    note:
      "E-VOLUTION motion confirms a state change and then gets out of the way. Data should appear quickly and remain readable even when animation is unavailable.",
    choreography: [
      "Enter with a short 10px rise and fade, once, on first view.",
      "Stagger at most four items; data should appear quickly.",
      "Use the fast duration for hover and focus transitions.",
      "Charts and counters may animate once, but the final value must be readable immediately.",
      "No looping animation, shimmer, skeleton pulse or auto-playing carousel.",
      "Reduced motion removes travel and leaves a fully readable layout.",
    ],
  },
  accessibility: [
    "Body text is 16px minimum; spec tables must not shrink below 14px.",
    "Cool grey is acceptable for supporting text but not essential fine print below 14px.",
    "Never communicate a value, trend or state with colour alone.",
    "Tables use real `table`, `th` and `caption` elements with scope attributes where needed.",
    "Units belong in the markup, not in an image. Screen readers must hear \"610 PS\", not \"610\".",
    "Charts require a text alternative or data table.",
    "Maintain one h1 per page; verify at 200% zoom and with reduced motion enabled.",
  ],
} satisfies DesignSystemContent;
