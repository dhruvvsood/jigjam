/** An error that is safe to show to the client. Anything else becomes a generic 500. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }

  static badRequest(message: string, details?: unknown) {
    return new ApiError(400, "bad_request", message, details);
  }
  static notFound(message = "Not found") {
    return new ApiError(404, "not_found", message);
  }
  static forbidden(message = "Not allowed") {
    return new ApiError(403, "forbidden", message);
  }
  static tooMany(message = "Slow down a little") {
    return new ApiError(429, "rate_limited", message);
  }
}
