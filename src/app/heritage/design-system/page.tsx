import type { Metadata } from "next";
import { DesignSystemView } from "@/components/design-system/DesignSystemView";
import { getDesignSystem, getDesignSystemContent } from "@/design-system";

export const metadata: Metadata = {
  title: "EXPRESS Design System",
  description:
    "EXPRESS: a bold, movement-inspired postal experience for India Post, combining delivery-focused layouts, postal red and strong typography.",
};

export default function HeritageDesignSystemPage() {
  return (
    <DesignSystemView
      system={getDesignSystem("heritage")}
      content={getDesignSystemContent("heritage")}
    />
  );
}