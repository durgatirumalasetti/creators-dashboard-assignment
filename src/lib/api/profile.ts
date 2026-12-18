import { API_ROUTES } from "@/constants/routes";
import { AVATAR_FIELD } from "@/constants/auth";
import { postForm, postJson } from "@/lib/api/client";
import type {
  CreateProfileRequest,
  CreateProfileResponse,
  UploadAvatarResponse,
} from "@/types/profile";

export function createProfile(
  profile: CreateProfileRequest,
): Promise<CreateProfileResponse> {
  return postJson<CreateProfileResponse>(API_ROUTES.profile, profile);
}

export function uploadAvatar(file: File): Promise<UploadAvatarResponse> {
  const body = new FormData();
  body.append(AVATAR_FIELD, file);
  return postForm<UploadAvatarResponse>(API_ROUTES.profileAvatar, body);
}
