import styles from "./BrandMark.module.css";

/** Brand Mark — 72px circular placeholder (Figma "Checker" fill). */
export function BrandMark() {
  return <div className={styles.mark} aria-hidden="true" />;
}
