export { AuthApiError } from "@/lib/api/client";
import { API_ROUTES } from "@/constants/routes";
import { postJson } from "@/lib/api/client";
import type {
  CheckEmailResponse,
  SignInResponse,
  LoginRequest,
  SignupRequest,
  ForgotPasswordRequest,
  SendOtpRequest,
  VerifyOtpRequest,
} from "@/types/auth";

export function checkEmail(email: string): Promise<CheckEmailResponse> {
  return postJson<CheckEmailResponse>(API_ROUTES.checkEmail, { email });
}

export function login(credentials: LoginRequest): Promise<SignInResponse> {
  return postJson<SignInResponse>(API_ROUTES.login, credentials);
}

export function logout(): Promise<{ ok: true }> {
  return postJson<{ ok: true }>(API_ROUTES.logout, {});
}

export function signup(credentials: SignupRequest): Promise<void> {
  return postJson<void>(API_ROUTES.signup, credentials);
}

export function requestPasswordReset({
  email,
}: ForgotPasswordRequest): Promise<void> {
  return postJson<void>(API_ROUTES.forgotPassword, { email });
}

export function sendOtp({ phone }: SendOtpRequest): Promise<void> {
  return postJson<void>(API_ROUTES.otpSend, { phone });
}

export function verifyOtp(request: VerifyOtpRequest): Promise<SignInResponse> {
  return postJson<SignInResponse>(API_ROUTES.otpVerify, request);
}
