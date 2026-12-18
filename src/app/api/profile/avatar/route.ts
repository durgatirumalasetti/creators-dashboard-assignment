import { AVATAR_FIELD, AVATAR_MAX_BYTES, AVATAR_TYPES } from "@/constants/auth";
import { saveAvatar } from "@/server/avatars";
import { errorResponse, HTTP_STATUS } from "@/server/http";
import type { UploadAvatarResponse } from "@/types/profile";

/** POST /api/profile/avatar — multipart upload of the cropped profile photo. */
export async function POST(request: Request) {
  let file: FormDataEntryValue | null = null;
  try {
    file = (await request.formData()).get(AVATAR_FIELD);
  } catch {
    return errorResponse("INVALID_REQUEST", HTTP_STATUS.badRequest);
  }

  const isAllowedType = file instanceof File && (AVATAR_TYPES as readonly string[]).includes(file.type);
  if (!(file instanceof File) || !isAllowedType || file.size > AVATAR_MAX_BYTES) {
    return errorResponse("INVALID_FILE", HTTP_STATUS.badRequest);
  }

  const avatarId = saveAvatar({ type: file.type, bytes: await file.arrayBuffer() });
  const payload: UploadAvatarResponse = { avatarId };
  return Response.json(payload, { status: HTTP_STATUS.created });
}
