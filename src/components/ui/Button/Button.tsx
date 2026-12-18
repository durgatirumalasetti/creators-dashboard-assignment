import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Button.module.css";

export type ButtonVariant =
  /* Product design system */
  | "primary"
  | "accent"
  | "social"
  | "ghost"
  | "outline"
  | "blocked"
  /* Lo-fi landing placeholders */
  | "lofiDark"
  | "lofiPrimary"
  | "lofiOutline";

export type ButtonSize = "sm" | "md" | "lg" | "xl";

/** ui = Geist Label (default); base = Inter 16/24 Medium (onboarding cards) */
export type ButtonTypeface = "ui" | "base";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  typeface?: ButtonTypeface;
  fullWidth?: boolean;
  leadingIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps & { href: string };
type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    typeface = "ui",
    fullWidth = false,
    leadingIcon,
    className,
    children,
  } = props;

  const classes = cx(
    styles.button,
    styles[variant],
    styles[size],
    typeface === "base" && styles.typefaceBase,
    fullWidth && styles.fullWidth,
    className,
  );

  const content = (
    <>
      {leadingIcon && (
        <span className={styles.icon} aria-hidden="true">
          {leadingIcon}
        </span>
      )}
      {children}
    </>
  );

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={classes}>
        {content}
      </Link>
    );
  }

  const {
    variant: _variant,
    size: _size,
    typeface: _typeface,
    fullWidth: _fullWidth,
    leadingIcon: _leadingIcon,
    className: _className,
    children: _children,
    href: _href,
    type = "button",
    ...rest
  } = props;

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
