import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const HOME_LAST_UPDATE = "2026-12-23";
const PRIVACY_LAST_UPDATE = "2026-08-21";
const CATEGORY_LAST_UPDATE = "2026-12-22";

const categoryPages: MetadataRoute.Sitemap = [
  "/produtos/material-basico",
  "/produtos/acabamento",
  "/produtos/ferragens",
  "/produtos/hidraulico",
  "/promocoes",
].map((path) => ({
  url: `${SITE_URL}${path}`,
  lastModified: new Date(CATEGORY_LAST_UPDATE),
  changeFrequency: "monthly",
  priority: 0.8,
}));

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(HOME_LAST_UPDATE),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/politica-de-privacidade`,
      lastModified: new Date(PRIVACY_LAST_UPDATE),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...categoryPages,
  ];
}
