"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ClockIcon, PhoneIcon, VideoCameraIcon } from "@/components/icons";
import { CALLS_CONTENT } from "@/content/dashboard";
import {
  dayOfMonth,
  formatDuration,
  formatInr,
  isJoinOpen,
  isLive,
  minutesUntil,
  weekdayTag,
} from "@/lib/calls";
import { cx } from "@/lib/cx";
import { formatTimeRange } from "@/lib/time";
import type { LocalMoment, UpcomingCall } from "@/types/bookings";
import buttons from "../callButtons.module.css";
import styles from "./UpcomingCalls.module.css";

const copy = CALLS_CONTENT.upcoming;
const kinds = CALLS_CONTENT.kinds;

interface UpcomingCallsProps {
  now: LocalMoment;
  calls: readonly UpcomingCall[];
  onJoin: (call: UpcomingCall) => void;
  onDetails: (call: UpcomingCall) => void;
  /** C49 — any row’s ⋯ shows the one "Cancel all upcoming calls" button under the list */
  onCancelAll: () => void;
}

/**
 * C48 — accepted calls, soonest first; Join appears when a call's window opens.
 * C49 — every row's ⋯ toggles a single red "Cancel all upcoming calls" menu centred
 * under the list (a universal action, not per call). Esc, Tab or a click outside closes it.
 */
export function UpcomingCalls({
  now,
  calls,
  onJoin,
  onDetails,
  onCancelAll,
}: UpcomingCallsProps) {
  const menuId = useId();
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLButtonElement>(null);
  /** The ⋯ that opened the menu, so focus can go back to it */
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    itemRef.current?.focus();
    const closeOutside = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [menuOpen]);

  function closeMenu(returnFocus: boolean) {
    setMenuOpen(false);
    if (returnFocus) opener.current?.focus();
  }

  return (
    <div
      ref={wrapRef}
      className={styles.wrap}
      onKeyDown={(event) => {
        if (!menuOpen) return;
        if (event.key === "Escape") {
          event.stopPropagation();
          closeMenu(true);
        } else if (event.key === "Tab") {
          setMenuOpen(false);
        }
      }}
    >
      <ul className={styles.list}>
        {calls.map((call) => {
          const tag = weekdayTag(now, call.date);
          const live = isLive(now, call);
          const joinOpen = isJoinOpen(now, call);
          const KindIcon = call.kind === "video" ? VideoCameraIcon : PhoneIcon;
          return (
            <li key={call.id} className={styles.row}>
              <p className={cx(styles.date, tag === null && styles.today)}>
                <span className={styles.dateTag}>{tag ?? copy.todayTag}</span>
                <span className={styles.dateDay}>{dayOfMonth(call.date)}</span>
              </p>
              <div className={styles.who}>
                <span className={styles.avatar} aria-hidden="true">
                  {call.name.charAt(0)}
                </span>
                <div className={styles.info}>
                  <h3 className={styles.name}>{call.name}</h3>
                  <p className={styles.meta}>
                    <KindIcon className={styles.metaIcon} aria-hidden="true" />
                    {copy.meta(
                      formatTimeRange(call.start, call.start + call.duration),
                      kinds[call.kind],
                      call.duration,
                      formatInr(call.price),
                    )}
                  </p>
                </div>
              </div>
              {live ? (
                <>
                  <p className={styles.liveChip}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    {copy.liveLabel}
                  </p>
                  <button
                    type="button"
                    className={buttons.live}
                    onClick={() => onJoin(call)}
                    aria-label={copy.joinAria(call.name)}
                  >
                    <VideoCameraIcon
                      className={buttons.icon}
                      aria-hidden="true"
                    />
                    {copy.joinNowLabel}
                  </button>
                </>
              ) : joinOpen ? (
                <>
                  <p className={styles.startsChip}>
                    <ClockIcon
                      className={styles.startsIcon}
                      aria-hidden="true"
                    />
                    {copy.startsIn(formatDuration(minutesUntil(now, call)))}
                  </p>
                  <button
                    type="button"
                    className={buttons.dark}
                    onClick={() => onJoin(call)}
                    aria-label={copy.joinAria(call.name)}
                  >
                    <VideoCameraIcon
                      className={buttons.icon}
                      aria-hidden="true"
                    />
                    {copy.joinLabel}
                  </button>
                </>
              ) : call.date === now.date ? (
                // C1 — later today: a countdown, no Details (the frame drops it for today’s call).
                <p className={cx(styles.startsChip, styles.startsLater)}>
                  <ClockIcon className={styles.startsIcon} aria-hidden="true" />
                  {copy.startsIn(formatDuration(minutesUntil(now, call)))}
                </p>
              ) : (
                <button
                  type="button"
                  className={buttons.outline}
                  onClick={() => onDetails(call)}
                  aria-label={copy.detailsAria(call.name)}
                >
                  {copy.detailsLabel}
                </button>
              )}
              <button
                type="button"
                className={styles.more}
                aria-label={copy.moreAria(call.name)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-controls={menuOpen ? menuId : undefined}
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setMenuOpen((open) => !open);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" && !menuOpen) {
                    event.preventDefault();
                    opener.current = event.currentTarget;
                    setMenuOpen(true);
                  }
                }}
              >
                <span aria-hidden="true">⋯</span>
              </button>
            </li>
          );
        })}
      </ul>
      {menuOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label={copy.cancelAllLabel}
          className={styles.menu}
        >
          <button
            ref={itemRef}
            type="button"
            role="menuitem"
            className={styles.menuItem}
            onClick={() => {
              setMenuOpen(false);
              onCancelAll();
            }}
          >
            {copy.cancelAllLabel}
          </button>
        </div>
      )}
    </div>
  );
}
