import { Button } from "@/components/ui/Button/Button";
import { LANDING_CONTENT } from "@/content/landing";
import styles from "./Hero.module.css";

const { hero } = LANDING_CONTENT;

export function Hero() {
  return (
    <section className={styles.hero}>
      <p className={styles.eyebrow}>{hero.eyebrow}</p>
      <h1 className={styles.headline}>{hero.headline}</h1>
      <p className={styles.description}>{hero.description}</p>

      <div className={styles.ctaRow}>
        <Button href={hero.primaryCta.href} variant="lofiPrimary">
          {hero.primaryCta.label}
        </Button>
        <Button href={hero.secondaryCta.href} variant="lofiOutline">
          {hero.secondaryCta.label}
        </Button>
      </div>

      <div className={styles.image} role="img" aria-label={hero.imageLabel}>
        <span className={styles.imageLabel}>{hero.imageLabel}</span>
      </div>
    </section>
  );
}
