import { getSlugType } from "@/lib/getSlugType";
import { notFound } from "next/navigation";
// import EventDetailspage from "../page";
import EventDetailspage from "../page";
import { Metadata } from "next";
import { createMetadata } from "@/lib/metadataUtils";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL;
const DEFAULT_OG_IMAGE = `${BASE_URL}img/brandlogo-chugcart.png`;

export async function generateMetadata({ params: paramsPromise }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await paramsPromise;
  const event = await getSlugType(slug, "event");
  console.log("event data", event)
  const currentUrl = `${BASE_URL}events-details/${slug}`
  const finalImageUrl = event.data?.image || DEFAULT_OG_IMAGE;

  if (!event) {
    return createMetadata({
      title: "Event not found",
      description: "The event you're looking for does not exist.",
    });
  }

  return createMetadata({
    title: event.data.name,
    keywords: event.data.metaKeyword,
    description: event.data.metaDescription,
    image: finalImageUrl,
    url: currentUrl,
  });
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const slugType = await getSlugType(slug, "event");

  switch (slugType.type) {
    case "event":
      return <EventDetailspage eventId={slugType.data?.id} />;
    default:
      notFound();
  }
}