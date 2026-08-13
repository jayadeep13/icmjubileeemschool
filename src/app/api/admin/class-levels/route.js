import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { setClassLevelsOverride, DEFAULT_CLASS_LEVELS } from "@/lib/classLevels";

const MAX_LEVELS = 20;

export async function POST(request) {
  if (!isCloudinaryConfigured) {
    return Response.json(
      { error: "Cloudinary is not configured on the server yet. Add CLOUDINARY_* env vars and restart." },
      { status: 500 }
    );
  }

  const { levels } = await request.json().catch(() => ({}));
  if (!Array.isArray(levels)) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  if (levels.length > MAX_LEVELS) {
    return Response.json({ error: `Keep it to ${MAX_LEVELS} class levels or fewer.` }, { status: 400 });
  }
  if (levels.some((s) => typeof s !== "string" || !s.trim())) {
    return Response.json({ error: "Class names can't be empty." }, { status: 400 });
  }

  try {
    const saved = await setClassLevelsOverride(levels);
    return Response.json({ ok: true, levels: saved, isDefault: saved === DEFAULT_CLASS_LEVELS });
  } catch (err) {
    console.error("Failed to save class levels:", err);
    return Response.json({ error: "Save failed. Please try again." }, { status: 502 });
  }
}
