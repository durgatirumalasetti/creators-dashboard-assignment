import type { ReactNode } from "react";
import styles from "./FormField.module.css";

interface FormFieldProps {
  /** id of the control this label belongs to */
  htmlFor: string;
  label: string;
  children: ReactNode;
}

/** Field — label (Inter 13/16 Medium) stacked 6px above its control. */
export function FormField({ htmlFor, label, children }: FormFieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={htmlFor} className={styles.label}>
        {label}
      </label>
      {children}
    </div>
  );
}
