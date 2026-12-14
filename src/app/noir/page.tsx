import { redirect } from "next/navigation";
import { designSystemRoutes } from "@/design-system/routes";

/** `/noir` is a convenience alias; the design system is the default view. */
export default function NoirIndexPage() {
  redirect(designSystemRoutes.noir.designSystem);
}
