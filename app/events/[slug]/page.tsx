import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin, ArrowLeft, Shirt } from "lucide-react";
import { getEventBySlug, getTalents } from "@/lib/finishMediaData";
import { FadeIn, FadeUp, SlideIn } from "@/app/components/motion";

export const dynamic = "force-dynamic";

function sanitiseEventHtml(raw: string): string {
  if (!raw) return "";
  // Remove WP block comments
  let s = raw.replace(/<!--[\s\S]*?-->/g, "");
  // Strip script/style blocks entirely
  s = s.replace(/<script[\s\S]*?<\/script>/gi, "");
  s = s.replace(/<style[\s\S]*?<\/style>/gi, "");
  // Strip class, id, srcset, sizes, loading, decoding attributes from img tags (keep src and alt only)
  s = s.replace(/<img([^>]*)>/gi, (_, attrs) => {
    const src = (attrs.match(/src="([^"]*)"/) || [])[1] || "";
    const alt = (attrs.match(/alt="([^"]*)"/) || [])[1] || "";
    if (!src) return "";
    return `<img src="${src}" alt="${alt}" class="w-full h-auto rounded" loading="lazy" />`;
  });
  // Strip disallowed tags (keep p, a, strong, em, h2, h3, ul, ol, li, br, figure, figcaption)
  s = s.replace(/<(?!\/?(?:p|a|strong|em|h2|h3|ul|ol|li|br|figure|figcaption|img)\b)[^>]+>/gi, "");
  return s.trim();
}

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
  const isUpcoming = event.status === "upcoming";
  const isSoldOut = event.ticket_status === "sold_out";

  const performing = (event.performing_talent || [])
    .map((s) => allTalents.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const monthAbbr = date
    ? date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase()
    : null;
  const dayNum = date ? date.getUTCDate() : null;
  const yearNum = date ? date.getUTCFullYear() : null;
  const timeStr = date
    ? date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })
    : null;

  return (
    <>
      {/* Back link bar */}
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

      {/* Full-width cover image */}
      {event.cover_image && (
        <FadeIn>
          <div className="relative w-full h-[300px] sm:h-[440px] bg-[#050505] border-b border-[#1E1E1E] overflow-hidden">
            <img
              src={event.cover_image}
              alt={event.title}
              className="w-full h-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent" />
          </div>
        </FadeIn>
      )}

      {/* Two-column content */}
      <section className="bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-14 sm:py-20">
          <div className="lg:grid lg:grid-cols-[1fr_320px] lg:gap-14">

            {/* LEFT — About This Event */}
            <FadeUp className="space-y-8 mb-12 lg:mb-0">
              <div className="space-y-3">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#E2B742]">
                  About This Event
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.5px] text-white leading-[0.98]">
                  {event.title}
                </h1>
                <span
                  className={`inline-block px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-[2px] border ${
                    isUpcoming
                      ? "border-[#E2B742] text-[#E2B742]"
                      : "border-[#6B6B6B] text-[#6B6B6B]"
                  }`}
                >
                  {isUpcoming ? "Upcoming" : "Past Event"}
                </span>
              </div>

              <FadeUp delay={0.1}>
                {event.body_html ? (
                  <div
                    className="prose prose-invert max-w-none text-[#9B9B9B] [&_p]:leading-relaxed [&_p]:mb-4 [&_h2]:text-white [&_h2]:font-display [&_h2]:uppercase [&_h2]:tracking-wide [&_h3]:text-white [&_h3]:font-display [&_a]:text-[#E2B742] [&_a:hover]:underline [&_img]:rounded [&_img]:w-full [&_img]:h-auto [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1"
                    dangerouslySetInnerHTML={{ __html: sanitiseEventHtml(event.body_html) }}
                  />
                ) : event.description ? (
                  <p className="text-base font-light text-[#9B9B9B] leading-relaxed whitespace-pre-line">
                    {event.description}
                  </p>
                ) : null}
              </FadeUp>

              {performing.length > 0 && (
                <FadeUp delay={0.15} className="space-y-3 pt-2">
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
                </FadeUp>
              )}
            </FadeUp>

            {/* RIGHT — Event Details sidebar */}
            <SlideIn direction="right" delay={0.15} className="shrink-0">
              <div className="bg-[#111111] border border-[#1E1E1E] overflow-hidden">
                {/* Date box */}
                {date && (
                  <div className="bg-[#E2B742] px-6 py-5 text-center">
                    <p className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#050505]">
                      {monthAbbr}
                    </p>
                    <p className="font-display text-6xl font-black text-[#050505] leading-none my-1">
                      {dayNum}
                    </p>
                    <p className="font-display text-sm font-bold text-[#050505]">
                      {yearNum}
                    </p>
                  </div>
                )}

                {/* Details list */}
                <div className="px-6 py-6 space-y-4">
                  {timeStr && (
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#E2B742] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#9B9B9B]">{timeStr}</span>
                    </div>
                  )}
                  {event.venue_name && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#E2B742] mt-0.5 shrink-0" />
                      <span className="text-sm text-white">{event.venue_name}</span>
                    </div>
                  )}
                  {event.google_map_location && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#6B6B6B] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#9B9B9B]">{event.google_map_location}</span>
                    </div>
                  )}
                  {event.dress_code && (
                    <div className="flex items-start gap-3">
                      <Shirt className="w-4 h-4 text-[#E2B742] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#9B9B9B]">{event.dress_code}</span>
                    </div>
                  )}

                  {/* Ticket status badge */}
                  {isSoldOut ? (
                    <span className="inline-block px-2.5 py-0.5 border border-red-500 text-red-400 font-display text-[10px] font-bold uppercase tracking-[2px]">
                      Sold Out
                    </span>
                  ) : isUpcoming ? (
                    <span className="inline-block px-2.5 py-0.5 border border-[#E2B742] text-[#E2B742] font-display text-[10px] font-bold uppercase tracking-[2px]">
                      Tickets Available
                    </span>
                  ) : null}
                </div>

                {/* Action buttons */}
                <div className="px-6 pb-6 space-y-3">
                  {event.ticket_url && isUpcoming && !isSoldOut && (
                    <a
                      href={event.ticket_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full px-6 py-3.5 bg-[#E2B742] text-[#050505] font-display text-xs font-bold uppercase tracking-[3px] hover:bg-[#c9a233] transition-colors"
                    >
                      Get Tickets →
                    </a>
                  )}
                  {event.google_map_location && (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.google_map_location)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full px-6 py-3.5 border border-[#1E1E1E] hover:border-[#E2B742] text-white font-display text-xs font-bold uppercase tracking-[3px] transition-colors"
                    >
                      View Map →
                    </a>
                  )}
                  <Link
                    href="/events"
                    className="flex items-center justify-center w-full px-6 py-3 text-[#6B6B6B] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[2px] transition-colors"
                  >
                    ← All Events
                  </Link>
                </div>
              </div>
            </SlideIn>

          </div>
        </div>
      </section>
    </>
  );
}
