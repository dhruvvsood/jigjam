/** Every JSON response has one of these two shapes, so the web app can handle them in one place. */
export type ApiSuccess<T> = { ok: true; data: T };
export type ApiFailure = { ok: false; error: { code: string; message: string; details?: unknown } };
export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export const ok = <T>(data: T): ApiSuccess<T> => ({ ok: true, data });
export const fail = (code: string, message: string, details?: unknown): ApiFailure => ({
  ok: false,
  error: details === undefined ? { code, message } : { code, message, details },
});
