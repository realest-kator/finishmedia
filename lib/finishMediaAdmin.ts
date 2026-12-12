/**
 * Finish Media — Admin API Helpers
 *
 * Shared CRUD plumbing for the /api/admin/finishmedia/* routes.
 * Every route requires a valid admin session cookie and talks to
 * Supabase with the service-role client (which bypasses RLS).
 */

import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest, type AdminSession } from "@/lib/adminAuth";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

export type AdminResource =
  | "talents"
  | "events"
  | "promotions"
  | "gallery"
  | "blog"
  | "settings"
  | "stats"
  | "contact-submissions"
  | "partner-submissions"
  | "talent-applications";

export const RESOURCE_TABLES: Record<AdminResource, string> = {
  talents: "fm_talents",
  events: "fm_events",
  promotions: "fm_promotions",
  gallery: "fm_gallery",
  blog: "fm_blog_posts",
  settings: "fm_settings",
  stats: "fm_stats",
  "contact-submissions": "fm_contact_submissions",
  "partner-submissions": "fm_partner_submissions",
  "talent-applications": "fm_talent_applications",
};

/** Whitelisted writable columns per resource — prevents mass assignment. */
export const RESOURCE_FIELDS: Record<string, string[]> = {
  talents: [
    "slug",
    "name",
    "sector",
    "card_tagline",
    "profile_subtitle",
    "body_html",
    "spotify_url",
    "audio_embed_url",
    "instagram_url",
    "twitter_url",
    "youtube_url",
    "booking_email",
    "booking_cta_type",
    "custom_booking_link",
    "cover_image",
    "categories",
    "status",
    "sort_order",
  ],
  events: [
    "slug",
    "title",
    "event_date",
    "venue_name",
    "location_city",
    "description",
    "body_html",
    "cover_image",
    "ticket_url",
    "ticket_status",
    "event_price",
    "dress_code",
    "google_map_location",
    "performing_talent",
    "status",
    "sort_order",
  ],
  promotions: [
    "slug",
    "title",
    "excerpt",
    "body_html",
    "cover_image",
    "promotion_type",
    "button_text",
    "external_url",
    "spotify_url",
    "audio_embed_url",
    "show_in_hero",
    "status",
    "sort_order",
  ],
  gallery: [
    "title",
    "image_url",
    "video_url",
    "video_embed",
    "category",
    "sort_order",
    "active",
  ],
  blog: [
    "slug",
    "title",
    "excerpt",
    "body_html",
    "cover_image",
    "content",
    "category",
    "author",
    "published_at",
    "status",
    "sort_order",
  ],
  "contact-submissions": ["status"],
  "partner-submissions": ["status"],
  "talent-applications": ["status"],
};

export function unauthorized() {
  return NextResponse.json(
    { error: "Unauthorized. Please sign in to the admin portal." },
    { status: 401 }
  );
}

export function notFound(resource: string) {
  return NextResponse.json({ error: `${resource} not found.` }, { status: 404 });
}

export function serverError(err: unknown) {
  console.error("[FM_ADMIN_ERROR]", err);
  return NextResponse.json(
    { error: "Internal server error." },
    { status: 500 }
  );
}

/** Returns the admin session, or null when the request is not authenticated. */
export async function requireAdmin(
  req: NextRequest
): Promise<AdminSession | null> {
  return await verifyAdminRequest(req);
}

/** Filters an incoming payload down to the whitelisted columns. */
export function pickFields(
  resource: string,
  body: Record<string, unknown>
): Record<string, unknown> {
  const allowed = RESOURCE_FIELDS[resource] || [];
  const out: Record<string, unknown> = {};
  for (const key of allowed) {
    if (Object.prototype.hasOwnProperty.call(body, key)) {
      out[key] = body[key];
    }
  }
  return out;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function listRows(
  table: string,
  options: { order?: string; ascending?: boolean; limit?: number } = {}
): Promise<{ data: unknown[]; error?: string }> {
  if (!isSupabaseConfigured()) return { data: [] };
  try {
    const sb = getSupabaseAdmin();
    let query = sb.from(table).select("*");
    if (options.order) {
      query = query.order(options.order, {
        ascending: options.ascending ?? true,
      });
    }
    if (options.limit) query = query.limit(options.limit);
    const { data, error } = await query;
    if (error) return { data: [], error: error.message };
    return { data: data || [] };
  } catch (err) {
    return {
      data: [],
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}

export async function insertRow(
  table: string,
  payload: Record<string, unknown>
): Promise<{ data?: unknown; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase is not configured." };
  }
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb.from(table).insert(payload).select().single();
    if (error) return { error: error.message };
    return { data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function updateRow(
  table: string,
  id: string,
  payload: Record<string, unknown>
): Promise<{ data?: unknown; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase is not configured." };
  }
  try {
    const sb = getSupabaseAdmin();
    const { data, error } = await sb
      .from(table)
      .update(payload)
      .eq("id", id)
      .select()
      .single();
    if (error) return { error: error.message };
    return { data };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function deleteRow(
  table: string,
  id: string
): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: "Supabase is not configured." };
  }
  try {
    const sb = getSupabaseAdmin();
    const { error } = await sb.from(table).delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

