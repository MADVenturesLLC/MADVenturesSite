import type { Metadata } from "next";
import { SITE } from "@/lib/portfolio";

/**
 * Metadata for one public page.
 *
 * Next.js replaces the parent's whole `openGraph` and `twitter` objects rather
 * than merging them, and a page that sets neither inherits the homepage's
 * cards, including its og:url. Building all three from the same title,
 * description and path keeps each page's social card on its own canonical URL.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  /** Site-relative canonical path with a trailing slash, e.g. "/approach/". */
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: fullTitle,
      description,
      url: path,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
