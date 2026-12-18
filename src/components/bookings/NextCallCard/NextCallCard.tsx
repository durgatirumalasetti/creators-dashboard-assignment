import { JOIN_WINDOW_MINUTES } from "@/constants/bookings";
import { CALLS_CONTENT } from "@/content/dashboard";
import { formatDuration, isJoinOpen, isLive, minutesUntil } from "@/lib/calls";
import { cx } from "@/lib/cx";
import { formatDayShort } from "@/lib/dates";
import { formatTime } from "@/lib/time";
import type { LocalMoment, UpcomingCall } from "@/types/bookings";
import styles from "./NextCallCard.module.css";

const copy = CALLS_CONTENT.nextCall;

interface NextCallCardProps {
  now: LocalMoment;
  call: UpcomingCall;
  onJoin: () => void;
}

/**
 * Dark card for the soonest call.
 * C48: Join turns on 10 minutes before. C50: once the call has started it turns red — the guest is waiting.
 */
export function NextCallCard({ now, call, onJoin }: NextCallCardProps) {
  const until = minutesUntil(now, call);
  const live = isLive(now, call);
  const open = isJoinOpen(now, call);
  const day = call.date === now.date ? copy.today : formatDayShort(call.date);
  const firstName = call.name.split(" ")[0];

  let hint: string = copy.waitHint;
  if (live) hint = copy.waitingHint(firstName);
  else if (open) hint = copy.lobbyHint(firstName);

  let buttonLabel = copy.opensAt(formatTime(call.start - JOIN_WINDOW_MINUTES));
  if (live) buttonLabel = copy.joinNowLabel;
  else if (open) buttonLabel = copy.joinLabel;

  return (
    <section className={styles.card} aria-labelledby="next-call-name">
      <div className={styles.head}>
        <p className={styles.chip}>{live ? copy.liveChip : copy.chip}</p>
        <p className={styles.countdown}>
          {live
            ? copy.startedAgo(until < 0 ? formatDuration(-until) : null)
            : copy.in(formatDuration(until))}
        </p>
      </div>
      <div className={styles.person}>
        <span className={styles.avatar} aria-hidden="true">
          {call.name.charAt(0)}
        </span>
        <div className={styles.text}>
          <h2 id="next-call-name" className={styles.name}>
            {call.name}
          </h2>
          <p className={styles.meta}>
            {copy.meta(
              day,
              formatTime(call.start),
              CALLS_CONTENT.kinds[call.kind],
              call.duration,
            )}
          </p>
        </div>
      </div>
      <button
        type="button"
        className={cx(styles.join, live && styles.live)}
        onClick={onJoin}
        disabled={!open}
      >
        {buttonLabel}
      </button>
      {/* Polite, so the switch to "is waiting for you" is announced without stealing focus. */}
      <p className={styles.hint} aria-live="polite">
        {hint}
      </p>
    </section>
  );
}
