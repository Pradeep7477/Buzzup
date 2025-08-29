import { getSlugType } from "@/lib/getSlugType";
import { notFound } from "next/navigation";
import BusinessListingDetails from "./storeDetail";
import { createMetadata } from "@/lib/metadataUtils";
import { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL;
const DEFAULT_OG_IMAGE = `${BASE_URL}img/brandlogo-chugcart.png`;

export async function generateMetadata({ params: paramsPromise }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await paramsPromise;
  const store = await getSlugType(slug, "store");
  console.log("store data", store)
  const currentUrl = `${BASE_URL}business-listing-details/${slug}`
  const finalImageUrl = store.data?.image || DEFAULT_OG_IMAGE;

  if (!store) {
    return createMetadata({
      title: "store not found",
      description: "The store you're looking for does not exist.",
    });
  }

  return createMetadata({
    title: store.data.name,
    keywords: store.data.metaKeyword,
    description: store.data.metaDescription,
    image: finalImageUrl,
    url: currentUrl,
  });
}

export default async function StorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const slugType = await getSlugType(slug, "store");

  switch (slugType.type) {
    case "store":
      return <BusinessListingDetails storeId={slugType.data?.id} />;
    default:
      notFound();
  }
}
