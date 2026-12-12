"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import AdminOverview from "./AdminOverview";
import AdminResourcePanel, { type AdminField } from "./AdminResourcePanel";
import AdminInboxPanel from "./AdminInboxPanel";
import AdminSettingsPanel from "./AdminSettingsPanel";
import AdminMediaLibrary from "./AdminMediaLibrary";

interface AdminShellProps {
  email: string;
  role: string;
  onSignOut: () => void;
}

const TALENT_FIELDS: AdminField[] = [
  { name: "name", label: "Name", required: true },
  { name: "slug", label: "Slug", help: "Auto-generated from the name when left blank." },
  { name: "sector", label: "Sector", placeholder: "Musician · Vocalist" },
  { name: "card_tagline", label: "Card tagline" },
  { name: "profile_subtitle", label: "Profile subtitle", full: true },
  { name: "body_html", label: "Full bio / content", type: "richtext" as const, full: true, help: "Detailed artist bio, press notes, achievements, and links." },
  { name: "cover_image", label: "Cover image", type: "image" as const },
  {
    name: "categories",
    label: "Categories",
    type: "tags",
    placeholder: "established, developing",
    help: "Comma separated.",
  },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: ["published", "draft", "archived"],
  },
  { name: "sort_order", label: "Sort order", type: "number" },
  { name: "instagram_url", label: "Instagram URL" },
  { name: "twitter_url", label: "Twitter / X URL" },
  { name: "youtube_url", label: "YouTube URL" },
  { name: "spotify_url", label: "Spotify URL" },
  { name: "audio_embed_url", label: "Audio / video embed (any platform)", type: "textarea", full: true, help: "Paste any embed HTML or URL — Spotify, YouTube, SoundCloud, Apple Music, etc." },
  { name: "booking_email", label: "Booking email (optional)" },
  {
    name: "booking_cta_type",
    label: "Booking CTA type",
    type: "select",
    options: ["default", "custom"],
  },
  { name: "custom_booking_link", label: "Custom booking link (optional)", full: true },
];

const EVENT_FIELDS: AdminField[] = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "Slug" },
  { name: "event_date", label: "Date & time", type: "text", placeholder: "2026-12-20T18:00:00Z" },
  { name: "venue_name", label: "Venue" },
  { name: "location_city", label: "City" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "body_html", label: "Body content", type: "richtext" as const, full: true, help: "Event description, flyer image, links. No HTML knowledge needed." },
  { name: "cover_image", label: "Cover image", type: "image" as const },
  { name: "video_url", label: "Event video", type: "media" as const, full: true, help: "Pick a video from media library or upload one." },
  { name: "ticket_url", label: "Ticket URL", full: true },
  {
    name: "ticket_status",
    label: "Ticket status",
    type: "select",
    options: ["available", "sold_out"],
  },
  { name: "event_price", label: "Event price" },
  { name: "dress_code", label: "Dress code" },
  { name: "google_map_location", label: "Google Maps location / address", full: true },
  {
    name: "performing_talent",
    label: "Performing talent slugs",
    type: "tags",
    placeholder: "big-smart, kwate",
    help: "Comma separated talent slugs.",
  },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: ["upcoming", "past", "draft", "cancelled"],
  },
  { name: "sort_order", label: "Sort order", type: "number" },
];

const PROMO_FIELDS: AdminField[] = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "Slug" },
  { name: "excerpt", label: "Excerpt", type: "textarea" },
  { name: "body_html", label: "Full promotion content", type: "richtext" as const, full: true, help: "Release notes, tracklist, credits, and links." },
  { name: "cover_image", label: "Cover image", type: "image" as const },
  {
    name: "promotion_type",
    label: "Type",
    type: "select",
    options: ["single", "album_release", "event_tour", "merchandise", "other"],
  },
  { name: "button_text", label: "Button text" },
  { name: "external_url", label: "External URL", full: true },
  { name: "spotify_url", label: "Spotify URL" },
  { name: "audio_embed_url", label: "Audio / video embed (any platform)", type: "textarea", full: true, help: "Paste any embed HTML or URL — Spotify, YouTube, SoundCloud, Apple Music, etc." },
  { name: "show_in_hero", label: "Show in Hero", type: "checkbox", help: "Max 5 promotions shown in hero. Only active promotions with a cover image appear." },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: ["active", "draft", "expired"],
  },
  { name: "sort_order", label: "Sort order", type: "number" },
];

const GALLERY_FIELDS: AdminField[] = [
  { name: "title", label: "Title" },
  { name: "image_url", label: "Featured image", type: "image" as const, required: true, help: "Main display image for the gallery item." },
  { name: "video_url", label: "Video URL (optional)", type: "media" as const, full: true, help: "Pick a video from media library or upload one. Or paste a direct video URL (.mp4) or external link (YouTube, Instagram, Vimeo)." },
  { name: "video_embed", label: "Video embed code (optional)", type: "textarea", help: "Paste the full embed HTML from YouTube, Instagram, Vimeo etc. Used if video URL is not set." },
  { name: "category", label: "Category", placeholder: "events", help: "e.g. events, studio, editorial, photo, video" },
  { name: "sort_order", label: "Sort order", type: "number" },
  { name: "active", label: "Active", type: "checkbox" },
];

