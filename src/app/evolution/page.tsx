import { redirect } from "next/navigation";
import { designSystemRoutes } from "@/design-system/routes";

/**
 * `/evolution` is a convenience alias; the design system is the default view.
 */
export default function EvolutionIndexPage() {
  redirect(designSystemRoutes.evolution.designSystem);
}
