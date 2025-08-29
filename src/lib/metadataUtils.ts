// lib/metadataUtils.ts
import type { Metadata } from "next";

export function createMetadata({
  title,
  description,
  image,
  url,
  keywords
}: {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  keywords?: string[];
}): Metadata {

  return {
    title: title || "Default Title",
    description: description || "Default description",
    keywords: keywords || "Default description",
    openGraph: {
      title: title || "Default Title",
      description: description || "Default description",
      url,
      siteName: 'Chug Cart',
      images: image ? [{ url: image }] : [],
      type: 'website',
    },
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    twitter: {
      card: "summary_large_image",
      title: title || "Default Title",
      description: description || "Default description",
      images: image ? [image] : [],
    },
  };
}
