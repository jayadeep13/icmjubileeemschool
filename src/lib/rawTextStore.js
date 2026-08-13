import cloudinary, { isCloudinaryConfigured } from "@/lib/cloudinary";

// A tiny key/value text store backed by Cloudinary raw uploads, used for
// small admin-editable settings (notification bar, admissions year override)
// without needing a separate database.

export async function readRawText(publicId) {
  if (!isCloudinaryConfigured) return null;

  try {
    const resource = await cloudinary.api.resource(publicId, { resource_type: "raw" });
    const res = await fetch(resource.secure_url, { cache: "no-store" });
    if (!res.ok) return null;
    const text = (await res.text()).trim();
    return text || null;
  } catch {
    return null;
  }
}

export async function writeRawText(publicId, text) {
  const trimmed = (text || "").trim();

  if (!trimmed) {
    try {
      await cloudinary.uploader.destroy(publicId, { resource_type: "raw" });
    } catch {
      // Nothing to delete — fine.
    }
    return null;
  }

  const dataUri = `data:text/plain;base64,${Buffer.from(trimmed, "utf-8").toString("base64")}`;
  await cloudinary.uploader.upload(dataUri, {
    public_id: publicId,
    resource_type: "raw",
    overwrite: true,
    invalidate: true,
  });

  return trimmed;
}
