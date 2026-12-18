/** Number of boxes in the OTP row (Figma: 6 × "OTP Digit"). */
export const OTP_LENGTH = 6;

/** "Resend in 00:30" — seconds before another code can be requested. */
export const OTP_RESEND_COOLDOWN_SECONDS = 30;

/** Profile photo picker — any browser-decodable image. */
/** Profile photo: PNG or JPG, at most 5MB. */
export const AVATAR_TYPES = ["image/png", "image/jpeg"] as const;
export const AVATAR_ACCEPT = AVATAR_TYPES.join(",");
/** multipart field name for POST /api/profile/avatar */
export const AVATAR_FIELD = "avatar";
const BYTES_PER_MB = 1024 * 1024;
export const AVATAR_MAX_MB = 5;
export const AVATAR_MAX_BYTES = AVATAR_MAX_MB * BYTES_PER_MB;

/** Crop Photo dialog geometry and output. */
export const CROP = {
  /** Crop Ring (280) ÷ Crop Preview (376) — mirrors --crop-ring-ratio. */
  ringRatio: 280 / 376,
  minZoom: 1,
  maxZoom: 2,
  /** Figma shows the photo at 460px inside the 376px preview. */
  initialZoom: 460 / 376,
  zoomStep: 0.01,
  /** Arrow-key nudge, in preview pixels. */
  keyboardPanStep: 10,
  /** Saved avatar: square, at least the 300px the hint asks for. */
  outputSize: 400,
  outputType: "image/jpeg",
  outputName: "avatar.jpg",
  outputQuality: 0.9,
} as const;
