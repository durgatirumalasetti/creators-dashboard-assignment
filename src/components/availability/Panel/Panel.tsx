import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Panel.module.css";

interface PanelProps {
  title: string;
  description: string;
  /** "lg" = Weekly hours card (24px padding, 16px title); "sm" = side cards. */
  size?: "lg" | "sm";
  className?: string;
  children: ReactNode;
}

/** Bordered card with a title and a short description. */
export function Panel({
  title,
  description,
  size = "sm",
  className,
  children,
}: PanelProps) {
  const headingId = `panel-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <section
      className={cx(styles.panel, styles[size], className)}
      aria-labelledby={headingId}
    >
      <header className={styles.header}>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
        <p className={styles.description}>{description}</p>
      </header>
      {children}
    </section>
  );
}
