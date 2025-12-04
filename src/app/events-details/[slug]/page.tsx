import { getSlugType } from "@/lib/getSlugType";
import { notFound } from "next/navigation";
import EventDetailspage from "../page";
import { Metadata } from "next";
import { createMetadata } from "@/lib/metadataUtils";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "";
const DEFAULT_OG_IMAGE = `${BASE_URL}img/brandlogo-chugcart.png`;

const decodeSlug = (slug: string): string => {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
};

const parseKeywords = (keywords: string | undefined): string[] => {
  if (!keywords) return [];

  if (Array.isArray(keywords)) return keywords;
  
  return keywords
    .split(/[,|]/)
    .map(keyword => keyword.trim())
    .filter(keyword => keyword.length > 0);
};

interface EventData {
  id: string;
  name?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  image?: string;
}

interface SlugTypeResponse {
  type: string;
  data?: EventData;
}

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ 
  params: paramsPromise 
}: EventPageProps): Promise<Metadata> {
  try {
    const { slug } = await paramsPromise;
    const decodedSlug = decodeSlug(slug);
    
    const event: SlugTypeResponse = await getSlugType(decodedSlug, "event");
    const currentUrl = `${BASE_URL}events-details/${slug}`;
    
    if (!event || event.type === "not-found" || !event.data) {
      return createMetadata({
        title: "Event not found",
        description: "The event you're looking for does not exist.",
        image: DEFAULT_OG_IMAGE,
        url: currentUrl,
      });
    }

    const finalImageUrl = event.data.image || DEFAULT_OG_IMAGE;
    const keywordsArray = parseKeywords(event.data.metaKeyword);
    
    return createMetadata({
      title: event.data.name || "Event Details",
      keywords: keywordsArray,
      description: event.data.metaDescription || "Discover event details and information",
      image: finalImageUrl,
      url: currentUrl,
    });
  } catch {
    return createMetadata({
      title: "Event Details",
      description: "Discover event details and information",
      image: DEFAULT_OG_IMAGE,
    });
  }
}

export default async function EventPage({ 
  params 
}: EventPageProps) {
  try {
    const { slug } = await params;
    const decodedSlug = decodeSlug(slug);
    
    const slugType: SlugTypeResponse = await getSlugType(decodedSlug, "event");
    
    if (!slugType || slugType.type === "not-found") {
      notFound();
    }
    
    if (slugType.type !== "event" || !slugType.data || !slugType.data.id) {
      notFound();
    }
    
    return <EventDetailspage eventId={slugType.data.id} />;
    
  } catch {
    notFound();
  }
}