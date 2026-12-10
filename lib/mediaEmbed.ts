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
