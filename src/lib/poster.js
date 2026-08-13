import cloudinary, { isCloudinaryConfigured, optimizedImageUrl } from "@/lib/cloudinary";

// A single, admin-replaceable promotional poster shown as a popup on the
// homepage. Backed by one fixed Cloudinary public_id — uploading a new
// poster overwrites the previous one, same pattern as the notification bar.
export const POSTER_PUBLIC_ID = "icm-jubilee/site/poster";

export async function getPoster() {
  if (!isCloudinaryConfigured) return null;

  try {
    const resource = await cloudinary.api.resource(POSTER_PUBLIC_ID, {
      resource_type: "image",
    });
    return { url: optimizedImageUrl(resource.secure_url), updatedAt: resource.created_at };
  } catch {
    return null;
  }
}

export async function setPoster(dataUri) {
  const result = await cloudinary.uploader.upload(dataUri, {
    public_id: POSTER_PUBLIC_ID,
    resource_type: "image",
    overwrite: true,
    invalidate: true,
  });
  return { url: optimizedImageUrl(result.secure_url), updatedAt: result.created_at };
}

export async function deletePoster() {
  try {
    await cloudinary.uploader.destroy(POSTER_PUBLIC_ID, { resource_type: "image" });
  } catch {
    // Nothing to delete — fine.
  }
}
