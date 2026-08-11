import type { MetadataRoute } from "next";

// TODO: replace with the real deployed domain once live on Vercel
const BASE_URL = "https://gks-info.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/phd", "/masters", "/bachelors", "/life-in-korea"];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));
}
