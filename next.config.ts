import type { NextConfig } from "next";

// Content-Security-Policy built from every external origin the site uses.
// Tightened per resource type so XSS has the smallest possible blast radius.
// In development, React requires eval() for call-stack reconstruction.
const isDev = process.env.NODE_ENV === "development";

function buildCSP(): string {
  return [
  // Only load documents from ourselves
  "default-src 'self'",

  // Scripts: self + Next.js needs 'unsafe-inline' for its inline bootstrap
  // chunks. 'unsafe-eval' is added in development for React debugging only.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.instagram.com https://platform.twitter.com`,

  // Styles: self + inline (Next.js injects critical CSS inline)
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",

  // Images from every CDN the site references
  [
    "img-src 'self' data: blob:",
    "https://res.cloudinary.com",
    "https://*.cloudinary.com",
    "https://images.unsplash.com",
    "https://*.supabase.co",
    "https://finishmedia.org",
    "https://*.finishmedia.org",
    "https://framerusercontent.com",
    "https://*.framerusercontent.com",
    "https://lh3.googleusercontent.com",
    "https://i.ytimg.com",
    "https://*.cdninstagram.com",
  ].join(" "),

  // Fonts
  "font-src 'self' https://fonts.gstatic.com data:",

  // API / fetch destinations
  [
    "connect-src 'self'",
    "https://*.supabase.co",
    "https://api.resend.com",
    "https://res.cloudinary.com",
    "https://*.cloudinary.com",
    "https://finishmedia.org",
  ].join(" "),

  // Embeds (Spotify, YouTube, Instagram, Twitter, Vimeo)
  [
    "frame-src",
    "https://open.spotify.com",
    "https://www.youtube.com",
    "https://youtube.com",
    "https://www.instagram.com",
    "https://platform.twitter.com",
    "https://heyzine.com",
    "https://player.vimeo.com",
    "https://vimeo.com",
  ].join(" "),

  // Media (audio / video)
  [
    "media-src 'self'",
    "https://res.cloudinary.com",
    "https://*.cloudinary.com",
    "https://open.spotify.com",
  ].join(" "),

  // Block all object/embed elements
  "object-src 'none'",

  // Prevent the page being framed by other origins
  "frame-ancestors 'self'",

  // Force HTTPS upgrades for any mixed-content slips
  "upgrade-insecure-requests",
  ].join("; ");
}

const nextConfig: NextConfig = {
  // Ensure Turbopack uses this project as the root (silences multi-lockfile warning)
  // @ts-ignore - `turbopack` may not be in the NextConfig type yet
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
  },
  reactStrictMode: true,
  // Security: suppress server header leakage
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: buildCSP() },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "res.cloudinary.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "*.cloudinary.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "*.supabase.co", port: "", pathname: "/**" },
      { protocol: "https", hostname: "framerusercontent.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "*.framerusercontent.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "heyzine.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "lh3.googleusercontent.com", port: "", pathname: "/**" },
      { protocol: "https", hostname: "finishmedia.org", port: "", pathname: "/**" },
      { protocol: "https", hostname: "*.finishmedia.org", port: "", pathname: "/**" },
    ],
  },
};

export default nextConfig;
