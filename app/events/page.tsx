import React from "react";
import PageHero from "@/app/components/PageHero";
import EventsArchiveClient from "@/app/components/EventsArchiveClient";
import RevealSection from "@/app/components/RevealSection";
import { getEvents, getTalents } from "@/lib/finishMediaData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Events",
  description:
    "Concerts, launches, brand activations, and showcases produced by Finish Media.",
};

export default async function EventsPage() {
  const [events, talents] = await Promise.all([getEvents(), getTalents()]);
  const heroImage =
    events.find((e) => e.cover_image)?.cover_image ||
    "/images/finishmedia/homepage-hero-model.png";

  return (
    <>
      <PageHero
        title="Events"
        subtitle="Live shows, album release parties, festivals, and special appearances from our roster."
        image={heroImage}
      />
      <section className="bg-[#F6F4EF]">
        <RevealSection className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-14 sm:py-20">
          <EventsArchiveClient events={events} talents={talents} />
        </RevealSection>
      </section>
    </>
  );
}
