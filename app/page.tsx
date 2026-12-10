import React from "react";
import Link from "next/link";
import HomepageHero from "./components/HomepageHero";
import ServicesGrid from "./components/ServicesGrid";
import PromoSlider from "./components/PromoSlider";
import FeaturedTalentsSlider from "./components/FeaturedTalentsSlider";
import EventRow from "./components/EventRow";
import RevealSection from "./components/RevealSection";
import JsonLd from "./components/JsonLd";
import {
  getTalents,
  getUpcomingEvents,
  getPromotions,
  getSettings,
} from "@/lib/finishMediaData";
import { SERVICES } from "@/app/data/finishmedia";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [talents, events, promotions, settings] = await Promise.all([
    getTalents(),
    getUpcomingEvents(3),
    getPromotions(),
    getSettings(),
  ]);

  const heroSlides = [
    {
      image: "/images/finishmedia/homepage-hero-model.png",
      title: "Finish Media",
      isFullBleed: true,
    },
    ...promotions
      .filter((p) => p.show_in_hero !== false && p.cover_image)
      .map((p) => ({
        image: p.cover_image!,
        badge: "Promotion",
        title: p.title,
        href: p.external_url || `/promotions/${p.slug}`,
        isFullBleed: false,
      })),
  ];

  return (
    <>
      <JsonLd />

      {/* HERO */}
      <HomepageHero
        headline={
          settings.hero_headline || "Your Number 1 Talent Management Platform"
        }
        subtext={
          settings.hero_subtext ||
          "Representing elite musicians, dancers, actors, models, and creative artists."
        }
        slides={heroSlides}
      />

      {/* MANIFESTO (Warm Light Editorial Break) */}
      <section className="bg-[#F6F4EF] border-b border-[#E2DFD7] py-[70px] px-6 lg:py-[90px] lg:px-[60px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6 lg:gap-[80px] items-start">
          <div>
            <p className="font-display text-[0.65rem] font-bold uppercase tracking-[5px] text-[#B88917] border-t border-[#B88917] pt-2 inline-block lg:block">
              Finish Media Hub
            </p>
          </div>
          <div>
            <p className="font-display text-[1.6rem] sm:text-[2.2rem] text-[#0A0A0A] leading-[1.2] font-normal">
              {settings.manifesto ||
                "Finish Media is a premier talent management agency representing elite musicians, dancers, actors, models, and creative artists. We bring exceptional talent closer to global opportunities."}
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#050505] border-b border-[#1E1E1E] py-[70px] px-6 lg:py-[100px] lg:px-[60px]">
        <RevealSection className="max-w-[1280px] mx-auto space-y-[60px]">
          <ServicesGrid services={SERVICES} />
        </RevealSection>
      </section>

      {/* EVENTS (Warm Light Editorial Timetable) */}
      <section className="bg-[#F6F4EF] border-b border-[#E2DFD7] py-[70px] px-6 lg:py-[100px] lg:px-[60px]">
        <RevealSection className="max-w-[1280px] mx-auto">
          <div className="border-b border-[#E2DFD7] pb-6 mb-[50px]">
            <h2 className="font-display text-[1.8rem] sm:text-[2.8rem] lg:text-[4rem] font-bold uppercase tracking-[-0.5px] leading-none text-[#0A0A0A]">
              Upcoming Events
            </h2>
          </div>
          {events.length > 0 ? (
            <div className="mb-[50px]">
              {events.map((event) => (
                <EventRow key={event.id} event={event} variant="light" />
              ))}
            </div>
          ) : (
            <div className="py-14 text-center border border-[#E2DFD7] bg-white mb-[50px]">
              <p className="font-display text-xs font-bold uppercase tracking-[3px] text-[#555552]">
                No upcoming showcase events found
              </p>
            </div>
          )}
          <Link
            href="/events"
            className="inline-block px-9 py-[15px] bg-[#0A0A0A] border border-[#0A0A0A] text-[#E2B742] hover:bg-[#E2B742] hover:text-[#0A0A0A] hover:border-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
          >
            View More Events
          </Link>
        </RevealSection>
      </section>

      {/* TALENTS */}
      {talents.length > 0 && (
        <section className="bg-[#050505] border-b border-[#1E1E1E] py-[70px] px-6 lg:py-[100px] lg:px-[60px]">
          <RevealSection className="max-w-[1280px] mx-auto">
            <div className="border-b border-[#1E1E1E] pb-6 mb-[50px]">
              <h2 className="font-display text-[1.8rem] sm:text-[2.8rem] lg:text-[4rem] font-bold uppercase tracking-[-0.5px] leading-none text-white">
                Our Talents
              </h2>
            </div>
            <div className="mb-[50px]">
              <FeaturedTalentsSlider talents={talents} />
            </div>
            <Link
              href="/roster"
              className="inline-block px-9 py-[15px] bg-transparent border border-[#1E1E1E] text-[#6B6B6B] hover:border-white hover:text-white font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
            >
              View All
            </Link>
          </RevealSection>
        </section>
      )}

      {/* PROMOTIONS */}
      {promotions.length > 0 && (
        <section className="bg-[#0D0D0D] border-b border-[#1E1E1E] py-[70px] px-6 lg:py-[100px] lg:px-[60px]">
          <RevealSection className="max-w-[1280px] mx-auto">
            <div className="border-b border-[#1E1E1E] pb-6 mb-[50px]">
              <h2 className="font-display text-[1.8rem] sm:text-[2.8rem] lg:text-[4rem] font-bold uppercase tracking-[-0.5px] leading-none text-white">
                Promotions
              </h2>
            </div>
            <PromoSlider promotions={promotions} />
          </RevealSection>
        </section>
      )}
    </>
  );
}
