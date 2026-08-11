import type { MetadataRoute } from "next";

// TODO: replace with the real deployed domain once live on Vercel
const BASE_URL = "https://gks-info.example";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
