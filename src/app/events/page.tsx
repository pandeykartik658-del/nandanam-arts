import EventsClient from "./EventsClient";
import type { StageItem } from "@/components/StageCarousel";
import { getSplitEvents } from "@/lib/events";

export const revalidate = 60;

export const metadata = {
  title: "Events | Nandanam Center for Arts",
};

export default async function EventsPage() {
  const { upcoming } = await getSplitEvents();

  // One carousel card per upcoming event
  const items: StageItem[] = upcoming.map((e) => {
    const date = `${e.day} ${e.month} ${e.year}`;
    const details = [e.description, `Venue: ${e.location}`].filter(Boolean).join(" — ");
    return {
      title: e.title || date,
      description: details,
      image: e.rawImage || e.image,
      eyebrow: e.title ? date : "Upcoming Event",
      meta: e.time,
    };
  });

  return <EventsClient items={items} />;
}
