"use client";

import { useEffect, useRef } from "react";

/**
 * While `active`, stops the user leaving the page without a word:
 * - in-app links are held back and handed to `onBlocked` (so the page can ask first);
 * - closing the tab, reloading or going to another site gets the browser's own prompt.
 */
export function useLeaveGuard(
  active: boolean,
  onBlocked: (href: string) => void,
) {
  const blocked = useRef(onBlocked);
  useEffect(() => {
    blocked.current = onBlocked;
  });

  useEffect(() => {
    if (!active) return;

    function onClick(event: MouseEvent) {
      // New tabs and downloads don't leave this page.
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (
        (link.target && link.target !== "_self") ||
        link.hasAttribute("download")
      )
        return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return; // full page load: beforeunload covers it
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      )
        return;

      // Capture phase on document runs before Next's <Link> handler, so this stops the navigation.
      event.preventDefault();
      event.stopPropagation();
      blocked.current(url.pathname + url.search + url.hash);
    }

    function onBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
    }

    document.addEventListener("click", onClick, true);
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [active]);
}
