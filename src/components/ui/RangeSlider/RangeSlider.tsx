import type { InputHTMLAttributes, ReactNode } from "react";
import styles from "./RangeSlider.module.css";

interface RangeSliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "className" | "children"
> {
  /** Icon before the track (e.g. small image = zoom out). */
  startAdornment?: ReactNode;
  /** Icon after the track (e.g. large image = zoom in). */
  endAdornment?: ReactNode;
}

/** Zoom Slider — optional icons either side of a 4px track with an 18px thumb. */
export function RangeSlider({
  startAdornment,
  endAdornment,
  ...inputProps
}: RangeSliderProps) {
  return (
    <div className={styles.slider}>
      {startAdornment && (
        <span className={styles.startIcon} aria-hidden="true">
          {startAdornment}
        </span>
      )}
      <input type="range" className={styles.input} {...inputProps} />
      {endAdornment && (
        <span className={styles.endIcon} aria-hidden="true">
          {endAdornment}
        </span>
      )}
    </div>
  );
}
