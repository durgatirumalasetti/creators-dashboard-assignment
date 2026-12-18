import { WarningIcon } from "@/components/icons";
import { cx } from "@/lib/cx";
import styles from "./ErrorMessage.module.css";

interface ErrorMessageProps {
  id?: string;
  children: string;
  /** Figma colours the warning red for "required" but ink for the upload error. */
  iconTone?: "error" | "neutral";
  /**
   * upload — under the avatar: 16px icon, centred, dark-red text.
   * field — under a textfield: 14px icon, left-aligned, field-error red text.
   */
  variant?: "upload" | "field";
}

/** Inline error — Warning icon (16) + Inter 12/15 red text, gap 6. Announced on appear. */
export function ErrorMessage({
  id,
  children,
  iconTone = "error",
  variant = "upload",
}: ErrorMessageProps) {
  return (
    <p id={id} className={cx(styles.message, styles[variant])} role="alert">
      <WarningIcon
        className={cx(
          styles.icon,
          iconTone === "neutral" && styles.iconNeutral,
        )}
      />
      {children}
    </p>
  );
}
