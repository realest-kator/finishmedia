import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, MapPin, ArrowLeft, Ticket, DollarSign, Shirt } from "lucide-react";
import { getEventBySlug, getTalents } from "@/lib/finishMediaData";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event Not Found" };
  return {
    title: event.title,
    description: event.description || "",
    openGraph: {
      images: event.cover_image ? [{ url: event.cover_image }] : [],
    },
  };
}

export default async function EventSinglePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [event, allTalents] = await Promise.all([
    getEventBySlug(slug),
    getTalents(),
  ]);
  if (!event) notFound();

  const date = event.event_date ? new Date(event.event_date) : null;
  const performing = (event.performing_talent || [])
    .map((s) => allTalents.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <>
      <div className="bg-[#0D0D0D] border-b border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-4">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[2px] text-[#6B6B6B] hover:text-[#E2B742] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Events
          </Link>
        </div>
      </div>

      {event.cover_image && (
        <div className="relative w-full h-[300px] sm:h-[440px] bg-[#050505] border-b border-[#1E1E1E] overflow-hidden">
          <img
            src={event.cover_image}
            alt={event.title}
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent" />
        </div>
      )}

      <section className="bg-[#050505]">
        <div className="max-w-[960px] mx-auto px-6 lg:px-[60px] py-14 sm:py-20 space-y-8">
          <div className="space-y-3">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#E2B742]">
              {event.status === "past" ? "Past Event" : "Upcoming Event"}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.5px] text-white leading-[0.98]">
              {event.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#6B6B6B] py-4 border-y border-[#1E1E1E]">
            {date && (
              <span className="inline-flex items-center gap-2 text-white">
                <Calendar className="w-4 h-4 text-[#E2B742]" />
                {date.toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            )}
            {event.venue_name && (
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#E2B742]" />
                {event.venue_name}
              </span>
            )}
            {event.location_city && <span>{event.location_city}</span>}
            {event.event_price && (
              <span className="inline-flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-[#E2B742]" />
                {event.event_price}
              </span>
            )}
            {event.dress_code && (
              <span className="inline-flex items-center gap-1.5">
                <Shirt className="w-4 h-4 text-[#E2B742]" />
                {event.dress_code}
              </span>
            )}
            {event.ticket_status === "sold_out" && (
              <span className="px-2.5 py-0.5 border border-[#E2B742] text-[#E2B742] font-display text-[10px] font-bold uppercase tracking-[2px]">
                Sold Out
              </span>
            )}
          </div>

          {event.description && (
            <p className="text-base font-light text-[#9B9B9B] leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          )}

          {performing.length > 0 && (
            <div className="space-y-3 pt-2">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#E2B742]">
                Performing Talent
              </p>
              <div className="flex flex-wrap gap-3">
                {performing.map((t) => (
                  <Link
                    key={t.id}
                    href={`/talent/${t.slug}`}
                    className="inline-flex items-center gap-3 px-4 py-2 bg-[#111111] border border-[#1E1E1E] hover:border-[#E2B742] transition-colors"
                  >
                    {t.cover_image && (
                      <img
                        src={t.cover_image}
                        alt={t.name}
                        className="w-8 h-8 object-cover"
                      />
                    )}
                    <span className="font-display text-sm font-bold uppercase tracking-wider text-white">
                      {t.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            {event.ticket_url && event.status === "upcoming" && event.ticket_status !== "sold_out" && (
              <a
                href={event.ticket_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[3px] transition-colors"
              >
                <Ticket className="w-4 h-4" />
                Get Tickets
              </a>
            )}
            {event.google_map_location && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.google_map_location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#1E1E1E] hover:border-[#E2B742] font-display text-xs font-bold uppercase tracking-[3px] text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#E2B742]" />
                View Map
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
