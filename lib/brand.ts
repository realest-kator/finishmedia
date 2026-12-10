/**
 * Finish Media — Centralised Brand Configuration
 *
 * All brand identity values, design tokens, and contact details.
 * Configurable via NEXT_PUBLIC_* environment variables in .env.local / hosting.
 */

export const colors = {
  accent: "#E2B742",
  accentDeep: "#C99E2C",
  warm: "#E2B742",
  pinkRed: "#E2B742",
  ink: "#050505",
  canvas: "#050505",
  cream: "#0D0D0D",
  surfaceWhite: "#111111",
  surfaceLight: "#111111",
  textPrimary: "#FFFFFF",
  textSecondary: "#6B6B6B",
  textMuted: "#6B6B6B",
  borderLight: "#1E1E1E",
  borderSubtle: "#1E1E1E",
  gradient: "none",
} as const;

const whatsappDigits =
  process.env.NEXT_PUBLIC_LOGISTICS_WHATSAPP || "16096105794";

export const brand = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "Finish Media",
  shortName: process.env.NEXT_PUBLIC_BRAND_SHORT_NAME || "Finish Media",
  tagline:
    process.env.NEXT_PUBLIC_BRAND_TAGLINE ||
    "Talent Management · Events · Promotions",
  headline:
    process.env.NEXT_PUBLIC_BRAND_HEADLINE ||
    "Your Number 1 Talent Management Platform",
  description:
    process.env.NEXT_PUBLIC_BRAND_DESCRIPTION ||
    "A premier talent management agency representing elite musicians, dancers, actors, models, and creative artists. We bring exceptional talent closer to global opportunities.",
  email: process.env.NEXT_PUBLIC_BRAND_EMAIL || "hello@finishmedia.org",
  phone: process.env.NEXT_PUBLIC_BRAND_PHONE || "+1 (609) 610-5794",
  location: process.env.NEXT_PUBLIC_BRAND_LOCATION || "United States & Nigeria",
  hours: process.env.NEXT_PUBLIC_BRAND_HOURS || "Mon – Fri, 9:00 – 18:00",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://finishmedia.org",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  social: {
    instagram:
      process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ||
      "https://www.instagram.com/finish_media",
    facebook:
      process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ||
      "https://www.facebook.com/finishmedia",
    youtube:
      process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE ||
      "https://www.youtube.com/@finishmedia",
    twitter:
      process.env.NEXT_PUBLIC_SOCIAL_TWITTER ||
      "https://twitter.com/finish_media",
  },
  logistics: {
    whatsapp: whatsappDigits,
    whatsappDisplay:
      process.env.NEXT_PUBLIC_LOGISTICS_WHATSAPP_DISPLAY ||
      `+${whatsappDigits}`,
    email:
      process.env.NEXT_PUBLIC_LOGISTICS_EMAIL ||
      process.env.NEXT_PUBLIC_BRAND_EMAIL ||
      "hello@finishmedia.org",
    instagram:
      process.env.NEXT_PUBLIC_LOGISTICS_INSTAGRAM ||
      "https://www.instagram.com/finishlogistics24",
    facebook: process.env.NEXT_PUBLIC_LOGISTICS_FACEBOOK || "",
    twitter: process.env.NEXT_PUBLIC_LOGISTICS_TWITTER || "",
  },
} as const;

export const seo = {
  keywords: [
    "Finish Media",
    "Talent management agency",
    "Talent management platform",
    "Musicians",
    "Dancers",
    "Actors",
    "Models",
    "Creative artists",
    "Event production",
    "Promotions",
    "Ambassadorial partnerships",
    "Talent roster",
  ],
};
