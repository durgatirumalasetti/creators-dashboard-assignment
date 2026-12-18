import {
  CalendarIcon,
  CaretRightIcon,
  ClockIcon,
  PhoneIcon,
  VideoCameraIcon,
} from "@/components/icons";
import { CALLS_CONTENT } from "@/content/dashboard";
import { formatHoursLeft, formatInr } from "@/lib/calls";
import { formatDayShort } from "@/lib/dates";
import { formatTimeRange } from "@/lib/time";
import type { CallRequest } from "@/types/bookings";
import buttons from "../callButtons.module.css";
import { cx } from "@/lib/cx";
import styles from "./RequestCard.module.css";

const copy = CALLS_CONTENT;

interface RequestCardProps {
  request: CallRequest;
  /** Minutes left to answer */
  minutesLeft: number;
  /** Its details panel is open (C23) */
  selected?: boolean;
  onAccept: () => void;
  onDecline: () => void;
  onViewDetails: () => void;
}

/** C48 — one booking request waiting for an answer. */
export function RequestCard({
  request,
  minutesLeft,
  selected = false,
  onAccept,
  onDecline,
  onViewDetails,
}: RequestCardProps) {
  const KindIcon = request.kind === "video" ? VideoCameraIcon : PhoneIcon;
  const time = `${formatDayShort(request.date)} · ${formatTimeRange(request.start, request.start + request.duration)}`;

  return (
    <article
      className={cx(styles.card, selected && styles.selected)}
      aria-label={request.name}
    >
      <div className={styles.top}>
        <span className={styles.avatar} aria-hidden="true">
          {request.name.charAt(0)}
        </span>
        <div className={styles.who}>
          <div className={styles.nameRow}>
            <h3 className={styles.name}>{request.name}</h3>
            <span className={styles.kindChip}>
              <KindIcon className={styles.kindIcon} aria-hidden="true" />
              {copy.kindDuration(copy.kinds[request.kind], request.duration)}
            </span>
          </div>
          <p className={styles.handle}>
            {request.handle} · {request.history}
          </p>
        </div>
        <div className={styles.price}>
          <p className={styles.amount}>{formatInr(request.price)}</p>
          <p className={styles.respondChip}>
            <ClockIcon className={styles.respondIcon} aria-hidden="true" />
            {copy.requests.respondIn(formatHoursLeft(minutesLeft))}
          </p>
        </div>
      </div>

      <div className={styles.meta}>
        <p className={styles.when}>
          <CalendarIcon className={styles.whenIcon} aria-hidden="true" />
          {time}
        </p>
        {request.otherRequestsForSlot ? (
          <p className={styles.slotNote}>
            <ClockIcon className={styles.slotIcon} aria-hidden="true" />
            {copy.requests.slotConflict(request.otherRequestsForSlot)}
          </p>
        ) : null}
        {/* C1 / C50: the message stays in the View details panel (C23), not on the card. */}
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.details}
          onClick={onViewDetails}
          aria-label={copy.requests.viewDetailsAria(request.name)}
        >
          {copy.requests.viewDetailsLabel}
          <CaretRightIcon className={styles.caret} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`${buttons.outline} ${styles.decline}`}
          onClick={onDecline}
          aria-label={copy.requests.declineAria(request.name)}
        >
          {copy.requests.declineLabel}
        </button>
        <button
          type="button"
          className={buttons.dark}
          onClick={onAccept}
          aria-label={copy.requests.acceptAria(request.name)}
        >
          {copy.requests.acceptLabel}
        </button>
      </div>
    </article>
  );
}
