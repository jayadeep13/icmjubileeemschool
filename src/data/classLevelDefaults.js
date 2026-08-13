// Plain constant, safe to import from client components — no server-only
// dependencies. The Cloudinary-backed override lives in @/lib/classLevels
// (server-only) and falls back to this same list.
export const DEFAULT_CLASS_LEVELS = [
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
];
