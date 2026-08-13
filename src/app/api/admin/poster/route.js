import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { setPoster, deletePoster } from "@/lib/poster";

const MAX_FILE_BYTES = 8 * 1024 * 1024;

export async function POST(request) {
  if (!isCloudinaryConfigured) {
    return Response.json(
      { error: "Cloudinary is not configured on the server yet. Add CLOUDINARY_* env vars and restart." },
      { status: 500 }
    );
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");

  if (!(file instanceof Blob) || !file.size) {
    return Response.json({ error: "Choose an image to upload." }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return Response.json({ error: "Only image files are allowed." }, { status: 400 });
  }
  if (file.size > MAX_FILE_BYTES) {
    return Response.json({ error: "Image is too large (max 8MB)." }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const dataUri = `data:${file.type};base64,${buffer.toString("base64")}`;

  try {
    const poster = await setPoster(dataUri);
    return Response.json({ ok: true, poster });
  } catch (err) {
    console.error("Poster upload failed:", err);
    return Response.json({ error: "Upload failed. Please try again." }, { status: 502 });
  }
}

export async function DELETE() {
  await deletePoster();
  return Response.json({ ok: true });
}
