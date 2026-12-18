import { CaretRightIcon, SparkleIcon } from "@/components/icons";
import { CALLS_CONTENT } from "@/content/dashboard";
import styles from "./AiAgentBanner.module.css";

const copy = CALLS_CONTENT.aiAgent;

/** C48 — what the AI agent did with brands. */
export function AiAgentBanner({ onViewAll }: { onViewAll: () => void }) {
  return (
    <aside className={styles.banner}>
      <SparkleIcon className={styles.icon} aria-hidden="true" />
      <p className={styles.text}>{copy.body}</p>
      <button type="button" className={styles.link} onClick={onViewAll}>
        {copy.viewAllLabel}
        <CaretRightIcon className={styles.caret} aria-hidden="true" />
      </button>
    </aside>
  );
}
