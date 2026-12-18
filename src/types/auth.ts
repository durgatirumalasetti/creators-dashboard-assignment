export interface CheckEmailRequest {
  email: string;
}

export interface CheckEmailResponse {
  exists: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export type SignupRequest = LoginRequest;

export type ForgotPasswordRequest = CheckEmailRequest;

export interface SendOtpRequest {
  phone: string;
}

export interface VerifyOtpRequest {
  phone: string;
  code: string;
}

export type AuthErrorCode =
  | "INVALID_REQUEST"
  | "INVALID_EMAIL"
  | "INVALID_CREDENTIALS"
  | "WEAK_PASSWORD"
  | "EMAIL_TAKEN"
  | "INVALID_CODE"
  | "USERNAME_TAKEN"
  | "INVALID_FILE"
  | "UNAUTHORIZED";

export interface AuthErrorResponse {
  error: AuthErrorCode;
  /** USERNAME_TAKEN: free alternatives to offer as chips. */
  suggestions?: string[];
}

export interface AuthSuccessResponse {
  ok: true;
}

/** Login / OTP verify: tells the client whether onboarding is already done. */
export interface SignInResponse extends AuthSuccessResponse {
  hasProfile: boolean;
}
