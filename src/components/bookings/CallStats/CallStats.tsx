import { BroadcastIcon, TrendUpIcon } from "@/components/icons";
import { CALLS_CONTENT } from "@/content/dashboard";
import type { CallStat } from "@/types/bookings";
import styles from "./CallStats.module.css";

const copy = CALLS_CONTENT;
const count = new Intl.NumberFormat("en-IN");

/** C48 — the four totals across the top of Bookings. */
export function CallStats({ stats }: { stats: readonly CallStat[] }) {
  return (
    <section className={styles.stats} aria-label={copy.statsLabel}>
      <ul className={styles.list}>
        {stats.map((stat) => (
          <li key={stat.id} className={styles.card}>
            <div className={styles.inner}>
              <span className={styles.iconTile} aria-hidden="true">
                <BroadcastIcon className={styles.icon} />
              </span>
              <div className={styles.text}>
                <p className={styles.label}>{stat.label}</p>
                <p className={styles.value}>{count.format(stat.value)}</p>
              </div>
            </div>
            <p className={styles.trend}>
              <TrendUpIcon className={styles.trendIcon} aria-hidden="true" />
              <span>
                <span className={styles.change}>
                  {copy.statChange(stat.change)}
                </span>{" "}
                {copy.statChangeSuffix}
              </span>
            </p>
          </li>
        ))}
      </ul>
      <hr className={styles.divider} />
    </section>
  );
}
