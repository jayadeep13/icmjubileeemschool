import { getPoster } from "@/lib/poster";

export async function GET() {
  const poster = await getPoster();
  return Response.json({ poster });
}
