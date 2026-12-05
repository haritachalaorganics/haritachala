const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

const attempts = new Map<string, number[]>();

function recentFailures(key: string): number[] {
  const now = Date.now();
  return (attempts.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
}

export function isRateLimited(key: string): boolean {
  return recentFailures(key).length >= MAX_ATTEMPTS;
}

export function recordFailure(key: string): void {
  const timestamps = recentFailures(key);
  timestamps.push(Date.now());
  attempts.set(key, timestamps);
}

export function clearAttempts(key: string): void {
  attempts.delete(key);
}
