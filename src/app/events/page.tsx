import EventsClient from "./EventsClient";
import type { StageItem } from "@/components/StageCarousel";
import { getOtherEvents } from "@/sanity/client";
import { getSplitEvents } from "@/lib/events";

export const revalidate = 60;

export const metadata = {
  title: "Events | Nandanam Center for Arts",
};

// "2025-03-10" -> "10 MAR 2025" (UTC, so the day never shifts)
const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`)
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })
    .toUpperCase();

export default async function EventsPage() {
  const otherEvents = await getOtherEvents();

  let items: StageItem[];

  if (otherEvents && otherEvents.length > 0) {
    // One card per "Other Events" entry in Sanity, with its photo gallery
    items = otherEvents.map((e: any) => ({
      title: e.title,
      description: e.text || "",
      image: e.images || [],
      eyebrow: e.date ? formatDate(e.date) : "Event",
      meta: e.location,
    }));
  } else {
    // Fallback until entries are added: past event posters
    const { past } = await getSplitEvents();
    items = past.map((e) => {
      const date = `${e.day} ${e.month} ${e.year}`;
      const details = [e.description, `Venue: ${e.location}`].filter(Boolean).join(" — ");
      return {
        title: e.title || date,
        description: details,
        image: e.rawImage || e.image,
        eyebrow: e.title ? date : "Past Event",
        meta: e.time,
      };
    });
  }

  return <EventsClient items={items} />;
}
