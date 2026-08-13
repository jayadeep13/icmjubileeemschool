import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { setAdmissionsYearOverride, getAutoAdmissionsYear } from "@/lib/admissionsYear";

export async function POST(request) {
  if (!isCloudinaryConfigured) {
    return Response.json(
      { error: "Cloudinary is not configured on the server yet. Add CLOUDINARY_* env vars and restart." },
      { status: 500 }
    );
  }

  const { year } = await request.json().catch(() => ({}));
  if (typeof year !== "string") {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  if (year && !/^\d{4}$/.test(year.trim())) {
    return Response.json({ error: "Enter a 4-digit year, e.g. 2027." }, { status: 400 });
  }

  try {
    const saved = await setAdmissionsYearOverride(year);
    return Response.json({ ok: true, year: saved || getAutoAdmissionsYear() });
  } catch (err) {
    console.error("Failed to save admissions year:", err);
    return Response.json({ error: "Save failed. Please try again." }, { status: 502 });
  }
}
