"use client";

import { useEffect, useState } from "react";
import styles from "./ResendCountdown.module.css";

const SECONDS_PER_MINUTE = 60;
const TICK_MS = 1000;
const PAD_WIDTH = 2;

/** 30 → "00:30" */
function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const seconds = totalSeconds % SECONDS_PER_MINUTE;
  return [minutes, seconds]
    .map((part) => String(part).padStart(PAD_WIDTH, "0"))
    .join(":");
}

interface ResendCountdownProps {
  prompt: string;
  /** Text while waiting, e.g. (t) => `Resend in ${t}`. */
  countdownLabel: (time: string) => string;
  actionLabel: string;
  cooldownSeconds: number;
  onResend: () => Promise<void>;
}

/**
 * Resend Wrap — Caption line "Didn't get a code? Resend in 00:30".
 * When the timer reaches zero the second part becomes a button that resends and restarts it.
 */
export function ResendCountdown({
  prompt,
  countdownLabel,
  actionLabel,
  cooldownSeconds,
  onResend,
}: ResendCountdownProps) {
  const [remaining, setRemaining] = useState(cooldownSeconds);
  const [sending, setSending] = useState(false);
  const waiting = remaining > 0;

  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => setRemaining((value) => value - 1), TICK_MS);
    return () => clearTimeout(timer);
  }, [waiting, remaining]);

  async function handleResend() {
    setSending(true);
    try {
      await onResend();
      setRemaining(cooldownSeconds);
    } finally {
      setSending(false);
    }
  }

  return (
    <p className={styles.wrap}>
      <span className={styles.prompt}>{prompt}</span>
      {waiting ? (
        <span className={styles.action} role="timer">
          {countdownLabel(formatTime(remaining))}
        </span>
      ) : (
        <button
          type="button"
          className={styles.action}
          onClick={handleResend}
          disabled={sending}
        >
          {actionLabel}
        </button>
      )}
    </p>
  );
}
