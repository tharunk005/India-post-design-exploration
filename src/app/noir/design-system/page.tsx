import type { Metadata } from "next";
import { DesignSystemView } from "@/components/design-system/DesignSystemView";
import { getDesignSystem, getDesignSystemContent } from "@/design-system";

export const metadata: Metadata = {
  title: "POSTMARK Design System",
  description:
    "POSTMARK: an archival-inspired postal experience for India Post, combining warm paper, postal red and editorial typography.",
};

export default function NoirDesignSystemPage() {
  return (
    <DesignSystemView
      system={getDesignSystem("noir")}
      content={getDesignSystemContent("noir")}
    />
  );
}