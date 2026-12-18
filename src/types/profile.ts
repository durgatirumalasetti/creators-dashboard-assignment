export interface CreateProfileRequest {
  firstName: string;
  lastName: string;
  username: string;
  /** From POST /api/profile/avatar. */
  avatarId?: string;
}

export interface CreateProfileResponse {
  username: string;
}

export interface UploadAvatarResponse {
  avatarId: string;
}
