export type AccentId = "purple" | "charcoal" | "orange" | "red";
export type SiteFontId = "geist" | "figtree" | "dmSans" | "urbanist";

export interface WebsiteTheme {
  accent: AccentId;
  font: SiteFontId;
}

export interface SaveWebsiteRequest extends WebsiteTheme {
  username: string;
}

/* ---------- Creator site preview content ---------- */

export type BadgeTone = "info" | "danger" | "warning";

export interface PostBadge {
  tone: BadgeTone;
  label: string;
  locked?: boolean;
}

interface PostBase {
  id: string;
  time: string;
  pinned?: boolean;
  badge?: PostBadge;
}

/** Big tile + 4 small tiles; `extraCount` shows "+N" on the last tile. */
export interface GalleryPost extends PostBase {
  kind: "gallery";
  layout: "grid5" | "grid3";
  extraCount?: number;
  unlockLabel?: string;
  caption: string;
}

export interface TextPost extends PostBase {
  kind: "text";
  text: string;
  seeMore?: string;
}

export interface ReelPost extends PostBase {
  kind: "reel";
  duration: string;
  caption: string;
}

export interface VideoPost extends PostBase {
  kind: "video";
  duration: string;
  aspectLabel: string;
  unlockLabel?: string;
  caption: string;
}

export interface PollPost extends PostBase {
  kind: "poll";
  options: { label: string; percent: number }[];
  caption: string;
}

export interface AudioPost extends PostBase {
  kind: "audio";
  duration: string;
  /** Bar heights in site px (34 bars). */
  waveform: readonly number[];
  caption: string;
}

export interface PhotoPost extends PostBase {
  kind: "photo";
  caption: string;
}

export type SitePost =
  | GalleryPost
  | TextPost
  | ReelPost
  | VideoPost
  | PollPost
  | AudioPost
  | PhotoPost;
