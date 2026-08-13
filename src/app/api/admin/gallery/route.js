import cloudinary, { CLOUDINARY_FOLDER, isCloudinaryConfigured, optimizedImageUrl } from "@/lib/cloudinary";
import { slugifyCategory } from "@/lib/gallery";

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
  const category = formData?.get("category")?.toString().trim();
  const caption = formData?.get("caption")?.toString().trim();

  if (!(file instanceof Blob) || !file.size) {
    return Response.json({ error: "Choose an image to upload." }, { status: 400 });
  }
  if (!category) {
    return Response.json({ error: "Choose or enter a category." }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return Response.json({ error: "Only image files are allowed." }, { status: 400 });
  }
  if (file.size > MAX_FILE_BYTES) {
    return Response.json({ error: "Image is too large (max 8MB)." }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const dataUri = `data:${file.type};base64,${buffer.toString("base64")}`;
  const categorySlug = slugifyCategory(category);

  try {
    const result = await cloudinary.uploader.upload(dataUri, {
      folder: CLOUDINARY_FOLDER,
      tags: ["gallery", categorySlug],
      context: { category, caption: caption || category },
    });

    return Response.json({
      ok: true,
      item: {
        id: result.public_id,
        category,
        categorySlug,
        caption: caption || category,
        image: optimizedImageUrl(result.secure_url),
      },
    });
  } catch (err) {
    console.error("Cloudinary upload failed:", err);
    return Response.json({ error: "Upload failed. Please try again." }, { status: 502 });
  }
}
