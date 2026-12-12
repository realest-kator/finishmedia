import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { EventItem } from "@/lib/types";

interface EventRowProps {
  event: EventItem;
  variant?: "dark" | "light";
}

export default function EventRow({ event, variant = "dark" }: EventRowProps) {
  const isLight = variant === "light";
  const date = event.event_date ? new Date(event.event_date) : null;
  const month = date
    ? date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase()
    : "TBA";
  const day = date ? date.getUTCDate().toString().padStart(2, "0") : "--";
  const year = date ? date.getUTCFullYear() : "";

  return (
    <Link
      href={`/events/${event.slug}`}
      className={`group grid grid-cols-[68px_1fr] md:grid-cols-[200px_1fr_1.4fr_110px] items-center gap-4 md:gap-6 py-5 border-b transition-colors ${
        isLight
          ? "border-[#E2DFD7] hover:bg-[#0A0A0A]/[0.03]"
          : "border-[#1E1E1E] hover:bg-[#E2B742]/[0.025]"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-14 h-14 flex flex-col items-center justify-center border transition-colors shrink-0 ${
            isLight
              ? "border-[#D5D1C7] bg-white group-hover:border-[#0A0A0A]"
              : "border-[#1E1E1E] group-hover:border-[#E2B742]"
          }`}
        >
          <span
            className={`font-display text-[10px] font-bold uppercase tracking-[0.18em] ${
              isLight ? "text-[#B88917]" : "text-[#E2B742]"
            }`}
          >
            {month}
          </span>
          <span
            className={`font-display text-xl font-black leading-none ${
              isLight ? "text-[#0A0A0A]" : "text-white"
            }`}
          >
            {day}
          </span>
        </div>
        <span
          className={`hidden md:inline font-display text-xs font-bold uppercase tracking-[0.2em] ${
            isLight ? "text-[#B88917]" : "text-[#E2B742]"
          }`}
        >
          {year}
        </span>
      </div>

      <h3
        className={`font-display text-lg sm:text-xl font-extrabold uppercase tracking-wide transition-colors ${
          isLight
            ? "text-[#0A0A0A] group-hover:text-[#B88917]"
            : "text-white group-hover:text-[#E2B742]"
        }`}
      >
        {event.title}
      </h3>

      <p
        className={`col-span-2 md:col-span-1 text-sm font-light ${
          isLight ? "text-[#555552]" : "text-[#6B6B6B]"
        }`}
      >
        {[event.venue_name, event.location_city].filter(Boolean).join(" · ") ||
          "Venue TBA"}
      </p>

      <div
        className={`hidden md:flex items-center justify-end gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
          isLight
            ? "text-[#8A867C] group-hover:text-[#0A0A0A]"
            : "text-[#3A3A3A] group-hover:text-[#E2B742]"
        }`}
      >
        <span>Details</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </div>
    </Link>
  );
}
