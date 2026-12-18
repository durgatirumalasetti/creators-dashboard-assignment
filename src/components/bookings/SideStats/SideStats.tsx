import { BellIcon, CalendarIcon, WalletIcon } from "@/components/icons";
import { CALLS_CONTENT } from "@/content/dashboard";
import { formatInr, padCount } from "@/lib/calls";
import styles from "./SideStats.module.css";

const copy = CALLS_CONTENT.sideStats;

interface SideStatsProps {
  fanRequests: number;
  brandRequests: number;
  upcomingThisWeek: number;
  /** "Next: Today, 4:00 PM", or null when nothing is booked */
  nextLabel: string | null;
  earnings: {
    month: string;
    amount: number;
    changePercent: number;
    previousMonth: string;
  };
}

/** C23/C32 — the right column's summary: requests waiting, calls this week, and this month's earnings. */
export function SideStats({
  fanRequests,
  brandRequests,
  upcomingThisWeek,
  nextLabel,
  earnings,
}: SideStatsProps) {
  return (
    <section className={styles.stats} aria-label={copy.label}>
      <div className={styles.pair}>
        <div className={styles.card}>
          <p className={styles.label}>
            <BellIcon className={styles.icon} aria-hidden="true" />
            {copy.needsResponse}
          </p>
          <p className={styles.value}>
            {padCount(fanRequests + brandRequests)}
          </p>
          <p className={styles.note}>
            {copy.needsSplit(fanRequests, brandRequests)}
          </p>
        </div>
        <div className={styles.card}>
          <p className={styles.label}>
            <CalendarIcon className={styles.icon} aria-hidden="true" />
            {copy.upcomingWeek}
          </p>
          <p className={styles.value}>{padCount(upcomingThisWeek)}</p>
          <p className={styles.note}>{nextLabel ?? copy.noneNext}</p>
        </div>
      </div>
      <div className={`${styles.card} ${styles.wide}`}>
        <p className={styles.label}>
          <WalletIcon className={styles.icon} aria-hidden="true" />
          {copy.earned(earnings.month)}
        </p>
        <p className={styles.value}>{formatInr(earnings.amount)}</p>
        <p className={styles.note}>
          {copy.earnedChange(earnings.changePercent, earnings.previousMonth)}
        </p>
      </div>
    </section>
  );
}
