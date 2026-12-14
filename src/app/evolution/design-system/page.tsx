import type { Metadata } from "next";
import { DesignSystemView } from "@/components/design-system/DesignSystemView";
import { getDesignSystem, getDesignSystemContent } from "@/design-system";

export const metadata: Metadata = {
  title: "NEXT Design System",
  description:
    "NEXT: a modern digital public-service experience for India Post, focused on accessibility, clarity and structured navigation.",
};

export default function EvolutionDesignSystemPage() {
  return (
    <DesignSystemView
      system={getDesignSystem("evolution")}
      content={getDesignSystemContent("evolution")}
    />
  );
}