"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import {
  CalendarIcon,
  ClockIcon,
  PhoneIcon,
  VideoCameraIcon,
  WalletIcon,
  XIcon,
} from "@/components/icons";
import { CALLS_CONTENT } from "@/content/dashboard";
import { formatHoursLeft, formatInr, formatMonthYear } from "@/lib/calls";
import { formatDayShort } from "@/lib/dates";
import { formatTimeRange } from "@/lib/time";
import type { CallRequest } from "@/types/bookings";
import styles from "./RequestDetailsPanel.module.css";

const copy = CALLS_CONTENT.requestPanel;
const requests = CALLS_CONTENT.requests;

interface RequestDetailsPanelProps {
  request: CallRequest;
  minutesLeft: number;
  /** Creator's time zone short name, "IST" */
  zone: string;
  onAccept: () => void;
  onDecline: () => void;
  onClose: () => void;
}

/**
 * C23 — "View details" on a fan request: who's asking, when, the payment held, and their message.
 * A modal <dialog> pinned right; Esc, the scrim and ✕ close it, and the browser returns focus to "View details".
 */
export function RequestDetailsPanel({
  request,
  minutesLeft,
  zone,
  onAccept,
  onDecline,
  onClose,
}: RequestDetailsPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstName = request.name.split(" ")[0];
  const KindIcon = request.kind === "video" ? VideoCameraIcon : PhoneIcon;
  const range = formatTimeRange(
    request.start,
    request.start + request.duration,
  );
  const titleId = `request-panel-${request.id}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    // React detaches the dialog before this cleanup runs, so the browser can’t restore focus itself.
    const opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener?.isConnected) opener.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.panel}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.inner}>
        <header className={styles.head}>
          <span className={styles.avatar} aria-hidden="true">
            {request.name.charAt(0)}
          </span>
          <div className={styles.who}>
            <h2 id={titleId} className={styles.name}>
              {request.name}
            </h2>
            <p className={styles.handle}>
              {request.handle} ·{" "}
              {copy.fanSince(formatMonthYear(request.fanSince))}
            </p>
            <p className={styles.chips}>
              <span className={styles.historyChip}>{request.history}</span>
              <span className={styles.respondChip}>
                <ClockIcon className={styles.chipIcon} aria-hidden="true" />
                {requests.respondIn(formatHoursLeft(minutesLeft))}
              </span>
            </p>
          </div>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label={copy.closeLabel}
          >
            <XIcon className={styles.closeIcon} aria-hidden="true" />
          </button>
        </header>

        <hr className={styles.divider} />

        <dl className={styles.details}>
          <div className={styles.row}>
            <span className={styles.tile} aria-hidden="true">
              <KindIcon className={styles.tileIcon} />
            </span>
            <div className={styles.text}>
              <dt className={styles.label}>{copy.callLabel}</dt>
              <dd className={styles.value}>
                {copy.callValue(
                  CALLS_CONTENT.kinds[request.kind],
                  request.duration,
                )}
              </dd>
            </div>
          </div>
          <div className={styles.row}>
            <span className={styles.tile} aria-hidden="true">
              <CalendarIcon className={styles.tileIcon} />
            </span>
            <div className={styles.text}>
              <dt className={styles.label}>{copy.whenLabel}</dt>
              <dd className={styles.value}>
                {copy.whenValue(formatDayShort(request.date), range, zone)}
              </dd>
              {request.otherRequestsForSlot ? (
                <dd className={styles.note}>
                  {copy.slotConflict(request.otherRequestsForSlot)}
                </dd>
              ) : null}
            </div>
          </div>
          <div className={styles.row}>
            <span className={styles.tile} aria-hidden="true">
              <WalletIcon className={styles.tileIcon} />
            </span>
            <div className={styles.text}>
              <dt className={styles.label}>{copy.paymentLabel}</dt>
              <dd className={styles.value}>
                {copy.paid(formatInr(request.price))}
              </dd>
              <dd className={styles.note}>{copy.paymentNote(firstName)}</dd>
            </div>
          </div>
        </dl>

        {request.message ? (
          <figure className={styles.message}>
            <figcaption className={styles.messageLabel}>
              {copy.messageFrom(firstName)}
            </figcaption>
            <blockquote className={styles.messageText}>
              {copy.quote(request.message)}
            </blockquote>
          </figure>
        ) : null}

        <footer className={styles.footer}>
          <button type="button" className={styles.decline} onClick={onDecline}>
            {requests.declineLabel}
          </button>
          <button type="button" className={styles.accept} onClick={onAccept}>
            {requests.acceptLabel}
          </button>
        </footer>
      </div>
    </dialog>
  );
}
