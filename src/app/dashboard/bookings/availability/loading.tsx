import { AVAILABILITY_CONTENT } from "@/content/dashboard";
import editor from "@/components/availability/AvailabilityEditor/AvailabilityEditor.module.css";
import styles from "./loading.module.css";

/** Shown the moment "Set up bookings" / "Set hours & prices" is clicked, while the editor loads. */
export default function AvailabilityLoading() {
  return (
    <div className={editor.page} aria-busy="true">
      <span className={editor.back}>{AVAILABILITY_CONTENT.backLabel}</span>
      <header className={editor.header}>
        <div className={editor.heading}>
          <h1 className={editor.title}>{AVAILABILITY_CONTENT.title}</h1>
          <p className={editor.subtitle}>{AVAILABILITY_CONTENT.subtitle}</p>
        </div>
      </header>
      <div className={editor.body}>
        <div className={editor.main}>
          <div className={`${styles.block} ${styles.weekly}`} />
        </div>
        <div className={editor.side}>
          <div className={`${styles.block} ${styles.sideCard}`} />
          <div className={`${styles.block} ${styles.sideCard}`} />
        </div>
      </div>
    </div>
  );
}
