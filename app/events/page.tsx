import React from "react";
import EventsArchiveClient from "@/app/components/EventsArchiveClient";
import RevealSection from "@/app/components/RevealSection";
import { FadeUp } from "@/app/components/motion";
import { getEvents, getTalents } from "@/lib/finishMediaData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Events",
  description:
    "Concerts, launches, brand activations, and showcases produced by Finish Media.",
};

export default async function EventsPage() {
  const [events, talents] = await Promise.all([getEvents(), getTalents()]);

  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");

  return (
    <>
      {/* Dark full-width hero — immediately visible, no animation delay */}
      <section className="bg-[#0a0708] border-b border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24">
          <h1 className="font-display text-[4.5rem] sm:text-[7rem] lg:text-[9rem] font-black uppercase leading-[0.88] tracking-[-2px] text-white mb-6">
            Events
          </h1>
          <p className="text-sm sm:text-base text-[#9B9B9B] font-light leading-relaxed max-w-lg mb-8">
            Live shows, showcases, and special appearances from our roster of talent.
          </p>
          {/* Pill counts — subtle entrance */}
          <FadeUp delay={0.15}>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E2B742] font-display text-xs font-extrabold uppercase tracking-[2px] text-[#050505]">
                Upcoming
                <span className="w-5 h-5 rounded-full bg-[#050505] text-[#E2B742] text-[10px] font-black flex items-center justify-center leading-none">
                  {upcoming.length}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#333] font-display text-xs font-extrabold uppercase tracking-[2px] text-white/60">
                Past Events
                <span className="w-5 h-5 rounded-full bg-[#1E1E1E] text-white/60 text-[10px] font-black flex items-center justify-center leading-none">
                  {past.length}
                </span>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="bg-[#0D0D0D]">
        <RevealSection className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-14 sm:py-20">
          <EventsArchiveClient events={events} talents={talents} />
        </RevealSection>
      </section>
    </>
  );
}
