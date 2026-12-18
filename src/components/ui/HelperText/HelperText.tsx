import type { ReactNode } from "react";
import styles from "./HelperText.module.css";

interface HelperTextProps {
  id?: string;
  children: ReactNode;
}

/** Small guidance text under a field (e.g. password requirements). */
export function HelperText({ id, children }: HelperTextProps) {
  return (
    <p id={id} className={styles.helper}>
      {children}
    </p>
  );
}
