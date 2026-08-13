import { readRawText, writeRawText } from "@/lib/rawTextStore";
import { schoolData } from "@/data/schoolData";

export const ADMISSIONS_YEAR_PUBLIC_ID = "icm-jubilee/site/admissions-year";

// Auto value: the current year in India Standard Time, so it rolls over on
// its own every 1st January IST without needing anyone to edit anything.
export function getAutoAdmissionsYear() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
  }).format(new Date());
}

// Admin can set a manual override (e.g. to switch early); clearing it in
// /admin goes back to the automatic IST-based year.
export async function getAdmissionsYear() {
  const override = await readRawText(ADMISSIONS_YEAR_PUBLIC_ID);
  return override || getAutoAdmissionsYear() || schoolData.admissionsYear;
}

export async function setAdmissionsYearOverride(year) {
  return writeRawText(ADMISSIONS_YEAR_PUBLIC_ID, year);
}
