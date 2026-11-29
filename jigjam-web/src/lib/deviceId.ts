const KEY = "jigjam.deviceId";
let memory: string | null = null;

/**
 * Anonymous id for this browser: a random UUID made on first visit and kept in localStorage.
 * Not tied to a person. Falls back to an in-memory id when storage is blocked (private modes).
 */
export function getDeviceId(): string {
  try {
    const stored = window.localStorage.getItem(KEY);
    if (stored && /^[0-9a-f-]{36}$/i.test(stored)) return stored;
    const id = crypto.randomUUID();
    window.localStorage.setItem(KEY, id);
    return id;
  } catch {
    memory ??= crypto.randomUUID();
    return memory;
  }
}
