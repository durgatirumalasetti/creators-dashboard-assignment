import type { ReactNode } from "react";
import {
  AuthBackdrop,
  type BackdropOverlay,
} from "@/components/auth/AuthBackdrop/AuthBackdrop";
import styles from "./AuthScreen.module.css";

interface AuthScreenProps {
  overlay?: BackdropOverlay;
  children: ReactNode;
}

/** Full-screen auth step: dimmed landing page behind a centered card. */
export function AuthScreen({ overlay, children }: AuthScreenProps) {
  return (
    <div className={styles.screen}>
      <AuthBackdrop overlay={overlay} />
      <main className={styles.dialogArea}>{children}</main>
    </div>
  );
}
