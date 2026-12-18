import "server-only";
import type { AuthErrorCode, AuthErrorResponse } from "@/types/auth";

export const HTTP_STATUS = {
  ok: 200,
  created: 201,
  badRequest: 400,
  unauthorized: 401,
  conflict: 409,
} as const;

export function errorResponse(
  error: AuthErrorCode,
  status: number,
  extra?: Omit<AuthErrorResponse, "error">,
): Response {
  const body: AuthErrorResponse = { error, ...extra };
  return Response.json(body, { status });
}

/** Parses a JSON body, returning null when it is missing or malformed. */
export async function readJson<T>(request: Request): Promise<Partial<T> | null> {
  try {
    return (await request.json()) as Partial<T>;
  } catch {
    return null;
  }
}
