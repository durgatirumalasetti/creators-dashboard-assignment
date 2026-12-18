export const ROUTES = {
  home: "/",
  signIn: "/signin",
  signInPassword: "/signin/password",
  signInPhone: "/signin/phone",
  signInPhoneVerify: "/signin/phone/verify",
  signUpPassword: "/signup/password",
  forgotPassword: "/forgot-password",
  forgotPasswordSent: "/forgot-password/sent",
  profileSetup: "/onboarding/profile",
  creatorWebsite: "/onboarding/website",
  dashboard: "/dashboard",
  bookings: "/dashboard/bookings",
  bookingsAvailability: "/dashboard/bookings/availability",
} as const;

export const API_ROUTES = {
  checkEmail: "/api/auth/check-email",
  login: "/api/auth/login",
  logout: "/api/auth/logout",
  signup: "/api/auth/signup",
  forgotPassword: "/api/auth/forgot-password",
  otpSend: "/api/auth/otp/send",
  otpVerify: "/api/auth/otp/verify",
  profile: "/api/profile",
  profileAvatar: "/api/profile/avatar",
  website: "/api/website",
  availability: "/api/availability",
} as const;

export const QUERY_KEYS = {
  email: "email",
  phone: "phone",
  username: "username",
} as const;

function withQuery(path: string, key: string, value: string): string {
  const params = new URLSearchParams({ [key]: value });
  return `${path}?${params.toString()}`;
}

/** Builds `path?email=...` so the next auth step knows which account it is for. */
export function withEmail(path: string, email: string): string {
  return withQuery(path, QUERY_KEYS.email, email);
}

/** Builds `path?phone=...` for the phone / OTP steps. */
export function withPhone(path: string, phone: string): string {
  return withQuery(path, QUERY_KEYS.phone, phone);
}

/** Builds `path?username=...` for the onboarding steps after the profile. */
export function withUsername(path: string, username: string): string {
  return withQuery(path, QUERY_KEYS.username, username);
}
