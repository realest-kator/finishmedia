import fs from "fs";
import path from "path";

const EXPORT_PATH = path.resolve(process.cwd(), "..", "finishmedia-wp-export.json");
const SEED_SQL_PATH = path.resolve(process.cwd(), "supabase", "seed.sql");
const DATA_TS_PATH = path.resolve(process.cwd(), "app", "data", "finishmedia.ts");

// Pass --sync-data to ALSO regenerate the fallback data in
// app/data/finishmedia.ts. By default only the SQL seed is written.
const SYNC_DATA = process.argv.includes("--sync-data");

const raw = fs.readFileSync(EXPORT_PATH, "utf8");
const data = JSON.parse(raw);

function decodeEntities(str = "") {
  return String(str)
    .replace(/&#8217;|&#x2019;|&rsquo;/gi, "'")
    .replace(/&#8216;|&#x2018;|&lsquo;/gi, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/gi, '"')
    .replace(/&#8211;|&#x2013;|&ndash;/gi, "–")
    .replace(/&#8212;|&#x2014;|&mdash;/gi, "—")
    .replace(/&#038;|&amp;/gi, "&")
    .replace(/&nbsp;/gi, " ")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function sanitizeHtml(html = "") {
  if (!html) return "";
  let s = String(html);
  // Remove WP block comments
  s = s.replace(/<!--[\s\S]*?-->/g, "");
  // Remove script and style blocks entirely
  s = s.replace(/<script[\s\S]*?<\/script>/gi, "");
  s = s.replace(/<style[\s\S]*?<\/style>/gi, "");
  // Strip disallowed img attributes — keep only src and alt
  s = s.replace(/<img([^>]*)>/gi, (_, attrs) => {
    const src = (attrs.match(/src="([^"]*)"/) || [])[1] || "";
    const alt = (attrs.match(/alt="([^"]*)"/) || [])[1] || "";
    if (!src) return "";
    return `<img src="${src}" alt="${alt}">`;
  });
  // Strip tags not in the allowed set (keep their text content)
  s = s.replace(/<(?!\/?(?:img|p|a|strong|em|b|i|h2|h3|h4|ul|ol|li|br|figure|figcaption)\b)[^>]+>/gi, "");
  const stripped = s.replace(/<[^>]+>/g, "").replace(/&nbsp;/gi, " ").trim();
  if (!stripped) return "";
  return s.trim();
}

function cleanHtml(html = "") {
  if (!html) return "";
  let s = String(html);
  // Remove WP block comments, style/script tags
  s = s.replace(/<!--[\s\S]*?-->/g, "");
  s = s.replace(/<style[\s\S]*?<\/style>/gi, "");
  s = s.replace(/<script[\s\S]*?<\/script>/gi, "");
  // Convert block breaks to newlines
  s = s.replace(/<\/(p|div|li|h[1-6]|tr)>/gi, "\n");
  s = s.replace(/<br\s*\/?>/gi, "\n");
  // Strip remaining tags
  s = s.replace(/<[^>]+>/g, "");
  s = decodeEntities(s);
  // Collapse whitespace
  s = s
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n\n");
  return s.trim();
}

function cleanTitle(str = "") {
  // Remove mojibake sequences like ðŸ”¥
  return decodeEntities(str)
    .replace(/ðŸ[^\s]*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function toIsoDate(dateStr = "") {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr} UTC`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString();
}

const now = new Date();

// Live site category mapping (verified against finishmedia.org/talents/)
const LIVE_TALENT_CATEGORIES = {
  "asive-mtsolo": ["developing"],
  "nation-365": ["developing"],
  "goya-menor": ["established"],
  magnito: ["established"],
  "fidelis-chibueze": ["established"],
  "big-smart": ["established"],
  kwate: ["established"],
  qnzy: ["developing"],
  icebeatchillz: ["developing"],
  "benzy-cruz": ["developing"],
  h2h: ["developing"],
  caliph: ["developing"],
};

// 1. Talents (newest first, matching live site order)
const talents = (data.content?.talent || [])
  .filter((item) => item.slug && item.slug.trim() !== "")
  .slice()
  .reverse()
  .map((item, idx) => {
    const slug = item.slug.trim();
    const acf = item.acf || {};
    const meta = item.meta || {};
    const termSlugs = (item.terms?.talent_category || []).map((t) => t.slug);
    const categories =
      termSlugs.length > 0
        ? termSlugs
        : LIVE_TALENT_CATEGORIES[slug] || ["established"];
    const subtitle =
      cleanHtml(acf.profile_subtitle || meta.profile_subtitle || "") ||
      cleanHtml(item.content_rendered || item.content_raw || "");

    return {
      id: `t${idx + 1}`,
      slug,
      name: cleanTitle(item.title),
      sector: cleanTitle(acf.talent_sector || "") || undefined,
      card_tagline: cleanTitle(acf.card_tagline || "") || undefined,
      profile_subtitle: subtitle || undefined,
      spotify_url: acf.spotify_url || undefined,
      audio_embed_url: acf.audio_embed_code || undefined,
      instagram_url: acf.instagram_url || undefined,
      twitter_url: acf.twitterx_url || undefined,
      youtube_url: acf.youtube_url || undefined,
      booking_email: acf.booking_email || undefined,
      booking_cta_type:
        acf.booking_cta_type === "custom" ? "custom" : "default",
      custom_booking_link: acf.custom_booking_link || undefined,
      cover_image: item.featured_image || undefined,
      categories,
      status: item.status === "publish" ? "published" : "draft",
      sort_order: idx + 1,
    };
  });

// Lookup WP talent ID -> slug for event performing_talent relationships
const wpTalentIdToSlug = new Map();
for (const item of data.content?.talent || []) {
  if (item.id && item.slug) {
    wpTalentIdToSlug.set(Number(item.id), item.slug.trim());
  }
}

// 2. Events
const events = (data.content?.event || [])
  .filter((item) => item.slug && item.slug.trim() !== "")
  .map((item, idx) => {
    const acf = item.acf || {};
    const isoDate = toIsoDate(acf["event_date_&_time"]);
    const isPast = isoDate ? new Date(isoDate) < now : false;
    const status =
      item.status !== "publish" ? "draft" : isPast ? "past" : "upcoming";

    const rawTicketStatus = String(acf.ticket_status || "").toLowerCase();
    const ticket_status = rawTicketStatus.includes("sold") ? "sold_out" : "available";

    const mapLoc =
      typeof acf.google_map_location === "object" && acf.google_map_location
        ? acf.google_map_location.address || ""
        : String(acf.google_map_location || "");

    const performing_talent = Array.isArray(acf.performing_talent)
      ? acf.performing_talent
          .map((ref) => {
            if (typeof ref === "object" && ref) {
              return ref.post_name || wpTalentIdToSlug.get(Number(ref.ID));
            }
            return wpTalentIdToSlug.get(Number(ref));
          })
          .filter(Boolean)
      : [];

    return {
      id: `e${idx + 1}`,
      slug: item.slug.trim(),
      title: cleanTitle(item.title),
      event_date: isoDate || undefined,
      venue_name: cleanTitle(acf.venue_name || "") || undefined,
      location_city: cleanTitle(acf.location_city || "") || undefined,
      description: cleanHtml(item.content_rendered || item.content_raw || "") || undefined,
      body_html: sanitizeHtml(item.content_rendered || item.content_raw || "") || undefined,
      cover_image: item.featured_image || undefined,
      ticket_url: acf.ticket_link || undefined,
      ticket_status,
      event_price: cleanTitle(acf.event_price || "") || undefined,
      dress_code: cleanTitle(acf.dress_code || "") || undefined,
      google_map_location: cleanTitle(mapLoc) || undefined,
      performing_talent,
      status,
      sort_order: idx + 1,
    };
  });

// 3. Promotions
const validPromoTypes = new Set([
  "album_release",
  "single",
  "event_tour",
  "merchandise",
  "other",
]);

const promotions = (data.content?.promotions || [])
  .filter((item) => item.slug && item.slug.trim() !== "")
  .map((item, idx) => {
    const acf = item.acf || {};
    const rawType = acf.promotion_type || "other";
    const promotion_type = validPromoTypes.has(rawType) ? rawType : "other";
    const excerpt =
      cleanHtml(item.excerpt || "") ||
      cleanHtml(item.content_rendered || item.content_raw || "") ||
      undefined;

    return {
      id: `p${idx + 1}`,
      slug: item.slug.trim(),
      title: cleanTitle(item.title),
      excerpt,
      cover_image: item.featured_image || undefined,
      promotion_type,
      button_text: cleanTitle(acf.promo_button_text || "Listen Now") || "Listen Now",
      external_url: acf.external_promo_link || acf.spotify_url || undefined,
      spotify_url: acf.spotify_url || undefined,
      audio_embed_url: acf.audio_embed_code || undefined,
      status: item.status === "publish" ? "active" : "draft",
      sort_order: idx + 1,
    };
  });

// 4. Gallery
const gallery = (data.content?.gallery || [])
  .filter((item) => item.featured_image && item.featured_image.trim() !== "")
  .map((item, idx) => {
    const acf = item.acf || {};
    return {
      id: `g${idx + 1}`,
      title: cleanTitle(item.title || item.slug || `Gallery ${idx + 1}`) || undefined,
      image_url: item.featured_image.trim(),
      video_url: acf.video_url || undefined,
      video_embed: acf.video_embed || item.meta?.video_embed || undefined,
      category: acf.media_type === "video" ? "video" : "photo",
      sort_order: idx + 1,
      active: item.status === "publish",
    };
  });

// Default site settings (mirrors DEFAULT_SETTINGS in app/data/finishmedia.ts).
const DEFAULT_SETTINGS = {
  hero_headline: "Your Number 1 Talent Management Platform",
  hero_subtext:
    "Representing elite musicians, dancers, actors, models, and creative artists. We bring exceptional talent closer to global opportunities.",
  manifesto:
    "Finish Media is a full-service talent management agency dedicated to discovering, developing, and deploying exceptional creative talent across global stages. From roster management to event production, promotions, and ambassadorial partnerships, we are the bridge between talent and opportunity.",
  instagram_url: "https://www.instagram.com/finish_media",
  facebook_url: "https://www.facebook.com/finishmedia",
  youtube_url: "https://www.youtube.com/@finishmedia",
  twitter_url: "https://twitter.com/finish_media",
};

function sqlJson(val) {
  return `'${JSON.stringify(val).replace(/'/g, "''")}'::JSONB`;
}

// Helper to escape SQL strings
function sqlStr(val) {
  if (val === undefined || val === null || val === "") return "NULL";
  return `'${String(val).replace(/'/g, "''")}'`;
}

function sqlArr(arr) {
  const items = (arr || []).map((v) => `'${String(v).replace(/'/g, "''")}'`);
  return `ARRAY[${items.join(",")}]::text[]`;
}

const sqlLines = [
  "-- ════════════════════════════════════════════════════════════════",
  "-- FINISH MEDIA — SUPABASE SEED DATA",
  `-- Synced from WordPress export (${data.exported_at || new Date().toISOString()})`,
  "-- Run AFTER supabase/schema.sql in the Supabase SQL Editor.",
  "-- ════════════════════════════════════════════════════════════════",
  "",
  "-- TALENTS",
];

for (const t of talents) {
  sqlLines.push(
    `INSERT INTO public.fm_talents (slug, name, sector, card_tagline, profile_subtitle, spotify_url, audio_embed_url, instagram_url, twitter_url, youtube_url, booking_email, booking_cta_type, custom_booking_link, cover_image, categories, status, sort_order) VALUES (${sqlStr(t.slug)}, ${sqlStr(t.name)}, ${sqlStr(t.sector)}, ${sqlStr(t.card_tagline)}, ${sqlStr(t.profile_subtitle)}, ${sqlStr(t.spotify_url)}, ${sqlStr(t.audio_embed_url)}, ${sqlStr(t.instagram_url)}, ${sqlStr(t.twitter_url)}, ${sqlStr(t.youtube_url)}, ${sqlStr(t.booking_email)}, ${sqlStr(t.booking_cta_type)}, ${sqlStr(t.custom_booking_link)}, ${sqlStr(t.cover_image)}, ${sqlArr(t.categories)}, ${sqlStr(t.status)}, ${t.sort_order}) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, sector = EXCLUDED.sector, card_tagline = EXCLUDED.card_tagline, profile_subtitle = EXCLUDED.profile_subtitle, spotify_url = EXCLUDED.spotify_url, audio_embed_url = EXCLUDED.audio_embed_url, instagram_url = EXCLUDED.instagram_url, twitter_url = EXCLUDED.twitter_url, youtube_url = EXCLUDED.youtube_url, booking_email = EXCLUDED.booking_email, booking_cta_type = EXCLUDED.booking_cta_type, custom_booking_link = EXCLUDED.custom_booking_link, cover_image = EXCLUDED.cover_image, categories = EXCLUDED.categories, status = EXCLUDED.status, sort_order = EXCLUDED.sort_order;`
  );
}

sqlLines.push("", "-- EVENTS");
for (const e of events) {
  sqlLines.push(
    `INSERT INTO public.fm_events (slug, title, event_date, venue_name, location_city, description, body_html, cover_image, ticket_url, ticket_status, event_price, dress_code, google_map_location, performing_talent, status, sort_order) VALUES (${sqlStr(e.slug)}, ${sqlStr(e.title)}, ${sqlStr(e.event_date)}, ${sqlStr(e.venue_name)}, ${sqlStr(e.location_city)}, ${sqlStr(e.description)}, ${sqlStr(e.body_html)}, ${sqlStr(e.cover_image)}, ${sqlStr(e.ticket_url)}, ${sqlStr(e.ticket_status)}, ${sqlStr(e.event_price)}, ${sqlStr(e.dress_code)}, ${sqlStr(e.google_map_location)}, ${sqlArr(e.performing_talent)}, ${sqlStr(e.status)}, ${e.sort_order}) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, event_date = EXCLUDED.event_date, venue_name = EXCLUDED.venue_name, location_city = EXCLUDED.location_city, description = EXCLUDED.description, body_html = EXCLUDED.body_html, cover_image = EXCLUDED.cover_image, ticket_url = EXCLUDED.ticket_url, ticket_status = EXCLUDED.ticket_status, event_price = EXCLUDED.event_price, dress_code = EXCLUDED.dress_code, google_map_location = EXCLUDED.google_map_location, performing_talent = EXCLUDED.performing_talent, status = EXCLUDED.status, sort_order = EXCLUDED.sort_order;`
  );
}

sqlLines.push("", "-- PROMOTIONS");
for (const p of promotions) {
  sqlLines.push(
    `INSERT INTO public.fm_promotions (slug, title, excerpt, cover_image, promotion_type, button_text, external_url, spotify_url, audio_embed_url, status, sort_order) VALUES (${sqlStr(p.slug)}, ${sqlStr(p.title)}, ${sqlStr(p.excerpt)}, ${sqlStr(p.cover_image)}, ${sqlStr(p.promotion_type)}, ${sqlStr(p.button_text)}, ${sqlStr(p.external_url)}, ${sqlStr(p.spotify_url)}, ${sqlStr(p.audio_embed_url)}, ${sqlStr(p.status)}, ${p.sort_order}) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, excerpt = EXCLUDED.excerpt, cover_image = EXCLUDED.cover_image, promotion_type = EXCLUDED.promotion_type, button_text = EXCLUDED.button_text, external_url = EXCLUDED.external_url, spotify_url = EXCLUDED.spotify_url, audio_embed_url = EXCLUDED.audio_embed_url, status = EXCLUDED.status, sort_order = EXCLUDED.sort_order;`
  );
}

sqlLines.push("", "-- GALLERY (idempotent reset of seeded items)");
sqlLines.push("DELETE FROM public.fm_gallery WHERE image_url LIKE '%finish_media/migrated%' OR image_url LIKE '%finishmedia.org/%';");
for (const g of gallery) {
  sqlLines.push(
    `INSERT INTO public.fm_gallery (title, image_url, video_url, video_embed, category, sort_order, active) VALUES (${sqlStr(g.title)}, ${sqlStr(g.image_url)}, ${sqlStr(g.video_url)}, ${sqlStr(g.video_embed)}, ${sqlStr(g.category)}, ${g.sort_order}, ${g.active ? "TRUE" : "FALSE"});`
  );
}

// Settings row required by the admin settings API and keepalive check,
// seeded with the default site settings.
sqlLines.push(
  "",
  "-- SETTINGS",
  `INSERT INTO public.fm_settings (id, settings) VALUES ('finishmedia', ${sqlJson(DEFAULT_SETTINGS)}) ON CONFLICT (id) DO NOTHING;`
);

fs.writeFileSync(SEED_SQL_PATH, sqlLines.join("\n") + "\n", "utf8");
console.log(`Wrote ${SEED_SQL_PATH}: ${talents.length} talents, ${events.length} events, ${promotions.length} promotions, ${gallery.length} gallery items.`);

if (SYNC_DATA) {
  // Update app/data/finishmedia.ts by replacing INITIAL_TALENTS..INITIAL_GALLERY block
  const tsSrc = fs.readFileSync(DATA_TS_PATH, "utf8");
  const startMarker = "export const INITIAL_TALENTS: Talent[] = [";
  const endMarker = "export const INITIAL_BLOG_POSTS: BlogPost[] = [";

  const startIdx = tsSrc.indexOf(startMarker);
  const endIdx = tsSrc.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1) {
    throw new Error("Could not locate INITIAL_TALENTS / INITIAL_BLOG_POSTS markers in finishmedia.ts");
  }

  const stripUndefined = (arr) =>
    arr.map((obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)));

  const replacement =
    `export const INITIAL_TALENTS: Talent[] = ${JSON.stringify(stripUndefined(talents), null, 2)};\n\n` +
    `export const INITIAL_EVENTS: EventItem[] = ${JSON.stringify(stripUndefined(events), null, 2)};\n\n` +
    `export const INITIAL_PROMOTIONS: Promotion[] = ${JSON.stringify(stripUndefined(promotions), null, 2)};\n\n` +
    `export const INITIAL_GALLERY: GalleryItem[] = ${JSON.stringify(stripUndefined(gallery), null, 2)};\n\n`;

  const updatedTs = tsSrc.slice(0, startIdx) + replacement + tsSrc.slice(endIdx);
  fs.writeFileSync(DATA_TS_PATH, updatedTs, "utf8");
  console.log(`Updated ${DATA_TS_PATH} with synced WordPress data.`);
} else {
  console.log("Skipped app/data/finishmedia.ts update (pass --sync-data to include it).");
}
