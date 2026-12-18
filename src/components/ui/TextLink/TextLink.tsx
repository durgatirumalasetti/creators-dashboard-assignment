import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./TextLink.module.css";

interface BaseProps {
  children: ReactNode;
  className?: string;
}

type TextLinkProps =
  | (BaseProps & { href: string; onClick?: never; disabled?: never })
  | (BaseProps & { href?: never; onClick: () => void; disabled?: boolean });

/**
 * Inline action — Typography/Label in the emphasis colour (e.g. "Edit", "Forgot password?").
 * Renders a link with `href`, or a button with `onClick`.
 */
export function TextLink(props: TextLinkProps) {
  const classes = cx(styles.link, props.className);

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={classes}>
        {props.children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.children}
    </button>
  );
}
