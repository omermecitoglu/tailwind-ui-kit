const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Turns an ISO 8601 instant into a `datetime-local` value in the browser's time zone (`2026-11-30T14:00`).
 * Seconds are kept only when they aren't zero. Returns `""` for `null` and for invalid strings.
 */
export function isoToLocal(iso: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  const seconds = date.getSeconds() ? `:${pad(date.getSeconds())}` : "";
  return `${day}T${time}${seconds}`;
}

/**
 * Turns a `datetime-local` value, read as the browser's local time, into an ISO 8601 instant in UTC.
 * Returns `null` for `""` (an empty or incomplete input) and for invalid strings.
 */
export function localToIso(local: string): string | null {
  if (!local) return null;
  // A date-time string without an offset is parsed as local time
  const date = new Date(local);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}
