import type { ReactNode } from "react";
import styles from "./BrowserFrame.module.css";

interface BrowserFrameProps {
  /** Shown in the address pill, e.g. "creators.app/aanya". */
  url: string;
  /** Accessible name for the scrollable viewport. */
  label: string;
  children: ReactNode;
}

const CHROME_DOTS = 3;

/** Browser chrome (traffic-light dots + URL pill) around a scrollable viewport. */
export function BrowserFrame({ url, label, children }: BrowserFrameProps) {
  return (
    <div className={styles.frame}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          {Array.from({ length: CHROME_DOTS }, (_, index) => (
            <span key={index} className={styles.dot} />
          ))}
        </span>
        <span className={styles.url}>{url}</span>
      </div>
      {/* Keyboard users can scroll the preview, so the viewport takes focus. */}
      <div
        className={styles.viewport}
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  );
}
