import React from "react";
import Link from "next/link";
import HomepageHero from "./components/HomepageHero";
import ServicesGrid from "./components/ServicesGrid";
import PromoSlider from "./components/PromoSlider";
import FeaturedTalentsSlider from "./components/FeaturedTalentsSlider";
import EventRow from "./components/EventRow";
import JsonLd from "./components/JsonLd";
import { FadeUp, FadeIn, StaggerContainer, StaggerItem } from "./components/motion";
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
      .filter((p) => p.show_in_hero === true && p.cover_image && p.status === "active")
      .slice(0, 5)  // hard cap: max 5 promos in hero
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

      {/* HERO — no entrance delay, immediately visible */}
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

      {/* MANIFESTO */}
      <section className="bg-[#F6F4EF] border-b border-[#E2DFD7] py-[70px] px-6 lg:py-[90px] lg:px-[60px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6 lg:gap-[80px] items-start">
          <FadeUp>
            <p className="font-display text-[0.65rem] font-bold uppercase tracking-[5px] text-[#B88917] border-t border-[#B88917] pt-2 inline-block lg:block">
              Finish Media Hub
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="font-display text-[1.6rem] sm:text-[2.2rem] text-[#0A0A0A] leading-[1.2] font-normal">
              {settings.manifesto ||
                "Finish Media is a premier talent management agency representing elite musicians, dancers, actors, models, and creative artists. We bring exceptional talent closer to global opportunities."}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#050505] border-b border-[#1E1E1E] py-[70px] px-6 lg:py-[100px] lg:px-[60px]">
        <FadeUp className="max-w-[1280px] mx-auto space-y-[60px]">
          <ServicesGrid services={SERVICES} />
        </FadeUp>
      </section>

      {/* EVENTS */}
      <section className="bg-[#F6F4EF] border-b border-[#E2DFD7] py-[70px] px-6 lg:py-[100px] lg:px-[60px]">
        <div className="max-w-[1280px] mx-auto">
          <FadeUp className="border-b border-[#E2DFD7] pb-6 mb-[50px]">
            <h2 className="font-display text-[1.8rem] sm:text-[2.8rem] lg:text-[4rem] font-bold uppercase tracking-[-0.5px] leading-none text-[#0A0A0A]">
              Upcoming Events
            </h2>
          </FadeUp>
          {events.length > 0 ? (
            <StaggerContainer stagger={0.08} className="mb-[50px]">
              {events.map((event) => (
                <StaggerItem key={event.id}>
                  <EventRow event={event} variant="light" />
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="py-14 text-center border border-[#E2DFD7] bg-white mb-[50px]">
              <p className="font-display text-xs font-bold uppercase tracking-[3px] text-[#555552]">
                No upcoming showcase events found
              </p>
            </div>
          )}
          <FadeUp delay={0.1}>
            <Link
              href="/events"
              className="inline-block px-9 py-[15px] bg-[#0A0A0A] border border-[#0A0A0A] text-[#E2B742] hover:bg-[#E2B742] hover:text-[#0A0A0A] hover:border-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
            >
              View More Events
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* TALENTS */}
      {talents.length > 0 && (
        <section className="bg-[#050505] border-b border-[#1E1E1E] py-[70px] px-6 lg:py-[100px] lg:px-[60px]">
          <div className="max-w-[1280px] mx-auto">
            <FadeUp className="border-b border-[#1E1E1E] pb-6 mb-[50px]">
              <h2 className="font-display text-[1.8rem] sm:text-[2.8rem] lg:text-[4rem] font-bold uppercase tracking-[-0.5px] leading-none text-white">
                Our Talents
              </h2>
            </FadeUp>
            <FadeIn delay={0.1} className="mb-[50px]">
              <FeaturedTalentsSlider talents={talents} />
            </FadeIn>
            <FadeUp delay={0.15}>
              <Link
                href="/roster"
                className="inline-block px-9 py-[15px] bg-transparent border border-[#1E1E1E] text-[#6B6B6B] hover:border-white hover:text-white font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
              >
                View All
              </Link>
            </FadeUp>
          </div>
        </section>
      )}

      {/* PROMOTIONS */}
      {promotions.length > 0 && (
        <section className="bg-[#0D0D0D] border-b border-[#1E1E1E] py-[70px] px-6 lg:py-[100px] lg:px-[60px]">
          <div className="max-w-[1280px] mx-auto">
            <FadeUp className="border-b border-[#1E1E1E] pb-6 mb-[50px]">
              <h2 className="font-display text-[1.8rem] sm:text-[2.8rem] lg:text-[4rem] font-bold uppercase tracking-[-0.5px] leading-none text-white">
                Promotions
              </h2>
            </FadeUp>
            <FadeIn delay={0.1}>
              <PromoSlider promotions={promotions} />
            </FadeIn>
          </div>
        </section>
      )}
    </>
  );
}
