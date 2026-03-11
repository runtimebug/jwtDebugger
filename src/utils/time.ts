/**
 * Formats a Unix timestamp (seconds) into a human-readable date string.
 */
export function formatTimestamp(ts: number): string {
  const date = new Date(ts * 1000);
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  });
}

/**
 * Returns a relative time description (e.g., "2 hours ago", "in 3 days").
 */
export function relativeTime(ts: number): string {
  const now = Math.floor(Date.now() / 1000);
  const diff = ts - now;
  const absDiff = Math.abs(diff);

  if (absDiff < 60) return diff >= 0 ? "just now" : "just now";
  if (absDiff < 3600) {
    const mins = Math.floor(absDiff / 60);
    return diff > 0 ? `in ${mins}m` : `${mins}m ago`;
  }
  if (absDiff < 86400) {
    const hours = Math.floor(absDiff / 3600);
    return diff > 0 ? `in ${hours}h` : `${hours}h ago`;
  }
  const days = Math.floor(absDiff / 86400);
  return diff > 0 ? `in ${days}d` : `${days}d ago`;
}

/**
 * Checks if a Unix timestamp (seconds) is in the past.
 */
export function isExpired(ts: number): boolean {
  return ts * 1000 < Date.now();
}

/**
 * Formats a timestamp for history entries (ms).
 */
export function formatHistoryDate(ms: number): string {
  const date = new Date(ms);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}
