"use client";

import { useEffect, useState } from "react";

/**
 * `submitting` flag for forms that `router.push` away on success.
 *
 * With `cacheComponents`, Next.js keeps the previous route mounted inside a
 * hidden `<Activity>` and preserves its state. A plain `useState(false)` would
 * still be `true` when the user navigates back, leaving the submit button
 * permanently disabled. Effects are cleaned up when the route is hidden, so the
 * flag is reset there.
 */
export function useSubmitting() {
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => () => setSubmitting(false), []);
  return [submitting, setSubmitting] as const;
}
