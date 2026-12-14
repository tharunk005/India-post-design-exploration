import { redirect } from "next/navigation";
import { designSystemRoutes } from "@/design-system/routes";

/** `/heritage` is a convenience alias; the design system is the default view. */
export default function HeritageIndexPage() {
  redirect(designSystemRoutes.heritage.designSystem);
}
