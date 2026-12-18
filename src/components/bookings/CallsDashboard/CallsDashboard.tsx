"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { AiAgentBanner } from "@/components/bookings/AiAgentBanner/AiAgentBanner";
import { CallStats } from "@/components/bookings/CallStats/CallStats";
import { DeclineRequestModal } from "@/components/bookings/DeclineRequestModal/DeclineRequestModal";
import { NextCallCard } from "@/components/bookings/NextCallCard/NextCallCard";
import { RequestCard } from "@/components/bookings/RequestCard/RequestCard";
import { RequestDetailsPanel } from "@/components/bookings/RequestDetailsPanel/RequestDetailsPanel";
import { UpcomingCalls } from "@/components/bookings/UpcomingCalls/UpcomingCalls";
import { CalendarIcon, CaretRightIcon } from "@/components/icons";
import { Toast } from "@/components/ui/Toast/Toast";
import { ROUTES } from "@/constants/routes";
import { CALLS_CONTENT } from "@/content/dashboard";
import {
  formatInr,
  minutesToRespond,
  nextCall,
  sortCalls,
} from "@/lib/calls";
import type {
  CallRequest,
  CallStat,
  LocalMoment,
  UpcomingCall,
} from "@/types/bookings";
import { useTickingMoment } from "@/lib/useTickingMoment";
import styles from "./CallsDashboard.module.css";

const copy = CALLS_CONTENT;

/** Actions whose screens (lobby, call details, past calls…) come in later frames. */
const notBuiltYet = () => {};

interface CallsDashboardProps {
  now: LocalMoment;
  /** Creator’s time zone short name, "IST" (shown in the details panel) */
  zone: string;
  stats: readonly CallStat[];
  initialRequests: readonly CallRequest[];
  initialUpcoming: readonly UpcomingCall[];
}

