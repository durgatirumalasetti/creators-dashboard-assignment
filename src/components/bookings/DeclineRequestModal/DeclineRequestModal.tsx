"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import { CheckIcon, WalletIcon, XIcon } from "@/components/icons";
import { CALLS_CONTENT } from "@/content/dashboard";
import { formatInr } from "@/lib/calls";
import { formatDayShort } from "@/lib/dates";
import { formatTime } from "@/lib/time";
import type { CallRequest } from "@/types/bookings";
import styles from "./DeclineRequestModal.module.css";

const copy = CALLS_CONTENT.decline;

export type DeclineReason = keyof typeof copy.reasons;

export interface DeclineDetails {
  reason: DeclineReason;
  message: string;
  sendBookingLink: boolean;
}

interface DeclineRequestModalProps {
  request: CallRequest;
  onConfirm: (details: DeclineDetails) => void;
  onCancel: () => void;
}

/**
 * C36 — confirm declining a fan's request, with a reason, an optional note and the refund spelled out.
 * Esc, the scrim, ✕ and Cancel all leave the request untouched.
 */
export function DeclineRequestModal({
  request,
  onConfirm,
  onCancel,
}: DeclineRequestModalProps) {
  const ids = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const [reason, setReason] = useState<DeclineReason>("unavailable");
  const [message, setMessage] = useState("");
  const [sendBookingLink, setSendBookingLink] = useState(true);

  const firstName = request.name.split(" ")[0];
  const price = formatInr(request.price);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    // React detaches the dialog before this cleanup runs, so the browser can’t restore focus itself.
    const opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    dialog.showModal();
    // The frame opens with the note in focus: the reason already has a sensible default.
    messageRef.current?.focus();
    return () => {
      dialog.close();
      if (opener?.isConnected) opener.focus();
    };
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    onConfirm({ reason, message: message.trim(), sendBookingLink });
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={`${ids}-title`}
      aria-describedby={`${ids}-summary`}
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <form className={styles.card} onSubmit={submit}>
        <header className={styles.head}>
          <div className={styles.heading}>
            <h2 id={`${ids}-title`} className={styles.title}>
              {copy.title(firstName)}
            </h2>
            <p id={`${ids}-summary`} className={styles.summary}>
              {copy.summary(
                formatDayShort(request.date),
                formatTime(request.start),
                CALLS_CONTENT.kinds[request.kind],
                request.duration,
                price,
              )}
            </p>
          </div>
          <button
            type="button"
            className={styles.close}
            onClick={onCancel}
            aria-label={copy.closeLabel}
          >
            <XIcon className={styles.closeIcon} aria-hidden="true" />
          </button>
        </header>

        <fieldset className={styles.reasons}>
          <legend className={styles.label}>{copy.reasonLabel}</legend>
          <div className={styles.chips}>
            {(Object.keys(copy.reasons) as DeclineReason[]).map((key) => (
              <label key={key} className={styles.chip}>
                <input
                  type="radio"
                  name={`${ids}-reason`}
                  value={key}
                  checked={reason === key}
                  onChange={() => setReason(key)}
                  className={styles.radio}
                />
                {copy.reasons[key]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className={styles.field}>
          <label htmlFor={`${ids}-message`} className={styles.labelRow}>
            <span className={styles.label}>{copy.messageLabel(firstName)}</span>
            <span className={styles.optional}>{copy.optional}</span>
          </label>
          <p id={`${ids}-hint`} className={styles.hint}>
            {copy.messageHint(firstName)}
          </p>
          <div className={styles.box}>
            <textarea
              ref={messageRef}
              id={`${ids}-message`}
              className={styles.textarea}
              rows={2}
              maxLength={copy.messageMax}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={copy.messagePlaceholder(firstName)}
              aria-describedby={`${ids}-hint ${ids}-count`}
            />
            <p id={`${ids}-count`} className={styles.counter}>
              {copy.counter(message.length, copy.messageMax)}
            </p>
          </div>
        </div>

        <label className={styles.check}>
          <input
            type="checkbox"
            checked={sendBookingLink}
            onChange={(event) => setSendBookingLink(event.target.checked)}
            className={styles.checkInput}
            aria-describedby={`${ids}-link-hint`}
          />
          <span className={styles.checkBox} aria-hidden="true">
            <CheckIcon className={styles.checkIcon} />
          </span>
          <span className={styles.checkText}>
            <span className={styles.checkLabel}>
              {copy.sendLinkLabel(firstName)}
            </span>
            <span id={`${ids}-link-hint`} className={styles.checkHint}>
              {copy.sendLinkHint}
            </span>
          </span>
        </label>

        <p className={styles.note}>
          <WalletIcon className={styles.noteIcon} aria-hidden="true" />
          {copy.refundNote(firstName, price)}
        </p>

        <footer className={styles.footer}>
          <button type="button" className={styles.cancel} onClick={onCancel}>
            {copy.cancelLabel}
          </button>
          <button type="submit" className={styles.confirm}>
            {copy.confirmLabel}
          </button>
        </footer>
      </form>
    </dialog>
  );
}
