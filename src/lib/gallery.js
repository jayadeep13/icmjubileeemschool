import cloudinary, { CLOUDINARY_FOLDER, isCloudinaryConfigured, optimizedImageUrl } from "@/lib/cloudinary";
import { galleryCategories as fallbackCategories, galleryItems as fallbackItems } from "@/data/galleryData";

const BASE_CATEGORIES = fallbackCategories.filter((c) => c !== "All");

function titleCase(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

export function slugifyCategory(label) {
  return label
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// When Cloudinary isn't configured yet, keep the site working with the
// existing static placeholder gallery instead of erroring.
async function getFallbackData() {
  return { categories: fallbackCategories, items: fallbackItems };
}

export async function getGalleryData() {
  if (!isCloudinaryConfigured) return getFallbackData();

  try {
    const result = await cloudinary.search
      .expression(`folder:${CLOUDINARY_FOLDER}`)
      .sort_by("created_at", "desc")
      .with_field("context")
      .with_field("tags")
      .max_results(200)
      .execute();

    const items = (result.resources || []).map((r) => {
      const categorySlug = (r.tags || []).find((t) => t !== "gallery") || "uncategorized";
      const category = r.context?.custom?.category || titleCase(categorySlug);
      return {
        id: r.public_id,
        category,
        categorySlug,
        caption: r.context?.custom?.caption || category,
        image: optimizedImageUrl(r.secure_url),
      };
    });

    const discovered = Array.from(new Set(items.map((i) => i.category)));
    const categories = ["All", ...Array.from(new Set([...BASE_CATEGORIES, ...discovered]))];

    return { categories, items };
  } catch (err) {
    console.error("Failed to load gallery from Cloudinary:", err);
    return getFallbackData();
  }
}
