"use client";

import { useEffect, useState } from "react";
import { addMinutes } from "@/lib/calls";
import type { LocalMoment } from "@/types/bookings";

const TICK_MS = 15_000;
const MS_PER_MINUTE = 60_000;

/**
 * `start` moved forward by the whole minutes spent on the page, so countdowns run
 * and a call turns "Live" on its own. Starts at `start` exactly, so server and client render the same.
 */
export function useTickingMoment(start: LocalMoment): LocalMoment {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const mountedAt = Date.now();
    const id = window.setInterval(
      () => setElapsed(Math.floor((Date.now() - mountedAt) / MS_PER_MINUTE)),
      TICK_MS,
    );
    return () => window.clearInterval(id);
  }, []);

  return elapsed ? addMinutes(start, elapsed) : start;
}
