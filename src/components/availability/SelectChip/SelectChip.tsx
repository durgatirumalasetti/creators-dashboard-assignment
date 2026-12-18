import type { ReactNode, SelectHTMLAttributes } from "react";
import { CaretDownIcon } from "@/components/icons";
import { cx } from "@/lib/cx";
import styles from "./SelectChip.module.css";

interface SelectChipProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** "chip" = grey booking-rule select; "outline" = white bordered time-zone select. */
  variant?: "chip" | "outline";
  leadingIcon?: ReactNode;
}

/** A native <select> styled as the Figma "Select" — keyboard and screen-reader friendly. */
export function SelectChip({
  variant = "chip",
  leadingIcon,
  className,
  children,
  ...rest
}: SelectChipProps) {
  return (
    <span className={cx(styles.wrap, styles[variant], className)}>
      {leadingIcon && (
        <span className={styles.leading} aria-hidden="true">
          {leadingIcon}
        </span>
      )}
      <select className={styles.select} {...rest}>
        {children}
      </select>
      <CaretDownIcon className={styles.caret} aria-hidden="true" />
    </span>
  );
}
