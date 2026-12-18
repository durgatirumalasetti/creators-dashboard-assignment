import type { FormHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./AuthCard.module.css";

type CardSize = "default" | "compact";

interface AuthCardProps {
  /**
   * default = 560 wide, radius 24, Elevation/MD (sign-in steps)
   * compact = 440 wide, radius 16, softer shadow (onboarding steps)
   */
  size?: CardSize;
  children: ReactNode;
}

/** Auth Card — white floating card used by every sign-in / sign-up step. */
export function AuthCard({ size = "default", children }: AuthCardProps) {
  return (
    <div className={cx(styles.card, size === "compact" && styles.compactCard)}>
      {children}
    </div>
  );
}

type SectionVariant = "primary" | "secondary" | "single" | "compact";

interface AuthCardSectionProps {
  /**
   * primary   = "Section A" (centered, 48/48/32, gap 24)
   * secondary = "Section B" (32/48/48, gap 12)
   * single    = one-section card (48 all round, gap 24, left-aligned)
   * compact   = onboarding card (48/40, gap 24, centered)
   */
  variant?: SectionVariant;
  children: ReactNode;
}

interface AuthCardFormSectionProps
  extends
    AuthCardSectionProps,
    Omit<FormHTMLAttributes<HTMLFormElement>, "className" | "children"> {}

function sectionClass(variant: SectionVariant) {
  return cx(styles.section, styles[variant]);
}

export function AuthCardSection({
  variant = "primary",
  children,
}: AuthCardSectionProps) {
  return <div className={sectionClass(variant)}>{children}</div>;
}

/** Same layout as AuthCardSection, rendered as a <form>. */
export function AuthCardFormSection({
  variant = "primary",
  children,
  ...formProps
}: AuthCardFormSectionProps) {
  return (
    <form className={sectionClass(variant)} {...formProps}>
      {children}
    </form>
  );
}
