import type { DesignSystemContent } from "../types";

/**
 * Long-form content for the HERITAGE DESIGN SYSTEM view.
 * Colours, type values and motion numbers live in `tokens.css` and `config.ts`;
 * this file only holds the editorial explanation around them.
 */
export const heritageContent = {
  usage: {
    intro:
      "HERITAGE is the right choice when the car's story has already been earned. It borrows the grammar of printed motorsport: bold headlines, exposed rules, numbered references and captions that behave like archive annotations.",
    when: [
      "The story is about lineage, motorsport, craft or endurance.",
      "The content benefits from editorial sequencing and captions.",
      "The page can support bold, oversized headlines.",
      "A warmer, more human tone is needed than E-VOLUTION allows.",
    ],
    avoid: [
      "A restrained luxury reveal; that is NOIR.",
      "Dense live telemetry or a product configurator.",
      "Minimal interfaces where editorial rules would become noise.",
    ],
  },
  spacing: {
    note:
      "HERITAGE rhythm is tighter than NOIR because editorial pages contain more elements. Spacing separates arguments, not just blocks. Use rules as punctuation.",
    entries: [
      {
        token: "--ds-space-section-y",
        label: "Section rhythm",
        usage: "Vertical distance between editorial sections",
      },
      {
        token: "--ds-space-block",
        label: "Block",
        usage: "Space between related arguments",
      },
      {
        token: "--ds-space-gutter",
        label: "Gutter",
        usage: "Outer page margins",
      },
      {
        token: "--ds-space-card",
        label: "Panel",
        usage: "Internal padding for paper panels",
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
    "Use 12 columns with a maximum content width of 84rem.",
    "Expose the grid with horizontal rules between sections and above captions.",
    "Try an 8-column headline with a 3-column caption offset to the right.",
    "Offset images vertically instead of centring them in their column.",
    "Keep captions close to their image, separated by a short rule or red tick.",
    "Use one navy inverse section for a strong technical or heritage block.",
  ],
  components: [
    {
      name: "Container",
      expression: "Wide editorial container with tight gutters",
    },
    {
      name: "Eyebrow",
      expression: "Racing red, uppercase Archivo, 0.18em tracking",
    },
    {
      name: "SectionHeading",
      expression: "Heavy uppercase headline plus serif intro",
    },
    {
      name: "Button — primary",
      expression: "Racing red fill, ivory label, square",
    },
    {
      name: "Button — secondary",
      expression: "Ink hairline, ink label, square",
    },
    {
      name: "TextLink",
      expression: "Racing red label with arrow travel",
    },
    {
      name: "ds-card",
      expression: "Paper, square, hairline border, hard print shadow",
    },
    {
      name: "ds-rule",
      expression: "Ink hairline used as structural punctuation",
    },
  ],
  states: [
    {
      state: "Default",
      primary: "Racing red fill, ivory text",
      secondary: "Ink hairline, ink text",
      link: "Racing red label",
    },
    {
      state: "Hover",
      primary: "Deep racing red fill",
      secondary: "Border becomes red, text red",
      link: "Deep racing red",
    },
    {
      state: "Focus",
      primary: "2px red outline, 3px offset",
      secondary: "Same",
      link: "Same",
    },
    {
      state: "Active",
      primary: "Deep red, no movement",
      secondary: "Deep red border",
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
      "HERITAGE motion is quick and mechanical. Editorial interfaces change colour, not position; transitions should feel immediate rather than soft.",
    choreography: [
      "Use a short fade with a 14px rise for image and text blocks.",
      "Stagger a maximum of three siblings; more feels like a slideshow.",
      "Let rules and captions appear with their block, not separately.",
      "Complete hover changes in 140ms.",
      "No looping animation, ticker or animated underline.",
      "Reduced motion removes travel and leaves an instant, readable layout.",
    ],
  },
  accessibility: [
    "Body size is 17px by default; do not reduce editorial paragraphs below 16px.",
    "Ink on ivory and ivory on navy pass AAA. Clay on ivory passes AA.",
    "Racing red passes AA at normal size but sits close to the threshold; use ink for fine print.",
    "Never use signal yellow as text on ivory. Use it only as a mark behind ink.",
    "Caption associations belong in `figure` and `figcaption` when paired with an image.",
    "Maintain heading order and do not set entire paragraphs in uppercase.",
    "At 200% zoom, rules and offsets must not cause horizontal scrolling.",
  ],
} satisfies DesignSystemContent;