/** C48 — Bookings once set up: requests to answer, upcoming calls and the next call. */
export function CallsDashboard({
  now: initialNow,
  zone,
  stats,
  initialRequests,
  initialUpcoming,
}: CallsDashboardProps) {
  const now = useTickingMoment(initialNow);
  const [requests, setRequests] = useState(initialRequests);
  const [upcoming, setUpcoming] = useState(() => sortCalls(initialUpcoming));
  const requestsHeading = useRef<HTMLHeadingElement>(null);
  const upcomingHeading = useRef<HTMLHeadingElement>(null);

  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [declineId, setDeclineId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  /** C32 / C49 — puts back what the last decline or cancel-all removed (the toast’s Undo) */
  const [undo, setUndo] = useState<(() => void) | null>(null);
  const hideToast = useCallback(() => {
    setToast(null);
    setUndo(null);
  }, []);

  const next = nextCall(now, upcoming);
  const detailsFor = requests.find((item) => item.id === detailsId);
  const declineFor = requests.find((item) => item.id === declineId);

  /** The card (and the focused button) is gone — keep the keyboard user in the same place. */
  function focusAfterRemoving(remaining: readonly CallRequest[]) {
    requestAnimationFrame(() =>
      (remaining.length ? requestsHeading : upcomingHeading).current?.focus(),
    );
  }

  /** C36 — the fan is refunded and the slot frees up. Reason, note and link go to the fan (no backend yet). */
  function decline(request: CallRequest) {
    const remaining = requests.filter((item) => item.id !== request.id);
    setDeclineId(null);
    setDetailsId(null);
    setRequests(remaining);
    const index = requests.indexOf(request);
    /* C32 — Undo: the request returns to its place and the refund is called off (no backend yet). */
    setUndo(() => () => {
      setRequests((current) => {
        const next = [...current];
        next.splice(Math.min(index, next.length), 0, request);
        return next;
      });
      requestAnimationFrame(() => requestsHeading.current?.focus());
    });
    setToast(
      copy.decline.toast(request.name.split(" ")[0], formatInr(request.price)),
    );
    focusAfterRemoving(remaining);
  }

  /** C49 — "Cancel all upcoming calls" from any row’s ⋯: every upcoming call is cancelled and refunded (no backend yet). */
  function cancelAll() {
    const cancelled = upcoming;
    setUpcoming([]);
    setUndo(() => () => {
      setUpcoming((current) => sortCalls([...cancelled, ...current]));
      requestAnimationFrame(() => upcomingHeading.current?.focus());
    });
    setToast(copy.upcoming.cancelAllToast(cancelled.length));
    requestAnimationFrame(() => requestsHeading.current?.focus());
  }

  function undoLast() {
    if (!undo) return;
    undo();
    hideToast();
  }

  function accept(request: CallRequest) {
    const remaining = requests.filter((item) => item.id !== request.id);
    setDetailsId(null);
    setRequests(remaining);
    const { id, name, kind, date, start, duration, price } = request;
    setUpcoming((calls) =>
      sortCalls([...calls, { id, name, kind, date, start, duration, price }]),
    );
    focusAfterRemoving(remaining);
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1 className={styles.title}>{copy.title}</h1>
          <p className={styles.subtitle}>{copy.subtitle}</p>
        </div>
        <Link href={ROUTES.bookingsAvailability} className={styles.manage}>
          <CalendarIcon className={styles.manageIcon} aria-hidden="true" />
          {copy.manageLabel}
        </Link>
      </header>

      <CallStats stats={stats} />

      <div className={styles.body}>
        <div className={styles.main}>
          <div className={styles.toolbar}>
            <button
              type="button"
              className={styles.pastLink}
              onClick={notBuiltYet}
            >
              {copy.pastCallsLabel}
              <CaretRightIcon className={styles.caret} aria-hidden="true" />
            </button>
          </div>

          {requests.length > 0 && (
            <section
              className={styles.section}
              aria-labelledby="needs-response"
            >
              <div className={styles.sectionHead}>
                <h2
                  id="needs-response"
                  ref={requestsHeading}
                  tabIndex={-1}
                  className={styles.sectionTitle}
                >
                  {copy.requests.title}
                  <span className={styles.count}>{requests.length}</span>
                </h2>
                <p className={styles.sectionNote}>{copy.requests.expiryNote}</p>
              </div>
              {requests.map((request) => (
                <RequestCard
                  key={request.id}
                  request={request}
                  minutesLeft={minutesToRespond(now, request)}
                  onAccept={() => accept(request)}
                  selected={request.id === detailsId}
                  onDecline={() => setDeclineId(request.id)}
                  onViewDetails={() => setDetailsId(request.id)}
                />
              ))}
            </section>
          )}

          {upcoming.length > 0 && (
            <section
              className={styles.section}
              aria-labelledby="upcoming-calls"
            >
              <div className={styles.sectionHead}>
                <h2
                  id="upcoming-calls"
                  ref={upcomingHeading}
                  tabIndex={-1}
                  className={styles.sectionTitle}
                >
                  {copy.upcoming.title}
                  <span className={styles.count}>{upcoming.length}</span>
                </h2>
              </div>
              <UpcomingCalls
                now={now}
                calls={upcoming}
                onJoin={notBuiltYet}
                onDetails={notBuiltYet}
                onCancelAll={cancelAll}
              />
            </section>
          )}
        </div>

        {/* C1 / C50: the stat row up top replaced the side stat cards — the column is just the next call and the AI banner. */}
        <div className={styles.side}>
          {next && <NextCallCard now={now} call={next} onJoin={notBuiltYet} />}
          <AiAgentBanner onViewAll={notBuiltYet} />
        </div>
      </div>

      {detailsFor && (
        <RequestDetailsPanel
          request={detailsFor}
          minutesLeft={minutesToRespond(now, detailsFor)}
          zone={zone}
          onAccept={() => accept(detailsFor)}
          onDecline={() => setDeclineId(detailsFor.id)}
          onClose={() => setDetailsId(null)}
        />
      )}
      {/* Opened after the panel, so it stacks above it in the top layer */}
      {declineFor && (
        <DeclineRequestModal
          request={declineFor}
          onConfirm={() => decline(declineFor)}
          onCancel={() => setDeclineId(null)}
        />
      )}
      <Toast
        message={toast}
        onDismiss={hideToast}
        className={styles.toast}
        action={
          undo
            ? { label: copy.decline.undoLabel, onClick: undoLast }
            : undefined
        }
      />
    </div>
  );
}
