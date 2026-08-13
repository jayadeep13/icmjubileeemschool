import { siteMeta } from "@/data/schoolData";

const routes = [
  "",
  "about",
  "founders",
  "principal-message",
  "academics",
  "admissions",
  "campus-life",
  "gallery",
  "contact",
  "terms",
  "privacy-policy",
];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteMeta.siteUrl}/${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
