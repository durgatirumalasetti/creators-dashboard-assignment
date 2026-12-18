import { WEBSITE_CONTENT } from "@/content/website";
import { isValidUsername } from "@/lib/username";
import { errorResponse, HTTP_STATUS, readJson } from "@/server/http";
import { saveWebsiteTheme } from "@/server/websites";
import type { AuthSuccessResponse } from "@/types/auth";
import type { AccentId, SaveWebsiteRequest, SiteFontId } from "@/types/website";

const ACCENTS = new Set<string>(WEBSITE_CONTENT.accents.map((accent) => accent.id));
const FONTS = new Set<string>(WEBSITE_CONTENT.fonts.map((font) => font.id));

/** POST /api/website — saves the creator's chosen colour and font. */
export async function POST(request: Request) {
  const body = await readJson<SaveWebsiteRequest>(request);
  const username = typeof body?.username === "string" ? body.username : "";
  const accent = body?.accent;
  const font = body?.font;

  if (!isValidUsername(username) || !accent || !ACCENTS.has(accent) || !font || !FONTS.has(font)) {
    return errorResponse("INVALID_REQUEST", HTTP_STATUS.badRequest);
  }

  saveWebsiteTheme(username, { accent: accent as AccentId, font: font as SiteFontId });
  const payload: AuthSuccessResponse = { ok: true };
  return Response.json(payload);
}
