import type { MetadataRoute } from "next";
import { CONTENT_PAGES, STATIC_PAGES } from "@/lib/content/registry";
import { SITE_URL } from "@/lib/links";

/** Every page of the site, with when its content last changed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
  return [
    ...STATIC_PAGES.map((page) => ({ url: url(page.path), lastModified: page.updated })),
    ...CONTENT_PAGES.map((page) => ({ url: url(page.path), lastModified: page.updated })),
  ];
}
