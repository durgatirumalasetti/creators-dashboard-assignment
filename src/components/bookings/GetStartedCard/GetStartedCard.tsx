import Link from "next/link";
import { CalendarIcon } from "@/components/icons";
import { BOOKINGS_CONTENT } from "@/content/dashboard";
import { cx } from "@/lib/cx";
import styles from "./GetStartedCard.module.css";

const copy = BOOKINGS_CONTENT.getStarted;

interface GetStartedCardProps {
  /** Steps already finished; nothing is tracked yet, so the page passes 0. */
  completed?: number;
}

/** Get started — setup checklist under the hero. */
export function GetStartedCard({ completed = 0 }: GetStartedCardProps) {
  const total = copy.steps.length;

  return (
    <section className={styles.card} aria-labelledby="get-started-heading">
      <div className={styles.head}>
        <h2 id="get-started-heading" className={styles.heading}>
          {copy.heading}
        </h2>
        <div className={styles.progress}>
          <span className={styles.bars} aria-hidden="true">
            {copy.steps.map((step, index) => (
              <span
                key={step.title}
                className={cx(styles.bar, index < completed && styles.barDone)}
              />
            ))}
          </span>
          <span className={styles.progressLabel}>
            {copy.progress(completed, total)}
          </span>
        </div>
      </div>

      <ol className={styles.steps}>
        {copy.steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {index + 1}
            </span>
            <span className={styles.titleRow}>
              <h3 className={styles.title}>{step.title}</h3>
              {"optional" in step && step.optional && (
                <span className={styles.chip}>{copy.optionalLabel}</span>
              )}
            </span>
            <p className={styles.body}>{step.body}</p>
            {"action" in step && (
              <Link href={step.action.href} className={styles.action}>
                <CalendarIcon className={styles.actionIcon} />
                {step.action.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
