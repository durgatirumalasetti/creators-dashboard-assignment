import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./FieldHeader.module.css";

interface FieldHeaderProps {
  htmlFor: string;
  label: string;
  action?: {
    label: string;
    href: string;
    icon?: ReactNode;
  };
}

/** Row above a Textfield: label on the left, optional link action on the right. */
export function FieldHeader({ htmlFor, label, action }: FieldHeaderProps) {
  return (
    <div className={styles.row}>
      <label htmlFor={htmlFor} className={styles.label}>
        {label}
      </label>
      {action && (
        <Link href={action.href} className={styles.action}>
          {action.icon && <span className={styles.icon}>{action.icon}</span>}
          {action.label}
        </Link>
      )}
    </div>
  );
}
