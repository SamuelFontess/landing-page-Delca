import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const HOME_LAST_UPDATE = "2026-12-02";
const PRIVACY_LAST_UPDATE = "2026-08-21";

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
  ];
}
