import type { WebsiteTheme } from "@/types/website";

/** Figma's selected state: Purple + Geist. */
export const DEFAULT_WEBSITE_THEME: WebsiteTheme = {
  accent: "purple",
  font: "geist",
};

/** Audio post waveform bars, in site px (Figma: 3px bars every 8px, max 28px). */
export const AUDIO_WAVEFORM = {
  barWidth: 3,
  barStep: 8,
  maxHeight: 28,
  barRadius: 1.5,
} as const;
