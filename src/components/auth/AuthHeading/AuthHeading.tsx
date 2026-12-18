import { cx } from "@/lib/cx";
import styles from "./AuthHeading.module.css";

type HeadingVariant = "welcome" | "step";

interface AuthHeadingProps {
  title: string;
  subtitle?: string;
  /**
   * welcome = centered, Typography/Subheading Large (20/28 SemiBold)
   * step    = left-aligned, Typography/Subheading (18/28 Medium)
   */
  variant?: HeadingVariant;
}

/** Heading Group — title + Body subtitle with a 4px gap. */
export function AuthHeading({
  title,
  subtitle,
  variant = "welcome",
}: AuthHeadingProps) {
  return (
    <div className={cx(styles.group, styles[variant])}>
      <h1 className={styles.title}>{title}</h1>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
