import type { Metadata } from "next";

/**
 * Metadata for one page. Next.js replaces the whole openGraph object of the layout,
 * so every page has to state its own title, description, address and image.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = "/opengraph-image",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const shareTitle = `${title} | Bilal Ahmed`;
  return {
    title,
    description,
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      type: "website",
      siteName: "Bilal Ahmed",
      images: [{ url: image, width: 1200, height: 630, alt: shareTitle }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
  };
}
