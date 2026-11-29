import EventsCarousel from "@/components/EventsCarousel";
import SocialSidebar from "@/components/SocialSidebar";
import Footer from "@/components/Footer";
import { getSplitEvents } from "@/lib/events";

export const revalidate = 60;

export const metadata = {
  title: "Past Events | Nandanam Center for Arts",
};

export default async function PastEventsPage() {
  const { past } = await getSplitEvents();

  return (
    <section id="past-events" className="max-w-[900px] mx-auto px-6 pt-24 pb-44 relative z-10">
      {/* Divider */}
      <div
        className="w-[1px] h-[80px] mx-auto mb-16"
        style={{ background: "linear-gradient(180deg, transparent, hsl(320 55% 55%), transparent)" }}
      />

      <h2 className="font-display whitespace-nowrap text-[6.5vw] sm:text-5xl lg:text-6xl tracking-[3px] text-center text-gradient-wine mb-16">
        Past Events
      </h2>
      <EventsCarousel events={past} />

      <SocialSidebar />
      <Footer />
    </section>
  );
}
