import type { AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type TextLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "children" | "href"
> & {
  children: ReactNode;
  href: string;
  /** Set for cross-site destinations. */
  external?: boolean;
  className?: string;
};

/**
 * Inline editorial link with a small directional cue.
 * Uses the variant's accent tokens, so it reads correctly in every direction.
 *
 * Internal links use `next/link`; external links render a safe plain anchor.
 */
export function TextLink({
  children,
  href,
  external = false,
  className,
  ...props
}: TextLinkProps) {
  const classes = cn(
    "ds-button-label ds-transition group inline-flex items-center gap-2 text-accent hover:text-accent-strong",
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        className="size-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </>
  );

  if (external) {
    return (
      <a
        className={classes}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} {...props}>
      {content}
    </Link>
  );
}
