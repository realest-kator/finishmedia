"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import type { EventItem, Talent } from "@/lib/types";

interface EventsArchiveClientProps {
  events: EventItem[];
  talents: Talent[];
}

export default function EventsArchiveClient({
  events,
  talents,
}: EventsArchiveClientProps) {
  const upcoming = useMemo(
    () => events.filter((e) => e.status === "upcoming"),
    [events]
  );
  const past = useMemo(
    () => events.filter((e) => e.status === "past"),
    [events]
  );

  const [tab, setTab] = useState<"upcoming" | "past">(
    upcoming.length > 0 ? "upcoming" : "past"
  );

  const talentMap = useMemo(() => {
    const map = new Map<string, Talent>();
    for (const t of talents) map.set(t.slug, t);
    return map;
  }, [talents]);

  const list = tab === "upcoming" ? upcoming : past;

  return (
    <div className="space-y-10">
      {/* Pill Tab Toggle */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setTab("upcoming")}
          className={`px-6 py-2.5 rounded-full font-display text-xs font-extrabold uppercase tracking-[2px] border transition-colors cursor-pointer ${
            tab === "upcoming"
              ? "bg-[#E2B742] border-[#E2B742] text-[#050505]"
              : "bg-transparent border-[#D5D1C7] text-[#555552] hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
          }`}
        >
          Upcoming ({upcoming.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("past")}
          className={`px-6 py-2.5 rounded-full font-display text-xs font-extrabold uppercase tracking-[2px] border transition-colors cursor-pointer ${
            tab === "past"
              ? "bg-[#0A0A0A] border-[#0A0A0A] text-[#E2B742]"
              : "bg-transparent border-[#D5D1C7] text-[#555552] hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
          }`}
        >
          Past Events ({past.length})
        </button>
      </div>

      {list.length === 0 ? (
        <div className="py-20 text-center border border-[#E2DFD7] bg-white space-y-2">
          <Calendar className="w-8 h-8 text-[#B88917] mx-auto opacity-60" />
          <p className="font-display text-sm font-bold uppercase tracking-[2px] text-[#555552]">
            {tab === "upcoming"
              ? "No upcoming events scheduled at the moment. Check back soon!"
              : "No past events archived yet."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((event) => {
            const date = event.event_date ? new Date(event.event_date) : null;
            const month = date
              ? date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase()
              : "TBA";
            const day = date
              ? date.getUTCDate().toString().padStart(2, "0")
              : "--";
            const performers = (event.performing_talent || [])
              .map((slug) => talentMap.get(slug))
              .filter((t): t is Talent => Boolean(t));

            const isEnded = event.status === "past";
            const isSoldOut = event.ticket_status === "sold_out";

            return (
              <article
                key={event.id}
                className="group bg-[#111111] border border-[#1E1E1E] hover:border-[#E2B742]/70 transition-colors flex flex-col overflow-hidden"
              >
                <Link
                  href={`/events/${event.slug}`}
                  className="relative block aspect-[16/10] bg-[#050505] overflow-hidden"
                >
                  {event.cover_image && (
                    <img
                      src={event.cover_image}
                      alt={event.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3 w-12 h-14 bg-[#050505]/95 border border-[#1E1E1E] flex flex-col items-center justify-center">
                    <span className="font-display text-[10px] font-bold uppercase tracking-[1.5px] text-[#E2B742]">
                      {month}
                    </span>
                    <span className="font-display text-xl font-black text-white leading-none">
                      {day}
                    </span>
                  </div>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <Link href={`/events/${event.slug}`} className="block">
                      <h3 className="font-display text-2xl font-black uppercase tracking-tight text-white group-hover:text-[#E2B742] transition-colors leading-[1.05]">
                        {event.title}
                      </h3>
                    </Link>

                    {(event.venue_name || event.location_city) && (
                      <p className="flex items-start gap-2 text-xs font-light text-[#8A8A8A]">
                        <MapPin className="w-3.5 h-3.5 text-[#E2B742] shrink-0 mt-0.5" />
                        <span>
                          {[event.venue_name, event.location_city]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      </p>
                    )}

                    {performers.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {performers.map((t) => (
                          <Link
                            key={t.slug}
                            href={`/talent/${t.slug}`}
                            className="px-2.5 py-0.5 bg-[#050505] border border-[#1E1E1E] hover:border-[#E2B742] font-display text-[11px] font-bold uppercase tracking-wider text-white/80 hover:text-[#E2B742] transition-colors"
                          >
                            {t.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#1E1E1E] flex items-center justify-between">
                    <span className="font-display text-[11px] font-bold uppercase tracking-[2px] text-[#6B6B6B]">
                      {isEnded ? "Ended" : isSoldOut ? "Sold Out" : "Available"}
                    </span>
                    <Link
                      href={`/events/${event.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[2px] text-[#E2B742] hover:gap-2.5 transition-all"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
