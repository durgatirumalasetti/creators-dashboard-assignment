import { SAMPLE_SITE } from "@/content/website";
import { cx } from "@/lib/cx";
import styles from "./SideColumn.module.css";

const { announcement, subscriptions } = SAMPLE_SITE;

/** Column 3 · Upcoming event banner + subscription plans. */
export function SideColumn() {
  return (
    <aside className={styles.column}>
      <div className={styles.carousel}>
        <section className={styles.banner}>
          <span className={styles.eyebrow}>
            <span className={styles.liveDot} aria-hidden="true" />
            {announcement.eyebrow}
          </span>
          <div className={styles.bannerBody}>
            <h3 className={styles.bannerTitle}>{announcement.title}</h3>
            <p className={styles.bannerDate}>{announcement.date}</p>
            <span className={styles.reminder}>{announcement.action}</span>
          </div>
        </section>
        <div className={styles.dots} aria-hidden="true">
          {Array.from({ length: announcement.slides }, (_, index) => (
            <span
              key={index}
              className={cx(styles.dot, index === 0 && styles.dotActive)}
            />
          ))}
        </div>
      </div>

      <section className={styles.plans}>
        <div className={styles.plansHeader}>
          <h3 className={styles.plansTitle}>{subscriptions.title}</h3>
          <span className={styles.viewAll}>{subscriptions.viewAll}</span>
        </div>
        {subscriptions.plans.map((plan) => (
          <article key={plan.id} className={styles.plan}>
            <div className={styles.planHeading}>
              <h4 className={styles.planName}>{plan.name}</h4>
              <p className={styles.price}>
                {plan.price}
                <span className={styles.perMonth}>
                  {subscriptions.perMonth}
                </span>
              </p>
            </div>
            <p className={styles.planDescription}>{plan.description}</p>
            <span className={styles.subscribe}>{subscriptions.action}</span>
          </article>
        ))}
      </section>
    </aside>
  );
}
