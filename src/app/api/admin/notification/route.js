import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { setNotificationText } from "@/lib/notification";

const MAX_LENGTH = 300;

export async function POST(request) {
  if (!isCloudinaryConfigured) {
    return Response.json(
      { error: "Cloudinary is not configured on the server yet. Add CLOUDINARY_* env vars and restart." },
      { status: 500 }
    );
  }

  const { text } = await request.json().catch(() => ({}));
  if (typeof text !== "string") {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  if (text.length > MAX_LENGTH) {
    return Response.json({ error: `Keep it under ${MAX_LENGTH} characters.` }, { status: 400 });
  }

  try {
    const saved = await setNotificationText(text);
    return Response.json({ ok: true, text: saved });
  } catch (err) {
    console.error("Failed to save notification text:", err);
    return Response.json({ error: "Save failed. Please try again." }, { status: 502 });
  }
}
