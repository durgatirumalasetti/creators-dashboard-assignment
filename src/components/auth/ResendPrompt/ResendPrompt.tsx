"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./ResendPrompt.module.css";

type ResendPromptProps = {
  prompt: string;
  actionLabel: string;
} &
  /** Navigates (e.g. back to the reset-request step, per the Figma prototype link). */
  (
    | { href: string; onResend?: never }
    /** Resends in place. */
    | { onResend: () => Promise<void>; href?: never }
  );

/** Footnote line such as "Didn't get it? Resend link" — the action part is interactive. */
export function ResendPrompt({
  prompt,
  actionLabel,
  href,
  onResend,
}: ResendPromptProps) {
  const [sending, setSending] = useState(false);

  async function handleClick() {
    if (!onResend) return;
    setSending(true);
    try {
      await onResend();
    } finally {
      setSending(false);
    }
  }

  return (
    <p className={styles.footnote} aria-live="polite">
      {prompt}{" "}
      {href ? (
        <Link href={href} className={styles.action}>
          {actionLabel}
        </Link>
      ) : (
        <button
          type="button"
          className={styles.action}
          onClick={handleClick}
          disabled={sending}
        >
          {actionLabel}
        </button>
      )}
    </p>
  );
}
