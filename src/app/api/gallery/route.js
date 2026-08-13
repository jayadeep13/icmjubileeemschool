import { getGalleryData } from "@/lib/gallery";

export async function GET() {
  const data = await getGalleryData();
  return Response.json(data);
}
