/**
 * Best-effort login rate limiting — a sliding window keyed by the attempted
 * email, kept in module-level memory. No new dependency (no Redis/KV) was
 * introduced for this, per the admin panel task's "don't add unnecessary
 * infrastructure" instruction, so this has a real limitation worth stating
 * plainly: on Vercel's serverless runtime, memory isn't shared across
 * function instances and resets on a cold start, so a determined attacker
 * spread across many cold invocations isn't fully blocked by this alone.
 * It does stop the common case (repeated attempts hitting the same warm
 * instance) and is a deliberate, documented placeholder — swap it for a
 * durable store (Upstash Redis, Postgres) if the admin panel is ever
 * exposed to real brute-force risk.
 */

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 5;

const attempts = new Map<string, number[]>();

export function isLoginRateLimited(key: string): boolean {
  const now = Date.now();
  const existing = (attempts.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  attempts.set(key, existing);
  return existing.length >= MAX_ATTEMPTS;
}

export function recordLoginAttempt(key: string) {
  const now = Date.now();
  const existing = (attempts.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  existing.push(now);
  attempts.set(key, existing);
}

export function clearLoginAttempts(key: string) {
  attempts.delete(key);
}
