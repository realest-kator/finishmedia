/**
 * Convert a standard Spotify URL (track, album, artist, playlist)
 * into a dark-themed Spotify embed URL.
 */
export function getSpotifyEmbedUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (!parsed.hostname.includes("spotify.com")) return null;
    if (parsed.pathname.startsWith("/embed/")) return parsed.toString();
    const cleanPath = parsed.pathname.replace(/^\/intl-[a-z-]+/i, "");
    if (!/^\/(track|album|artist|playlist|episode|show)\/[a-zA-Z0-9]+/.test(cleanPath)) {
      return null;
    }
    return `https://open.spotify.com/embed${cleanPath}?theme=0`;
  } catch {
    return null;
  }
}

/**
 * Strip dangerous script/iframe/event-handler attributes from admin-authored HTML.
 */
export function sanitiseRichHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/\s+on\w+="[^"]*"/gi, "")
    .replace(/\s+on\w+='[^']*'/gi, "")
    .replace(/javascript:/gi, "");
}

/**
 * Detect which platform a raw embed URL or HTML snippet belongs to,
 * and return a human-readable label for it.
 *
 * Used to replace the hardcoded "Listen on Spotify" label with a
 * platform-aware one (e.g. "Listen on YouTube", "Listen on SoundCloud").
 */
export function getEmbedPlatformLabel(embedHtmlOrUrl?: string | null): string {
  if (!embedHtmlOrUrl) return "Listen";
  const s = embedHtmlOrUrl.toLowerCase();
  if (s.includes("spotify.com")) return "Listen on Spotify";
  if (s.includes("youtube.com") || s.includes("youtu.be")) return "Watch on YouTube";
  if (s.includes("soundcloud.com")) return "Listen on SoundCloud";
  if (s.includes("music.apple.com") || s.includes("apple.com/music")) return "Listen on Apple Music";
  if (s.includes("tidal.com")) return "Listen on Tidal";
  if (s.includes("deezer.com")) return "Listen on Deezer";
  if (s.includes("audiomack.com")) return "Listen on Audiomack";
  if (s.includes("boomplay.com")) return "Listen on Boomplay";
  if (s.includes("instagram.com")) return "Watch on Instagram";
  if (s.includes("twitter.com") || s.includes("x.com")) return "Watch on X";
  return "Listen";
}
