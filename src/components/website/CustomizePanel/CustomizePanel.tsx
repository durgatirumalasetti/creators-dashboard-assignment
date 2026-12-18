"use client";

import { useId } from "react";
import { WEBSITE_CONTENT } from "@/content/website";
import { cx } from "@/lib/cx";
import type { AccentId, SiteFontId, WebsiteTheme } from "@/types/website";
import styles from "./CustomizePanel.module.css";

const { customize, accents, fonts } = WEBSITE_CONTENT;

const SWATCH_CLASS: Record<AccentId, string> = {
  purple: styles.swatchPurple,
  charcoal: styles.swatchCharcoal,
  orange: styles.swatchOrange,
  red: styles.swatchRed,
};

const SAMPLE_CLASS: Record<SiteFontId, string> = {
  geist: styles.sampleGeist,
  figtree: styles.sampleFigtree,
  dmSans: styles.sampleDmSans,
  urbanist: styles.sampleUrbanist,
};

interface CustomizePanelProps {
  theme: WebsiteTheme;
  onChange: (theme: WebsiteTheme) => void;
  className?: string;
}

/** "Make it yours" — pick the site's accent colour and typeface. */
export function CustomizePanel({
  theme,
  onChange,
  className,
}: CustomizePanelProps) {
  const id = useId();
  const colorLabelId = `${id}-color`;
  const fontLabelId = `${id}-font`;

  return (
    <section className={cx(styles.panel, className)}>
      {/* Figma: every row is a direct child of the panel, 24px apart. */}
      <h2 className={styles.title}>{customize.title}</h2>
      <p className={styles.subtitle}>{customize.subtitle}</p>

      <span id={colorLabelId} className={styles.groupLabel}>
        {customize.colorLabel}
      </span>
      <div
        className={styles.swatches}
        role="radiogroup"
        aria-labelledby={colorLabelId}
      >
        {accents.map((accent) => (
          <label key={accent.id} className={styles.swatch}>
            <input
              type="radio"
              name={colorLabelId}
              value={accent.id}
              checked={theme.accent === accent.id}
              onChange={() => onChange({ ...theme, accent: accent.id })}
              className={styles.input}
            />
            <span className={styles.ring}>
              <span className={cx(styles.swatchDot, SWATCH_CLASS[accent.id])} />
            </span>
            <span className={styles.swatchLabel}>{accent.label}</span>
          </label>
        ))}
      </div>

      <span id={fontLabelId} className={styles.groupLabel}>
        {customize.fontLabel}
      </span>
      <div
        className={styles.fonts}
        role="radiogroup"
        aria-labelledby={fontLabelId}
      >
        {fonts.map((font) => (
          <label key={font.id} className={styles.fontOption}>
            <input
              type="radio"
              name={fontLabelId}
              value={font.id}
              checked={theme.font === font.id}
              onChange={() => onChange({ ...theme, font: font.id })}
              className={styles.input}
            />
            <span
              className={cx(styles.sample, SAMPLE_CLASS[font.id])}
              aria-hidden="true"
            >
              {customize.fontSample}
            </span>
            <span className={styles.fontName}>{font.label}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
