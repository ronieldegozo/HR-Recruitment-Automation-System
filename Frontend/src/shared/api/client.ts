import { beginRequest } from "./request-state";
import { publishError } from "./error-events";
import { publishSuccess } from "./success-state";

export class ApiError extends Error {
  constructor(message: string, public status: number, public method: string,
    public path: string, public requestId: string | null) { super(message); this.name = "ApiError"; }
}

async function sendRequest<T>(path: string, token?: string, method = "GET", body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch("/api/backend/api/v1" + path, {
      method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw new ApiError("Unable to reach the frontend API.", 0, method, path, null);
  }
  const text = await response.text();
  let data: unknown = null;
  try { data = text ? JSON.parse(text) : null; } catch { /* Non-JSON response */ }
  if (!response.ok) {
    const message = data && typeof data === "object" && "message" in data
      ? String(data.message) : "Request failed (" + response.status + ").";
    throw new ApiError(message, response.status, method, path, response.headers.get("x-request-id"));
  }
  return data as T;
}
export async function api<T>(path: string, token?: string, method = "GET", body?: unknown): Promise<T> {
  const finish = beginRequest();
  try {
    const result = await sendRequest<T>(path, token, method, body);
    if (["POST", "PUT", "DELETE", "PATCH"].includes(method.toUpperCase()) && path !== "/auth/login") publishSuccess();
    return result;
  }
  catch (error) {
    const failure = error instanceof ApiError ? error : new ApiError("Unable to complete the request.", 0, method, path, null);
    publishError(failure.message, failure.status);
    throw failure;
  }
  finally { finish(); }
}
