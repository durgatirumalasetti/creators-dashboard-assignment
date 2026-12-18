import type { AuthErrorCode, AuthErrorResponse } from "@/types/auth";

/** Error thrown by every client API call; `code` mirrors the server's error code. */
export class AuthApiError extends Error {
  constructor(
    public readonly code: AuthErrorCode | "NETWORK",
    /** Extra fields the server sent with the error (e.g. username suggestions). */
    public readonly response?: AuthErrorResponse,
  ) {
    super(code);
  }
}

async function post<T>(url: string, init: RequestInit): Promise<T> {
  let response: Response;
  let data: T | AuthErrorResponse;
  try {
    response = await fetch(url, { method: "POST", ...init });
    data = (await response.json()) as T | AuthErrorResponse;
  } catch {
    // Offline, aborted, or a non-JSON error page from a proxy.
    throw new AuthApiError("NETWORK");
  }

  if (!response.ok) {
    const error = data as AuthErrorResponse;
    throw new AuthApiError(error.error, error);
  }
  return data as T;
}

/** POSTs JSON and returns the parsed body, throwing AuthApiError on failure. */
export function postJson<T>(url: string, body: unknown): Promise<T> {
  return post<T>(url, {
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

/** POSTs multipart form data (file uploads); same error contract as postJson. */
export function postForm<T>(url: string, body: FormData): Promise<T> {
  return post<T>(url, { body });
}
