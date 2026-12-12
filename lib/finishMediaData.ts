/**
 * Finish Media — Data Layer
 *
 * Queries Supabase tables and maps rows to typed objects.
 * Falls back to static data from app/data/finishmedia.ts when
 * Supabase is not configured.
 */

import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import {
  INITIAL_TALENTS,
  INITIAL_EVENTS,
  INITIAL_PROMOTIONS,
  INITIAL_GALLERY,
  INITIAL_BLOG_POSTS,
  DEFAULT_SETTINGS,
} from "@/app/data/finishmedia";
import type {
  Talent,
  EventItem,
  Promotion,
  GalleryItem,
  BlogPost,
  SiteSettings,
} from "@/lib/types";

// ─── TALENTS ────────────────────────────────────────────────────

function mapTalent(row: Record<string, unknown>): Talent {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name ?? ""),
    sector: (row.sector as string) || undefined,
    card_tagline: (row.card_tagline as string) || undefined,
    profile_subtitle: (row.profile_subtitle as string) || undefined,
    spotify_url: (row.spotify_url as string) || undefined,
    audio_embed_url: (row.audio_embed_url as string) || undefined,
    instagram_url: (row.instagram_url as string) || undefined,
    twitter_url: (row.twitter_url as string) || undefined,
    youtube_url: (row.youtube_url as string) || undefined,
    cover_image: (row.cover_image as string) || undefined,
    categories: Array.isArray(row.categories)
      ? (row.categories as string[])
      : ["established"],
    status: (row.status as Talent["status"]) || "published",
    sort_order: Number(row.sort_order ?? 0),
    created_at: row.created_at ? String(row.created_at) : undefined,
    updated_at: row.updated_at ? String(row.updated_at) : undefined,
  };
}

export async function getTalents(): Promise<Talent[]> {
  if (!isSupabaseConfigured()) return INITIAL_TALENTS;
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("fm_talents")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error || !data) return INITIAL_TALENTS;
    return data.map(mapTalent);
  } catch {
    return INITIAL_TALENTS;
  }
}

export async function getTalentsByCategory(
  category: string,
): Promise<Talent[]> {
  const all = await getTalents();
  return all.filter((t) => t.categories.includes(category));
}

export async function getTalentBySlug(
  slug: string,
): Promise<Talent | null> {
  if (!isSupabaseConfigured()) {
    return INITIAL_TALENTS.find((t) => t.slug === slug) || null;
  }
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("fm_talents")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single();
    if (error || !data) {
      return INITIAL_TALENTS.find((t) => t.slug === slug) || null;
    }
    return mapTalent(data as Record<string, unknown>);
  } catch {
    return INITIAL_TALENTS.find((t) => t.slug === slug) || null;
  }
}

// ─── EVENTS ─────────────────────────────────────────────────────

function mapEvent(row: Record<string, unknown>): EventItem {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title ?? ""),
    event_date: row.event_date ? String(row.event_date) : undefined,
    venue_name: (row.venue_name as string) || undefined,
    location_city: (row.location_city as string) || undefined,
    description: (row.description as string) || undefined,
    body_html: (row.body_html as string) || undefined,
    cover_image: (row.cover_image as string) || undefined,
    ticket_url: (row.ticket_url as string) || undefined,
    status: (row.status as EventItem["status"]) || "upcoming",
    sort_order: Number(row.sort_order ?? 0),
    created_at: row.created_at ? String(row.created_at) : undefined,
    updated_at: row.updated_at ? String(row.updated_at) : undefined,
  };
}

export async function getEvents(): Promise<EventItem[]> {
  if (!isSupabaseConfigured()) return INITIAL_EVENTS;
  try {
    const sb = getSupabaseAdmin();
    // Fetch all upcoming + past separately so each group has the right sort
    const [upcomingRes, pastRes] = await Promise.all([
      sb
        .from("fm_events")
        .select("*")
        .eq("status", "upcoming")
        .order("event_date", { ascending: true }),   // soonest first
      sb
        .from("fm_events")
        .select("*")
        .eq("status", "past")
        .order("event_date", { ascending: false }),  // most recent past first
    ]);
    const upcoming = (upcomingRes.data || []).map(mapEvent);
    const past = (pastRes.data || []).map(mapEvent);
    return [...upcoming, ...past];
  } catch {
    return INITIAL_EVENTS;
  }
}

export async function getUpcomingEvents(limit?: number): Promise<EventItem[]> {
  const all = await getEvents();
  const upcoming = all
    .filter((e) => e.status === "upcoming")
    .sort((a, b) => (a.event_date || "").localeCompare(b.event_date || ""));
  return limit ? upcoming.slice(0, limit) : upcoming;
}

export async function getEventBySlug(slug: string): Promise<EventItem | null> {
  if (!isSupabaseConfigured()) {
    return INITIAL_EVENTS.find((e) => e.slug === slug) || null;
  }
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("fm_events")
      .select("*")
      .eq("slug", slug)
      .single();
    if (error || !data) {
      return INITIAL_EVENTS.find((e) => e.slug === slug) || null;
    }
    return mapEvent(data as Record<string, unknown>);
  } catch {
    return INITIAL_EVENTS.find((e) => e.slug === slug) || null;
  }
}

