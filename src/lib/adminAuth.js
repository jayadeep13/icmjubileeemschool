import { createHmac, timingSafeEqual } from "crypto";

export const SESSION_COOKIE = "icm_admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

function sign(payload) {
  const secret = process.env.ADMIN_PASSWORD || "";
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export function createSessionToken() {
  const expires = Date.now() + SESSION_TTL_MS;
  const payload = String(expires);
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token) {
  if (!token || !process.env.ADMIN_PASSWORD) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;

  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;

  const expires = Number(payload);
  return Number.isFinite(expires) && Date.now() < expires;
}

export const SESSION_MAX_AGE_SECONDS = SESSION_TTL_MS / 1000;
