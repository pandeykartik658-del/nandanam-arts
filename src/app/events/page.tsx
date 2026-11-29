import EventsClient from "./EventsClient";
import type { StageItem } from "@/components/StageCarousel";
import { getOtherEvents } from "@/sanity/client";

export const revalidate = 60;

export const metadata = {
  title: "Events | Nandanam Center for Arts",
};

export default async function EventsPage() {
  const otherEvents = await getOtherEvents();

  // One card per "Other Events" entry in Sanity (newest first), with its photo gallery.
  // The top strip of the card shows the title.
  const items: StageItem[] = (otherEvents || []).map((e: any) => ({
    title: e.title,
    description: e.text || "",
    image: e.images || [],
    eyebrow: e.title,
  }));

  return <EventsClient items={items} />;
}
