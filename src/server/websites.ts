import "server-only";
import { table } from "@/server/db";
import type { WebsiteTheme } from "@/types/website";

/** Site themes, keyed by username, stored in the local JSON database (see db.ts). */
const themes = table<WebsiteTheme>("websites");

export function saveWebsiteTheme(username: string, theme: WebsiteTheme): void {
  themes.set(username, theme);
}
