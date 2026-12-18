"use client";

import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import { cx } from "@/lib/cx";
import styles from "./OtpInput.module.css";

const NON_DIGITS = /\D/g;

interface OtpInputProps {
  /** Digits entered so far (0..length characters). */
  value: string;
  onChange: (value: string) => void;
  length: number;
  /** Accessible name per box, e.g. "Digit 1 of 6". */
  getDigitLabel: (position: number, total: number) => string;
  invalid?: boolean;
  /** id of the error message describing every box. */
  describedBy?: string;
  disabled?: boolean;
  autoFocus?: boolean;
}

/**
 * OTP Row — one 56×56 box per digit, spread edge to edge.
 * Typing advances focus, Backspace steps back, and pasting fills every box.
 */
export function OtpInput({
  value,
  onChange,
  length,
  getDigitLabel,
  invalid = false,
  describedBy,
  disabled = false,
  autoFocus = false,
}: OtpInputProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  function focusBox(index: number) {
    const target = inputs.current[Math.max(0, Math.min(index, length - 1))];
    target?.focus();
    target?.select();
  }

  /** Overwrites digits from `index` (clamped so the value stays contiguous). */
  function fillFrom(index: number, text: string) {
    const incoming = text.replace(NON_DIGITS, "");
    if (!incoming) return;
    const start = Math.min(index, value.length);
    const next = (
      value.slice(0, start) +
      incoming +
      value.slice(start + incoming.length)
    ).slice(0, length);
    onChange(next);
    focusBox(start + incoming.length);
  }

  function handleChange(index: number, raw: string) {
    const typed = raw.replace(NON_DIGITS, "");
    // SMS autofill drops the whole code into one box.
    if (typed.length >= length) fillFrom(0, typed);
    else fillFrom(index, typed.slice(-1));
  }

  function handleKeyDown(
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) {
    switch (event.key) {
      case "Backspace":
        event.preventDefault();
        if (digits[index]) {
          onChange(value.slice(0, index) + value.slice(index + 1));
        } else if (index > 0) {
          onChange(value.slice(0, index - 1));
          focusBox(index - 1);
        }
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusBox(index - 1);
        break;
      case "ArrowRight":
        event.preventDefault();
        focusBox(index + 1);
        break;
    }
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    fillFrom(index, event.clipboardData.getData("text"));
  }

  return (
    <div className={styles.row}>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputs.current[index] = element;
          }}
          className={cx(styles.digit, invalid && styles.invalid)}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={length}
          value={digit}
          disabled={disabled}
          autoFocus={autoFocus && index === 0}
          aria-label={getDigitLabel(index + 1, length)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          onFocus={(event) => event.target.select()}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
        />
      ))}
    </div>
  );
}
