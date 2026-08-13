import { getAdmissionsYear, getAutoAdmissionsYear } from "@/lib/admissionsYear";

export async function GET() {
  const year = await getAdmissionsYear();
  const auto = getAutoAdmissionsYear();
  return Response.json({ year, auto, isOverridden: year !== auto });
}
