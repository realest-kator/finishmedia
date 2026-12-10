"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import AdminOverview from "./AdminOverview";
import AdminResourcePanel, { type AdminField } from "./AdminResourcePanel";
import AdminInboxPanel from "./AdminInboxPanel";
import AdminSettingsPanel from "./AdminSettingsPanel";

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
  { name: "cover_image", label: "Cover image URL", full: true },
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
  { name: "audio_embed_url", label: "Audio embed URL / HTML", full: true },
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
  { name: "cover_image", label: "Cover image URL", full: true },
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
  { name: "cover_image", label: "Cover image URL", full: true },
  {
    name: "promotion_type",
    label: "Type",
    type: "select",
    options: ["single", "album_release", "event_tour", "merchandise", "other"],
  },
  { name: "button_text", label: "Button text" },
  { name: "external_url", label: "External URL", full: true },
  { name: "spotify_url", label: "Spotify URL" },
  { name: "audio_embed_url", label: "Audio embed URL / HTML", full: true },
  { name: "show_in_hero", label: "Show in Hero", type: "checkbox" },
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
  { name: "image_url", label: "Image URL", required: true, full: true },
  { name: "video_url", label: "Video URL (optional)", full: true },
  { name: "video_embed", label: "Video embed HTML (optional)", type: "textarea" },
  { name: "category", label: "Category", placeholder: "events" },
  { name: "sort_order", label: "Sort order", type: "number" },
  { name: "active", label: "Active", type: "checkbox" },
];

const BLOG_FIELDS: AdminField[] = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "Slug" },
  { name: "excerpt", label: "Excerpt", type: "textarea" },
  { name: "cover_image", label: "Cover image URL", full: true },
  {
    name: "content",
    label: "Content blocks (JSON)",
    type: "json",
    full: true,
    help: 'Array of blocks: { "type": "paragraph|heading|image|quote", "text": "..." }',
  },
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
  { key: "blog", label: "Blog" },
  { key: "inbox", label: "Submissions" },
  { key: "settings", label: "Settings" },
];

export default function AdminShell({ email, role, onSignOut }: AdminShellProps) {
  const [tab, setTab] = useState("overview");

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <header className="bg-[#1a1a1a] text-white">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-xl font-semibold">
              Finish<span className="text-[#F24E1E]">Media</span>
            </span>
            <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5A623]">
              Admin Portal
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="hidden sm:inline text-white/60">
              {email} · {role}
            </span>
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

        <div className="border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex gap-1 overflow-x-auto no-scrollbar">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  tab === t.key
                    ? "border-[#F24E1E] text-white"
                    : "border-transparent text-white/60 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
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
            columns={["title", "promotion_type", "status"]}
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
      </main>
    </div>
  );
}

