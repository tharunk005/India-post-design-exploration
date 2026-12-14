import {
  Archivo,
  Cormorant_Garamond,
  Inter,
  JetBrains_Mono,
  Manrope,
  Newsreader,
  Space_Grotesk,
} from "next/font/google";

/**
 * Fonts are downloaded and self-hosted at build time by `next/font`.
 *
 * Each family exposes a CSS variable. The design-system token files map those
 * variables to semantic roles (`--ds-font-display`, `--ds-font-text`, ...), so
 * components never reference a font family by name.
 *
 * For now every family is loaded in the root layout because the project has a
 * single index route. When the three landing pages become separate routes,
 * move each family into its route-group layout to reduce payload per page.
 */

const noirDisplay = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const noirText = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const heritageDisplay = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const heritageText = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const evolutionDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const evolutionText = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const evolutionMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/** Applied to `<html>` so every font variable is available to the token files. */
export const fontVariableClassName = [
  noirDisplay.variable,
  noirText.variable,
  heritageDisplay.variable,
  heritageText.variable,
  evolutionDisplay.variable,
  evolutionText.variable,
  evolutionMono.variable,
].join(" ");
