import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { buttonStyles, type ButtonSize, type ButtonVariant } from "./button-styles";

interface SharedButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Optional Lucide icon rendered after the label. */
  icon?: LucideIcon;
  className?: string;
}

export type ButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className">;

export type ButtonLinkProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    href: string;
    /** External destinations keep a plain anchor and open in a new tab. */
    external?: boolean;
  };

function ButtonContent({
  icon: Icon,
  children,
}: Pick<SharedButtonProps, "icon" | "children">) {
  return (
    <>
      <span>{children}</span>
      {Icon ? (
        <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      ) : null}
    </>
  );
}

/** Primary action control. Renders a real `<button>` element. */
export function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      <ButtonContent icon={icon}>{children}</ButtonContent>
    </button>
  );
}

/**
 * Navigation action with identical styling to `<Button>`.
 *
 * Internal links use `next/link` for client-side navigation. External links
 * stay as plain anchors so they can open in a new tab safely.
 */
export function ButtonLink({
  children,
  variant = "primary",
  size = "md",
  icon,
  className,
  external = false,
  ...props
}: ButtonLinkProps) {
  const classes = buttonStyles({ variant, size, className });
  const { href, ...anchorProps } = props;

  if (external) {
    return (
      <a
        className={classes}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...anchorProps}
      >
        <ButtonContent icon={icon}>{children}</ButtonContent>
      </a>
    );
  }

  return (
    <Link className={classes} href={href} {...anchorProps}>
      <ButtonContent icon={icon}>{children}</ButtonContent>
    </Link>
  );
}
