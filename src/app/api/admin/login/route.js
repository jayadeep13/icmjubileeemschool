import { timingSafeEqual } from "crypto";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
} from "@/lib/adminAuth";

function passwordsMatch(input, expected) {
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request) {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured) {
    return Response.json(
      { error: "Admin password is not configured on the server yet." },
      { status: 500 }
    );
  }

  const { password } = await request.json().catch(() => ({}));
  if (typeof password !== "string" || !passwordsMatch(password, configured)) {
    return Response.json({ error: "Incorrect password." }, { status: 401 });
  }

  const response = Response.json({ ok: true });
  response.headers.set(
    "Set-Cookie",
    `${SESSION_COOKIE}=${createSessionToken()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_MAX_AGE_SECONDS}${
      process.env.NODE_ENV === "production" ? "; Secure" : ""
    }`
  );
  return response;
}
