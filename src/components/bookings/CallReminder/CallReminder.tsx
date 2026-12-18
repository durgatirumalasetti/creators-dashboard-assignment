"use client";

import { useSearchParams } from "next/navigation";
import { useSyncExternalStore } from "react";
import { XIcon, VideoCameraIcon } from "@/components/icons";
import { ROUTES } from "@/constants/routes";
import {
  DEMO_CALLS_NOW,
  DEMO_UPCOMING_CALLS,
  REMINDER_WINDOW_MINUTES,
} from "@/constants/bookings";
import { CALLS_CONTENT } from "@/content/dashboard";
import { cx } from "@/lib/cx";
import { isLive, minutesUntil, nowMoment, parseClock } from "@/lib/calls";
import type { LocalMoment } from "@/types/bookings";
import styles from "./CallReminder.module.css";

const copy = CALLS_CONTENT.reminder;
const TICK_MS = 15_000;
const MS_PER_MINUTE = 60_000;
const STORAGE_PREFIX = "call-reminder:";
const DISMISSED = "dismissed";
const STORAGE_EVENT = "call-reminder-change";

/* Wall clock in 15 s steps; 0 on the server, so the card only appears after hydration. */
function subscribeClock(onChange: () => void) {
  const id = window.setInterval(onChange, TICK_MS);
  return () => window.clearInterval(id);
}
const clockSnapshot = () => Math.floor(Date.now() / TICK_MS) * TICK_MS;
const serverClock = () => 0;

/* Dismissed / snoozed state per call, kept for the browser tab. */
function subscribeStorage(onChange: () => void) {
  window.addEventListener(STORAGE_EVENT, onChange);
  return () => window.removeEventListener(STORAGE_EVENT, onChange);
}
function writeState(callId: string, value: string) {
  sessionStorage.setItem(STORAGE_PREFIX + callId, value);
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

function snooze(callId: string) {
  writeState(callId, String(Date.now() + copy.snoozeMinutes * MS_PER_MINUTE));
}

/** "Now" the same way Bookings picks it: the demo moment (or the real clock), with `?at=HH:MM` as a preview. */
function currentMoment(at: string | null): LocalMoment {
  const base = DEMO_CALLS_NOW ?? nowMoment();
  const preview = parseClock(at ?? undefined);
  return preview === null ? base : { date: base.date, minutes: preview };
}

/**
 * C51 — on any dashboard page, a card top right from 30 minutes before a call (UX note), counting down.
 * ✕ hides it for that call; "Remind me in 5 min" brings it back after five minutes.
 * C51b — once the call has started it turns into "Live now" with a red Join now, even if the
 * 10-minute card was dismissed; ✕ or Dismiss hide that one too.
 * The wrapper is a live region that is always there, so the card is announced when it appears without taking focus.
 */
export function CallReminder() {
  const at = useSearchParams().get("at");
  const clock = useSyncExternalStore(
    subscribeClock,
    clockSnapshot,
    serverClock,
  );
  const now = currentMoment(at);
  const call = DEMO_UPCOMING_CALLS.find((c) => {
    const until = minutesUntil(now, c);
    return isLive(now, c) || (until > 0 && until <= REMINDER_WINDOW_MINUTES);
  });
  const live = call ? isLive(now, call) : false;
  /* The live card has its own key, so dismissing the reminder doesn’t hide it. */
  const stateId = call ? (live ? `${call.id}:live` : call.id) : null;
  const key = stateId ? STORAGE_PREFIX + stateId : null;
  const saved = useSyncExternalStore(
    subscribeStorage,
    () => (key ? sessionStorage.getItem(key) : null),
    () => null,
  );

  const snoozedUntil = saved && saved !== DISMISSED ? Number(saved) : 0;
  const visible =
    clock > 0 && call && saved !== DISMISSED && snoozedUntil <= clock;

  return (
    <div className={styles.region} aria-live="polite">
      {visible && (
        <section className={styles.card} aria-labelledby="call-reminder-title">
          <div className={styles.head}>
            <span className={styles.avatar} aria-hidden="true">
              {call.name.charAt(0)}
            </span>
            <div className={styles.text}>
              <p className={cx(styles.eyebrow, live && styles.live)}>
                {live ? copy.liveLabel : copy.startsIn(minutesUntil(now, call))}
              </p>
              <h2 id="call-reminder-title" className={styles.title}>
                {live
                  ? copy.liveTitle(call.name.split(" ")[0])
                  : copy.title(call.name.split(" ")[0])}
              </h2>
              <p className={styles.meta}>
                {copy.meta(
                  call.name,
                  CALLS_CONTENT.kinds[call.kind],
                  call.duration,
                )}
              </p>
            </div>
            <button
              type="button"
              className={styles.close}
              aria-label={copy.closeLabel}
              onClick={() => writeState(stateId ?? call.id, DISMISSED)}
            >
              <XIcon className={styles.closeIcon} />
            </button>
          </div>
          <div className={styles.actions}>
            {live ? (
              <button
                type="button"
                className={styles.snooze}
                onClick={() => writeState(stateId ?? call.id, DISMISSED)}
              >
                {copy.dismissLabel}
              </button>
            ) : (
              <button
                type="button"
                className={styles.snooze}
                onClick={() => snooze(call.id)}
              >
                {copy.snoozeLabel(copy.snoozeMinutes)}
              </button>
            )}
            {/* The lobby isn't built yet — Bookings is where Join lives. */}
            <a
              href={ROUTES.bookings}
              className={cx(styles.lobby, live && styles.joinNow)}
            >
              <VideoCameraIcon className={styles.lobbyIcon} />
              {live ? copy.joinNowLabel : copy.lobbyLabel}
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
