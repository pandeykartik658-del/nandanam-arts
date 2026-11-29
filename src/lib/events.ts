import { getEvents, urlFor } from "@/sanity/client";
import type { CarouselEvent } from "@/components/EventsCarousel";

// rawImage is the original Sanity image object (keeps its blur placeholder)
type DatedEvent = CarouselEvent & { dateObj: Date; rawImage: any };

// Fetches all events from Sanity and splits them into upcoming and past,
// comparing against the full event date and time.
export async function getSplitEvents(): Promise<{ upcoming: DatedEvent[]; past: DatedEvent[] }> {
  const sanityEvents = await getEvents();

  const formatted: DatedEvent[] = (sanityEvents || []).map((e: any) => {
    const d = new Date(e.date);
    return {
      id: e._id,
      day: d.getDate().toString().padStart(2, "0"),
      month: d.toLocaleString("default", { month: "short" }).toUpperCase(),
      year: d.getFullYear().toString(),
      title: e.title,
      time: e.time || "TBA",
      description: e.description,
      location: e.location ? e.location.replace(/^Venue\s*:\s*/i, "") : "TBA",
      category: e.category || "All",
      image: e.image ? urlFor(e.image).toString() : "/assets/dancer1.jpg",
      dateObj: d,
      rawImage: e.image || null,
    };
  });

  const now = new Date();
  return {
    upcoming: formatted.filter((e) => e.dateObj >= now),
    // Most recent past event first
    past: formatted.filter((e) => e.dateObj < now).reverse(),
  };
}
