import { Panel } from "@/components/availability/Panel/Panel";
import { AVAILABILITY_CONTENT } from "@/content/dashboard";
import styles from "./BarterCard.module.css";

const copy = AVAILABILITY_CONTENT.barter;

/** Card / Barter collaborations — read-only eligibility, set by follower count. */
export function BarterCard() {
  return (
    <Panel title={copy.title} description={copy.body} className={styles.card}>
      <p className={styles.status}>
        <span className={styles.dot} aria-hidden="true" />
        {copy.status}
      </p>
      <p className={styles.note}>{copy.note}</p>
    </Panel>
  );
}
