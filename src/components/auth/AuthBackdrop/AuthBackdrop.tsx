import { Navbar } from "@/components/landing/Navbar/Navbar";
import { Hero } from "@/components/landing/Hero/Hero";
import { cx } from "@/lib/cx";
import styles from "./AuthBackdrop.module.css";

export type BackdropOverlay = "light" | "frosted";

interface AuthBackdropProps {
  /**
   * light   = Figma "Frame 1"     — white 80%, 2px blur   (Sign In / Sign Up)
   * frosted = Figma "Desktop - 2" — white 50%, 9.3px blur (password, OTP… steps)
   */
  overlay?: BackdropOverlay;
}

/** The landing page rendered behind auth dialogs. Non-interactive. */
export function AuthBackdrop({ overlay = "light" }: AuthBackdropProps) {
  return (
    <div className={styles.backdrop} aria-hidden="true" inert>
      <Navbar />
      <Hero />
      <div className={cx(styles.overlay, styles[overlay])} />
    </div>
  );
}
