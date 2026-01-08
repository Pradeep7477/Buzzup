import { getSlugType } from "@/lib/getSlugType";
import { notFound } from "next/navigation";
import BusinessListingDetails from "./storeDetail";
import { createMetadata } from "@/lib/metadataUtils";
import { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL;
const DEFAULT_OG_IMAGE = `${BASE_URL}img/brandlogo-chugcart.png`;

export async function generateMetadata({ params: paramsPromise }: { params: Promise<{ slug: string }> }): Promise<Metadata> {

  const { slug } = await paramsPromise;
  const decodedSlug = decodeURIComponent(slug);
  
  const store = await getSlugType(decodedSlug, "store");
  
  const currentUrl = `${BASE_URL}business-listing-details/${slug}`;
  
  const finalImageUrl = store.data?.image || DEFAULT_OG_IMAGE;

  if (!store || !store.data) {
    return createMetadata({
      title: "Store Not Found",
      description: "The store you're looking for does not exist.",
      url: currentUrl,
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
  const decodedSlug = decodeURIComponent(slug);
  const slugType = await getSlugType(decodedSlug, "store");

  if (!slugType || slugType.type !== "store" || !slugType.data?.id) {
    const isPossibleId = /^[0-9a-fA-F-]{20,}$/.test(slug);
    
    if (isPossibleId) {
      try {
        return <BusinessListingDetails storeId={slug} />;
      } catch (error) {
        console.error("Error handling possible ID:", error);
        notFound();
      }
    }
    
    notFound();
  }
  return <BusinessListingDetails storeId={slugType.data.id} />;
}