import { timingSafeEqual } from "node:crypto";

// Vercel Cron and the external cron job send `Authorization: Bearer <CRON_SECRET>`.
// Fails closed when the secret is missing, and compares in constant time.
export function isAuthorizedCron(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;

  const expected = Buffer.from(`Bearer ${secret}`);
  const received = Buffer.from(request.headers.get("authorization") ?? "");
  return expected.length === received.length && timingSafeEqual(expected, received);
}
