import type { InputHTMLAttributes } from "react";
import { cx } from "@/lib/cx";
import styles from "./TextField.module.css";

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  /** Error border weight: default 1px (create password) or strong 1.5px (incorrect password). */
  invalidEmphasis?: "default" | "strong";
  /** ui = Geist (default); base = Inter (onboarding cards) */
  typeface?: "ui" | "base";
}

/**
 * Textfield — single-line input.
 * Pair with an external label and helper/error text (not built in, per Figma spec).
 */
export function TextField({
  invalid = false,
  invalidEmphasis = "default",
  typeface = "ui",
  className,
  ...rest
}: TextFieldProps) {
  return (
    <input
      className={cx(
        styles.field,
        typeface === "base" && styles.typefaceBase,
        invalid && styles.invalid,
        invalid && invalidEmphasis === "strong" && styles.invalidStrong,
        className,
      )}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
}
