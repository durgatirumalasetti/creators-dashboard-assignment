import { AVATAR_MAX_BYTES, AVATAR_TYPES } from "@/constants/auth";

/** PNG/JPG under 5MB — anything else shows "This file is too large…". */
export function isValidAvatarFile(file: File): boolean {
  return (
    (AVATAR_TYPES as readonly string[]).includes(file.type) &&
    file.size <= AVATAR_MAX_BYTES
  );
}