// ─── PROMOTIONS ─────────────────────────────────────────────────

function mapPromo(row: Record<string, unknown>): Promotion {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title ?? ""),
    excerpt: (row.excerpt as string) || undefined,
    cover_image: (row.cover_image as string) || undefined,
    promotion_type: (row.promotion_type as Promotion["promotion_type"]) || "other",
    button_text: (row.button_text as string) || undefined,
    external_url: (row.external_url as string) || undefined,
    status: (row.status as Promotion["status"]) || "active",
    sort_order: Number(row.sort_order ?? 0),
    created_at: row.created_at ? String(row.created_at) : undefined,
    updated_at: row.updated_at ? String(row.updated_at) : undefined,
  };
}

export async function getPromotions(): Promise<Promotion[]> {
  if (!isSupabaseConfigured()) return INITIAL_PROMOTIONS;
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("fm_promotions")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false });  // newest first
    if (error || !data) return INITIAL_PROMOTIONS;
    return data.map(mapPromo);
  } catch {
    return INITIAL_PROMOTIONS;
  }
}

export async function getPromotionBySlug(
  slug: string,
): Promise<Promotion | null> {
  if (!isSupabaseConfigured()) {
    return INITIAL_PROMOTIONS.find((p) => p.slug === slug) || null;
  }
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("fm_promotions")
      .select("*")
      .eq("slug", slug)
      .single();
    if (error || !data) {
      return INITIAL_PROMOTIONS.find((p) => p.slug === slug) || null;
    }
    return mapPromo(data as Record<string, unknown>);
  } catch {
    return INITIAL_PROMOTIONS.find((p) => p.slug === slug) || null;
  }
}

// ─── GALLERY ────────────────────────────────────────────────────

function mapGallery(row: Record<string, unknown>): GalleryItem {
  return {
    id: String(row.id),
    title: (row.title as string) || undefined,
    image_url: String(row.image_url ?? ""),
    video_url: (row.video_url as string) || undefined,
    category: String(row.category ?? "photo"),
    sort_order: Number(row.sort_order ?? 0),
    active: Boolean(row.active ?? true),
    created_at: row.created_at ? String(row.created_at) : undefined,
  };
}

export async function getGallery(): Promise<GalleryItem[]> {
  if (!isSupabaseConfigured()) return INITIAL_GALLERY;
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("fm_gallery")
      .select("*")
      .eq("active", true)
      .order("created_at", { ascending: false }); // newest first
    if (error || !data) return INITIAL_GALLERY;
    return data.map(mapGallery);
  } catch {
    return INITIAL_GALLERY;
  }
}

// ─── BLOG ───────────────────────────────────────────────────────

function mapBlog(row: Record<string, unknown>): BlogPost {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title ?? ""),
    excerpt: (row.excerpt as string) || undefined,
    cover_image: (row.cover_image as string) || undefined,
    content: typeof row.content === "string"
      ? row.content
      : Array.isArray(row.content)
        ? (row.content as import("@/lib/types").BlogBlock[])
        : [],
    category: String(row.category ?? "general"),
    author: String(row.author ?? "Finish Media"),
    published_at: row.published_at ? String(row.published_at) : undefined,
    status: (row.status as BlogPost["status"]) || "draft",
    sort_order: Number(row.sort_order ?? 0),
    created_at: row.created_at ? String(row.created_at) : undefined,
    updated_at: row.updated_at ? String(row.updated_at) : undefined,
  };
}

export async function getBlogPosts(
  page = 1,
  perPage = 9,
): Promise<{ posts: BlogPost[]; total: number }> {
  if (!isSupabaseConfigured()) {
    const start = (page - 1) * perPage;
    return {
      posts: INITIAL_BLOG_POSTS.slice(start, start + perPage),
      total: INITIAL_BLOG_POSTS.length,
    };
  }
  try {
    const sb = getSupabaseAdmin();
    const start = (page - 1) * perPage;
    const end = start + perPage - 1;
    const { data, error, count } = await sb
      .from("fm_blog_posts")
      .select("*", { count: "exact" })
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .range(start, end);
    if (error || !data) {
      return { posts: INITIAL_BLOG_POSTS, total: INITIAL_BLOG_POSTS.length };
    }
    return {
      posts: data.map(mapBlog),
      total: count || 0,
    };
  } catch {
    return { posts: INITIAL_BLOG_POSTS, total: INITIAL_BLOG_POSTS.length };
  }
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  if (!isSupabaseConfigured()) {
    return INITIAL_BLOG_POSTS.find((p) => p.slug === slug) || null;
  }
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("fm_blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single();
    if (error || !data) {
      return INITIAL_BLOG_POSTS.find((p) => p.slug === slug) || null;
    }
    return mapBlog(data as Record<string, unknown>);
  } catch {
    return INITIAL_BLOG_POSTS.find((p) => p.slug === slug) || null;
  }
}

// ─── SETTINGS ───────────────────────────────────────────────────

export async function getSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) return DEFAULT_SETTINGS;
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from("fm_settings")
      .select("settings")
      .eq("id", "finishmedia")
      .single();
    if (error || !data) return DEFAULT_SETTINGS;
    const s = (data as { settings?: Record<string, unknown> }).settings;
    return { ...DEFAULT_SETTINGS, ...(s || {}) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}