const BLOG_FIELDS: AdminField[] = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "Slug" },
  { name: "excerpt", label: "Excerpt", type: "textarea" },
  { name: "body_html", label: "Full promotion content", type: "richtext" as const, full: true, help: "Release notes, tracklist, credits, and links." },
  { name: "cover_image", label: "Cover image", type: "image" as const },
  { name: "content", label: "Content", type: "richtext" as const, full: true },
  { name: "category", label: "Category" },
  { name: "author", label: "Author" },
  { name: "published_at", label: "Published at", placeholder: "2026-11-20T10:00:00Z" },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: ["published", "draft", "archived"],
  },
  { name: "sort_order", label: "Sort order", type: "number" },
];

const TABS = [
  { key: "overview", label: "Overview" },
  { key: "talents", label: "Talents" },
  { key: "events", label: "Events" },
  { key: "promotions", label: "Promotions" },
  { key: "gallery", label: "Gallery" },
  { key: "media", label: "Media" },
  { key: "blog", label: "Blog" },
  { key: "inbox", label: "Submissions" },
  { key: "settings", label: "Settings" },
];

export default function AdminShell({ email, role, onSignOut }: AdminShellProps) {
  const [tab, setTab] = useState("overview");

  return (
    <div className="min-h-screen bg-[#f9f9f9] flex flex-col md:flex-row">
      <aside className="bg-[#1a1a1a] text-white md:min-h-screen md:w-64 shrink-0 flex flex-col">
        <div className="px-5 py-5 flex items-center justify-between md:justify-start md:gap-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-xl font-semibold">
              Finish<span className="text-[#F24E1E]">Media</span>
            </span>
            <span className="hidden md:inline text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5A623]">
              Admin Portal
            </span>
          </div>
        </div>

        <div className="border-t border-white/10 md:border-t-0 flex-1 flex flex-col">
          <nav className="flex md:flex-col gap-1 overflow-x-auto no-scrollbar md:overflow-visible px-2 py-2 md:py-4">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`text-left px-4 py-3 text-sm font-medium whitespace-nowrap md:border-l-4 border-b-2 md:border-b-0 transition-colors cursor-pointer ${
                  tab === t.key
                    ? "border-[#F24E1E] bg-white/5 text-white"
                    : "border-transparent text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto hidden md:block border-t border-white/10 px-5 py-4 text-xs text-white/60">
            <p className="truncate mb-3">{role}</p>
            <div className="flex flex-col gap-3">
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#F5A623] transition-colors"
              >
                View Site
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#F5A623] transition-colors cursor-pointer"
              >
                Sign Out
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <div className="flex items-center justify-end gap-4 px-5 sm:px-8 py-4 text-xs">
          <span className="md:hidden text-black/60">{role}</span>
          <Link
            href="/"
            target="_blank"
            className="md:hidden inline-flex items-center gap-1.5 text-black/70 hover:text-[#F24E1E] transition-colors"
          >
            View Site
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={onSignOut}
            className="md:hidden inline-flex items-center gap-1.5 text-black/70 hover:text-[#F24E1E] transition-colors cursor-pointer"
          >
            Sign Out
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
          {tab === "overview" && <AdminOverview />}

        {tab === "talents" && (
          <AdminResourcePanel
            endpoint="/api/admin/finishmedia/talents"
            fields={TALENT_FIELDS}
            title="Talent"
            columns={["name", "sector", "status", "categories"]}
            emptyMessage="No talents yet. Add the first one to your roster."
          />
        )}

        {tab === "events" && (
          <AdminResourcePanel
            endpoint="/api/admin/finishmedia/events"
            fields={EVENT_FIELDS}
            title="Event"
            columns={["title", "event_date", "venue_name", "status"]}
            emptyMessage="No events yet."
          />
        )}

        {tab === "promotions" && (
          <AdminResourcePanel
            endpoint="/api/admin/finishmedia/promotions"
            fields={PROMO_FIELDS}
            title="Promotion"
            columns={["title", "promotion_type", "show_in_hero", "status"]}
            emptyMessage="No promotions yet."
          />
        )}

        {tab === "gallery" && (
          <AdminResourcePanel
            endpoint="/api/admin/finishmedia/gallery"
            fields={GALLERY_FIELDS}
            title="Gallery Item"
            columns={["title", "category", "active"]}
            emptyMessage="No gallery items yet."
          />
        )}

        {tab === "media" && <AdminMediaLibrary mode="library" />}

        {tab === "blog" && (
          <AdminResourcePanel
            endpoint="/api/admin/finishmedia/blog"
            fields={BLOG_FIELDS}
            title="Blog Post"
            columns={["title", "category", "status", "published_at"]}
            emptyMessage="No blog posts yet."
          />
        )}

        {tab === "inbox" && <AdminInboxPanel />}

        {tab === "settings" && <AdminSettingsPanel />}
        </div>
      </main>
    </div>
  );
}

