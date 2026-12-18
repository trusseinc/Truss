import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/pricing", "/team"].map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
