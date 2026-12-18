import Link from "next/link";
import { ArrowUpRightIcon, HandshakeIcon } from "@/components/icons";
import { ROUTES } from "@/constants/routes";
import { BOOKINGS_CONTENT } from "@/content/dashboard";
import styles from "./BookingsHero.module.css";

const copy = BOOKINGS_CONTENT.hero;

/** Intro Hero — dark banner with the CTA and a sample incoming request. */
export function BookingsHero() {
  const preview = copy.preview;

  return (
    <section className={styles.hero} aria-labelledby="bookings-hero-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{copy.eyebrow}</p>
        <h2 id="bookings-hero-title" className={styles.title}>
          {copy.titleLines.map((line) => (
            <span key={line} className={styles.titleLine}>
              {line}
            </span>
          ))}
        </h2>
        <p className={styles.body}>{copy.body}</p>
        <Link href={ROUTES.bookingsAvailability} className={styles.cta}>
          {copy.ctaLabel}
          <ArrowUpRightIcon className={styles.ctaIcon} />
        </Link>
        <p className={styles.footnote}>{copy.footnote}</p>
      </div>

      {/* Decorative: a sample request, not live data */}
      <div className={styles.visual} aria-hidden="true">
        <span className={`${styles.ring} ${styles.ringLg}`} />
        <span className={`${styles.ring} ${styles.ringMd}`} />
        <span className={`${styles.ring} ${styles.ringSm}`} />

        <div className={styles.card}>
          <div className={styles.cardRow}>
            <span className={styles.cardAvatar}>{preview.initial}</span>
            <span className={styles.cardText}>
              <span className={styles.cardName}>{preview.name}</span>
              <span className={styles.cardMeta}>{preview.meta}</span>
            </span>
            <span className={styles.cardPrice}>{preview.price}</span>
          </div>
          <div className={styles.cardActions}>
            <span className={styles.decline}>{preview.declineLabel}</span>
            <span className={styles.accept}>{preview.acceptLabel}</span>
          </div>
        </div>

        <span className={styles.tag}>
          <HandshakeIcon className={styles.tagIcon} />
          {preview.tag}
        </span>
      </div>
    </section>
  );
}
