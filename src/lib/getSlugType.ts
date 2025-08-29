// lib/getSlugType.ts
import formatSlug from "@/lib/format-slug";
import { getBusinessMetaList, getEventMetaList } from "@/lib/getTrending";

export async function getSlugType(slug: string, type: "store" | "event") {
  if (type === "store") {
    const trendingStores = await getBusinessMetaList();
    const store = trendingStores?.find((s: any) => formatSlug(s.name) === slug);
    if (store) return { type: "store", data: store};
  }

  if (type === "event") {
    const trendingEvents = await getEventMetaList();
    const event = trendingEvents?.find((e: any) => formatSlug(e.name) === slug);
    if (event) return { type: "event", data: event };
  }

  return { type: "not-found" };
}
