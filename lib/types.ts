/**
 * Finish Media — Shared Type Definitions
 */

export interface Talent {
  id: string;
  slug: string;
  name: string;
  sector?: string;
  card_tagline?: string;
  profile_subtitle?: string;
  body_html?: string;
  spotify_url?: string;
  audio_embed_url?: string;
  instagram_url?: string;
  twitter_url?: string;
  youtube_url?: string;
  booking_email?: string;
  booking_cta_type?: "default" | "custom";
  custom_booking_link?: string;
  cover_image?: string;
  categories: string[];
  status: "draft" | "published" | "archived";
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  event_date?: string;
  venue_name?: string;
  location_city?: string;
  description?: string;
  body_html?: string;
  cover_image?: string;
  ticket_url?: string;
  ticket_status?: "available" | "sold_out";
  event_price?: string;
  dress_code?: string;
  google_map_location?: string;
  performing_talent?: string[];
  status: "draft" | "upcoming" | "past" | "cancelled";
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Promotion {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  body_html?: string;
  cover_image?: string;
  promotion_type:
    | "album_release"
    | "single"
    | "event_tour"
    | "merchandise"
    | "other";
  button_text?: string;
  external_url?: string;
  spotify_url?: string;
  audio_embed_url?: string;
  show_in_hero?: boolean;
  status: "draft" | "active" | "expired";
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface GalleryItem {
  id: string;
  title?: string;
  image_url: string;
  video_url?: string;
  video_embed?: string;
  category: string;
  sort_order: number;
  active: boolean;
  created_at?: string;
}

export interface BlogBlock {
  type: "paragraph" | "heading" | "image" | "quote";
  text?: string;
  url?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  body_html?: string;
  cover_image?: string;
  content: BlogBlock[] | string;
  category: string;
  author: string;
  published_at?: string;
  status: "draft" | "published" | "archived";
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  isLogistics?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Brand {
  name: string;
  logo?: string;
}

export interface PartnerSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  brand_name?: string;
  talent_type?: string;
  message?: string;
  status: "new" | "read" | "responded" | "archived";
  created_at?: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status: "new" | "read" | "responded" | "archived";
  created_at?: string;
}

export interface SiteSettings {
  hero_headline?: string;
  hero_subtext?: string;
  manifesto?: string;
  instagram_url?: string;
  facebook_url?: string;
  youtube_url?: string;
  twitter_url?: string;
  [key: string]: unknown;
}
