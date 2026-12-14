import type { Metadata } from "next";
import "../styles/globals.css";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "India Post | Design Exploration",
    template: "%s — India Post Design Exploration",
  },
  description:
    "An independent design exploration of three possible digital experiences for India Post: POSTMARK, EXPRESS and NEXT.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
