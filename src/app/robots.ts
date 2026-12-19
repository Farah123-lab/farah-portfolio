import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Built once, ahead of time (needed for the GitHub Pages copy)
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
