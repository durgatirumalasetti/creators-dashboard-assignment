export type CallKind = "voice" | "video";

/** A call a fan or brand has booked and the creator has approved. */
export interface BookedCall {
  id: string;
  name: string;
  /** YYYY-MM-DD, in the creator's time zone */
  date: string;
  /** Minutes after midnight */
  start: number;
  kind: CallKind;
}

/** A moment in the creator's time zone. */
export interface LocalMoment {
  /** YYYY-MM-DD */
  date: string;
  /** Minutes after midnight */
  minutes: number;
}

interface CallSlot {
  id: string;
  name: string;
  kind: CallKind;
  /** YYYY-MM-DD, in the creator's time zone */
  date: string;
  /** Minutes after midnight */
  start: number;
  /** Length in minutes */
  duration: number;
  /** Price in rupees */
  price: number;
}

/** A booking a fan or brand has asked for, waiting for the creator's answer. */
export interface CallRequest extends CallSlot {
  /** "@priya.wellness" */
  handle: string;
  /** "First-time booking" */
  history: string;
  requestedAt: LocalMoment;
  /** Month they followed the creator, "2026-08" — "Fan since Aug 2026" (C23) */
  fanSince: string;
  /** Note left with the request (C23) */
  message?: string;
  /** Other pending requests for the same time (C1) — the first one accepted gets the slot. */
  otherRequestsForSlot?: number;
}

/** An accepted call that hasn't happened yet. */
export type UpcomingCall = CallSlot;

export interface CallStat {
  id: string;
  label: string;
  value: number;
  /** Change since last week */
  change: number;
}
