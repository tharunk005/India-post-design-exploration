import type { DesignSystemContent } from "../types";

/**
 * Long-form content for the NOIR DESIGN SYSTEM view.
 * Colours, type values and motion numbers live in `tokens.css` and `config.ts`;
 * this file only holds the editorial explanation around them.
 */
export const noirContent = {
  usage: {
    intro:
      "NOIR is the right choice when the car should feel exclusive and still. It gives a single image or statement room to carry the page.",
    when: [
      "The page should feel exclusive, private or limited.",
      "The hero image is strong enough to carry a mostly empty composition.",
      "The content is short, editorial and confident.",
      "A launch, special edition or collector story needs gravitas.",
    ],
    avoid: [
      "Dense technical comparisons or long specification tables.",
      "High-energy motorsport storytelling; that belongs to HERITAGE.",
      "Product education that needs bright, neutral legibility at every step.",
    ],
  },
  spacing: {
    note:
      "NOIR has the most generous rhythm of the three directions. When unsure, add space rather than content. Sections should feel like separate rooms, not a continuous feed.",
    entries: [
      {
        token: "--ds-space-section-y",
        label: "Section rhythm",
        usage: "Vertical distance between full sections",
      },
      {
        token: "--ds-space-block",
        label: "Block",
        usage: "Space between related blocks inside a section",
      },
      {
        token: "--ds-space-gutter",
        label: "Gutter",
        usage: "Outer page margins",
      },
      {
        token: "--ds-space-card",
        label: "Card",
        usage: "Internal padding for panels",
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
    "Use 12 columns with wide gutters and a maximum content width of 86rem.",
    "Prefer a 7/5 hero split, or a full-bleed image with the type in the lower-left third.",
    "Align text to a strong left edge. Avoid centred body copy.",
    "Let images bleed to the edge; never float them in rounded cards.",
    "Keep decorative elements to hairlines and small champagne marks.",
    "One idea per full viewport. If a section needs two focal points, split it.",
  ],
  components: [
    {
      name: "Container",
      expression: "Wide gutters, `wide` container for hero sections",
    },
    {
      name: "Eyebrow",
      expression: "Champagne, 0.4em tracking, two to five words",
    },
    {
      name: "SectionHeading",
      expression: "Uppercase Cormorant, no more than two lines",
    },
    {
      name: "Button — primary",
      expression: "Champagne fill, obsidian label, square corners",
    },
    {
      name: "Button — secondary",
      expression: "Transparent, strong hairline, ivory label",
    },
    {
      name: "TextLink",
      expression: "Champagne label with a small arrow travel",
    },
    {
      name: "ds-card",
      expression: "Graphite, square, hairline border, deep soft shadow",
    },
    {
      name: "ds-rule",
      expression: "Quiet silver hairline",
    },
  ],
  states: [
    {
      state: "Default",
      primary: "Champagne fill, obsidian text",
      secondary: "Hairline border, ivory text",
      link: "Champagne text",
    },
    {
      state: "Hover",
      primary: "Champagne Light fill",
      secondary: "Border and text become champagne",
      link: "Champagne Light",
    },
    {
      state: "Focus",
      primary: "2px champagne outline, 3px offset",
      secondary: "Same",
      link: "Same",
    },
    {
      state: "Active",
      primary: "Champagne Light, no scale",
      secondary: "Champagne Light border",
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
      "NOIR motion is slow, weighted and cinematic. It should feel like light arriving in a darkened room, never like an interface performing.",
    choreography: [
      "Enter the hero as one slow group, not element by element.",
      "Reveal supporting sections once with a 24px rise and fade.",
      "Never animate background images or apply parallax.",
      "Use the fast duration for hover states and the base duration for entrances.",
      "Reduced motion removes translation and long fades entirely.",
    ],
  },
  accessibility: [
    "Keep body text at 16px or larger; use `ds-body` or `ds-body-lg`.",
    "Smoke text passes AA on canvas and graphite, but is not for essential fine print below 14px.",
    "Never place ivory text over a bright area of a photograph. Use a panel or reposition the image.",
    "Provide descriptive alt text for every car image; the image is content.",
    "Maintain one h1 per page, h2 for sections and h3 for cards.",
    "Do not rely on champagne alone to indicate selection; pair it with a line or label.",
    "Verify at 200% zoom and with reduced motion enabled.",
  ],
} satisfies DesignSystemContent;
