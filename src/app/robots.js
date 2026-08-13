import { siteMeta } from "@/data/schoolData";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteMeta.siteUrl}/sitemap.xml`,
  };
}
