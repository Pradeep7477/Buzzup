// // lib/getTrending.ts

// import endUserServices from "@/app/services/endUser-services";

// export async function getTrendingData() {
//   try {
//     const [storesAndCouponsResponse, eventsResponse] = await Promise.allSettled([
//       endUserServices.GetBusinessMetaList(),
//       endUserServices.GetEventMetaList()
//     ]);

//     const trendingStores = 
//       storesAndCouponsResponse.status === "fulfilled"
//         ? storesAndCouponsResponse.value || []
//         : [];

//     const trendingEvents = eventsResponse.status === "fulfilled" ? eventsResponse.value || []: [];
        

//     return { trendingStores, trendingEvents };
//   } catch (err) {
//     console.error("Trending API error:", err);
//     return { trendingStores: [], trendingEvents: [] };
//   }
// }

// lib/getTrending.ts
import endUserServices from "@/app/services/endUser-services";

type CacheEntry<T> = {
  data: T;
  timestamp: number;
};

const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes
let businessCache: CacheEntry<any[]> | null = null;
let eventCache: CacheEntry<any[]> | null = null;

/**
 * Get Business Meta List with cache
 */
export async function getBusinessMetaList() {
  const now = Date.now();

  // if (businessCache && now - businessCache.timestamp < CACHE_DURATION) {
  //   console.log("getBusinessMetaList cached data", businessCache.data)
  //   return businessCache.data;
  // }

  try {
    const res = await endUserServices.GetBusinessMetaList();
    if (res) {
      console.log("getBusinessMetaList", res)
      businessCache = { data: res, timestamp: now };
      return res;
    }
  } catch (err) {
    console.error("BusinessMetaList API error:", err);
  }

  return [];
}

/**
 * Get Event Meta List with cache
 */
export async function getEventMetaList() {
  const now = Date.now();

  // if (eventCache && now - eventCache.timestamp < CACHE_DURATION) {
  //   console.log("getEventMetaList cached data", eventCache.data)
  //   return eventCache.data;
  // }

  try {
    const res = await endUserServices.GetEventMetaList();
    if (res) {
      console.log("getEventMetaList", res)
      eventCache = { data: res, timestamp: now };
      return res;
    }
  } catch (err) {
    console.error("EventMetaList API error:", err);
  }

  return [];
}

/**
 * Combined Trending Data (uses both)
 */
export async function getTrendingData() {
  try {
    const [storesAndCouponsResponse, eventsResponse] = await Promise.allSettled([
      getBusinessMetaList(),
      getEventMetaList(),
    ]);

    const trendingStores =
      storesAndCouponsResponse.status === "fulfilled"
        ? storesAndCouponsResponse.value
        : [];

    const trendingEvents =
      eventsResponse.status === "fulfilled" ? eventsResponse.value : [];

    return { trendingStores, trendingEvents };
  } catch (err) {
    console.error("Trending API error:", err);
    return { trendingStores: [], trendingEvents: [] };
  }
}
