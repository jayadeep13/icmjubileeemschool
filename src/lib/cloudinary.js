import { v2 as cloudinary } from "cloudinary";

export const CLOUDINARY_FOLDER = "icm-jubilee/gallery";

export const isCloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

// Cloudinary can deliver any uploaded format (jpg/jpeg/png/etc) as WebP or
// AVIF automatically, picked per-browser, with no re-upload needed — this
// just injects that transformation into the delivery URL.
export function optimizedImageUrl(url) {
  if (!url) return url;
  return url.replace("/upload/", "/upload/f_auto,q_auto/");
}

export default cloudinary;
