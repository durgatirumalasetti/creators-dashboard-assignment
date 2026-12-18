"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CheckIcon } from "@/components/icons";
import { cx } from "@/lib/cx";
import styles from "./Toast.module.css";

/** How long a toast stays up before it hides itself. */
const TOAST_DURATION_MS = 4000;
/** Longer when it offers an action (C32 "Undo"), so there is time to reach it. */
const TOAST_WITH_ACTION_DURATION_MS = 8000;

interface ToastAction {
  label: string;
  onClick: () => void;
}

interface ToastProps {
  /** The message, or null when no toast is showing. */
  message: ReactNode | null;
  onDismiss: () => void;
  /** C32 — e.g. "Undo" after declining a request */
  action?: ToastAction;
  /** Colour override (C32 uses a brighter green than C40b) */
  className?: string;
}

/**
 * C40b/C32 — success toast, centred at the bottom of the window.
 * The live region is always rendered so screen readers announce the message when it appears.
 * The timer pauses while the pointer or keyboard focus is on the toast.
 */
export function Toast({ message, onDismiss, action, className }: ToastProps) {
  const [paused, setPaused] = useState(false);
  const duration = action ? TOAST_WITH_ACTION_DURATION_MS : TOAST_DURATION_MS;

  useEffect(() => {
    if (message === null || paused) return;
    const timer = window.setTimeout(onDismiss, duration);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss, paused, duration]);

  return (
    <div className={styles.region} role="status" aria-live="polite">
      {message !== null && (
        <div
          className={cx(styles.toast, className)}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <CheckIcon className={styles.icon} aria-hidden="true" />
          <span>{message}</span>
          {action && (
            <button
              type="button"
              className={styles.action}
              onClick={() => {
                setPaused(false);
                action.onClick();
              }}
            >
              {action.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
