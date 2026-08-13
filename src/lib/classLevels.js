import { readRawText, writeRawText } from "@/lib/rawTextStore";
import { DEFAULT_CLASS_LEVELS } from "@/data/classLevelDefaults";

export { DEFAULT_CLASS_LEVELS };

export const CLASS_LEVELS_PUBLIC_ID = "icm-jubilee/site/class-levels";

// Admin can add/remove class levels (e.g. Class 8, 9, 10 as the school
// grows); clearing the override in /admin goes back to the default list.
export async function getClassLevels() {
  const raw = await readRawText(CLASS_LEVELS_PUBLIC_ID);
  if (!raw) return DEFAULT_CLASS_LEVELS;

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter((s) => typeof s === "string" && s.trim());
    }
  } catch {
    // fall through to default
  }
  return DEFAULT_CLASS_LEVELS;
}

export async function setClassLevelsOverride(levels) {
  if (!Array.isArray(levels) || levels.length === 0) {
    await writeRawText(CLASS_LEVELS_PUBLIC_ID, "");
    return DEFAULT_CLASS_LEVELS;
  }

  const cleaned = levels.map((s) => String(s).trim()).filter(Boolean);
  await writeRawText(CLASS_LEVELS_PUBLIC_ID, JSON.stringify(cleaned));
  return cleaned;
}
