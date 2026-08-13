import { getClassLevels } from "@/lib/classLevels";

export async function GET() {
  const levels = await getClassLevels();
  return Response.json({ levels });
}
