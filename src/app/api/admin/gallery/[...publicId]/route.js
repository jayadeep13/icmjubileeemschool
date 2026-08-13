import cloudinary, { isCloudinaryConfigured } from "@/lib/cloudinary";
import { slugifyCategory } from "@/lib/gallery";

export async function PATCH(request, { params }) {
  if (!isCloudinaryConfigured) {
    return Response.json({ error: "Cloudinary is not configured." }, { status: 500 });
  }

  const { publicId } = await params;
  const id = decodeURIComponent(publicId.join("/"));

  const body = await request.json().catch(() => ({}));
  const category = body.category?.trim();
  const caption = body.caption?.trim();

  if (!category) {
    return Response.json({ error: "Choose or enter a category." }, { status: 400 });
  }

  const categorySlug = slugifyCategory(category);

  try {
    await cloudinary.uploader.explicit(id, {
      type: "upload",
      tags: `gallery,${categorySlug}`,
      context: { category, caption: caption || category },
    });

    return Response.json({
      ok: true,
      item: { id, category, categorySlug, caption: caption || category },
    });
  } catch (err) {
    console.error("Cloudinary update failed:", err);
    return Response.json({ error: "Update failed. Please try again." }, { status: 502 });
  }
}

export async function DELETE(request, { params }) {
  if (!isCloudinaryConfigured) {
    return Response.json({ error: "Cloudinary is not configured." }, { status: 500 });
  }

  const { publicId } = await params;
  const id = decodeURIComponent(publicId.join("/"));

  try {
    const result = await cloudinary.uploader.destroy(id);
    if (result.result !== "ok" && result.result !== "not found") {
      return Response.json({ error: "Delete failed." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Cloudinary delete failed:", err);
    return Response.json({ error: "Delete failed." }, { status: 502 });
  }
}
