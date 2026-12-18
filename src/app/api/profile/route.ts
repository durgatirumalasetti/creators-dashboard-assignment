import { isValidUsername, NAME_MAX_LENGTH } from "@/lib/username";
import { errorResponse, HTTP_STATUS, readJson } from "@/server/http";
import { hasAvatar } from "@/server/avatars";
import { createProfile, suggestUsernames } from "@/server/profiles";
import { attachProfileToSession, getSession, ownerKey } from "@/server/session";
import type { CreateProfileRequest, CreateProfileResponse } from "@/types/profile";

function readName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value.trim();
  return name && name.length <= NAME_MAX_LENGTH ? name : null;
}

/** POST /api/profile — saves the creator's name and claims their username. */
export async function POST(request: Request) {
  const body = await readJson<CreateProfileRequest>(request);
  const firstName = readName(body?.firstName);
  const lastName = readName(body?.lastName);
  const username = typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";

  // Serverless instances don't share uploads, so an unknown photo id is dropped, not rejected.
  const avatarId =
    typeof body?.avatarId === "string" && hasAvatar(body.avatarId) ? body.avatarId : undefined;

  if (!firstName || !lastName || !isValidUsername(username)) {
    return errorResponse("INVALID_REQUEST", HTTP_STATUS.badRequest);
  }

  const session = await getSession();
  const owner = session ? (ownerKey(session) ?? undefined) : undefined;

  if (!createProfile({ firstName, lastName, username, avatarId, owner })) {
    return errorResponse("USERNAME_TAKEN", HTTP_STATUS.conflict, {
      suggestions: suggestUsernames(firstName, lastName, username),
    });
  }

  if (session) await attachProfileToSession({ firstName, lastName, username });

  const payload: CreateProfileResponse = { username };
  return Response.json(payload, { status: HTTP_STATUS.created });
}
