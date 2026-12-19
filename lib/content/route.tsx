import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPageView } from "@/components/content/ContentPageView";
import { ogImage } from "@/lib/og";
import { pageMetadata } from "@/lib/seo";
import { pageByPath, pagesUnder, rootPages } from "./registry";
import type { ContentPage } from "./types";

type Params = { params: Promise<{ slug: string }> };

/**
 * Everything a content route needs, for one section of the site: "" (top-level pages such as
 * /e-signature), "/for", "/compare" or "/guides". Pages are built ahead of time; any other address
 * in the section is a 404.
 */
export function contentRoute(folder: "" | "/for" | "/compare" | "/guides") {
  const pages = (): ContentPage[] => (folder ? pagesUnder(folder) : rootPages());
  const find = async (params: Params["params"]) => {
    const { slug } = await params;
    return pageByPath(`${folder}/${slug}`);
  };

  return {
    generateStaticParams: () => pages().map((page) => ({ slug: page.path.slice(folder.length + 1) })),

    async generateMetadata({ params }: Params): Promise<Metadata> {
      const page = await find(params);
      return page ? pageMetadata(page) : {};
    },

    async Page({ params }: Params) {
      const page = await find(params);
      if (!page) notFound();
      return <ContentPageView page={page} />;
    },

    async Image({ params }: Params) {
      const page = await find(params);
      return ogImage(page?.ogLine ?? page?.h1 ?? "Truss");
    },
  };
}

export const OG_ALT = "Truss: e-signatures, invoices and card and bank payments for contractors, on iPhone and the web.";
