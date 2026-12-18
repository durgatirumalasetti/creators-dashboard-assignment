import { CaretDownIcon, SealCheckIcon } from "@/components/icons";
import { SAMPLE_SITE } from "@/content/website";
import styles from "./ProfileColumn.module.css";

const { profile, highlights } = SAMPLE_SITE;

/** Column 1 · Profile (Hero, CTA, Highlights). */
export function ProfileColumn() {
  return (
    <section className={styles.column}>
      <div className={styles.card}>
        <div className={styles.hero} role="img" aria-label={profile.heroAlt} />

        <div className={styles.info}>
          <div className={styles.identity}>
            <span
              className={styles.avatar}
              role="img"
              aria-label={profile.avatarAlt}
            />
            <p className={styles.nameRow}>
              <span className={styles.name}>{profile.name}</span>
              <SealCheckIcon
                className={styles.verified}
                aria-label={profile.verifiedLabel}
              />
            </p>
          </div>

          <p className={styles.bio}>
            {profile.bio}{" "}
            <span className={styles.seeMore}>{profile.seeMore}</span>
          </p>

          <div className={styles.actions}>
            <span className={styles.primaryAction}>
              {profile.primaryAction}
            </span>
            <span className={styles.secondaryAction}>
              {profile.secondaryAction}
              <CaretDownIcon />
            </span>
          </div>
        </div>
      </div>

      <div className={styles.highlights}>
        <h3 className={styles.highlightsTitle}>{highlights.title}</h3>
        <ul className={styles.highlightList}>
          {highlights.items.map((item) => (
            <li key={item} className={styles.highlight}>
              <span className={styles.highlightThumb} />
              <span className={styles.highlightLabel}>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
