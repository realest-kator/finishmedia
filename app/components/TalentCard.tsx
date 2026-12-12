import React from "react";
import Link from "next/link";
import { Instagram, Twitter, Youtube, Music } from "lucide-react";
import type { Talent } from "@/lib/types";

interface TalentCardProps {
  talent: Talent;
  compact?: boolean;
}

export default function TalentCard({ talent, compact = false }: TalentCardProps) {
  const hasSocials =
    talent.instagram_url ||
    talent.twitter_url ||
    talent.youtube_url ||
    talent.spotify_url;

  return (
    <div className="group relative bg-[#111111] border border-[#1E1E1E] overflow-hidden hover:border-[#E2B742]/60 transition-colors flex flex-col">
      <Link
        href={`/talent/${talent.slug}`}
        className={`relative block overflow-hidden ${compact ? "h-[360px]" : "aspect-[4/5]"}`}
      >
        {talent.cover_image ? (
          <img
            src={talent.cover_image}
            alt={talent.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-[#1a1a1a]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent pointer-events-none" />
      </Link>

      <div className="p-6 space-y-1.5 flex-1 flex flex-col justify-between bg-[#111111] border-t border-white/[0.06]">
        <Link href={`/talent/${talent.slug}`} className="block space-y-1">
          {talent.sector && (
            <p className="font-display text-[0.65rem] uppercase tracking-[0.2em] text-[#E2B742] font-bold">
              {talent.sector}
            </p>
          )}
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white group-hover:text-[#E2B742] transition-colors">
            {talent.name}
          </h3>
          {talent.card_tagline && !compact && (
            <p className="text-xs text-[#6B6B6B] leading-relaxed">
              {talent.card_tagline}
            </p>
          )}
        </Link>

        {!compact && hasSocials && (
          <div className="flex items-center gap-3 pt-3 border-t border-[#1E1E1E] mt-3">
            {talent.instagram_url && (
              <a
                href={talent.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${talent.name} on Instagram`}
                className="text-[#6B6B6B] hover:text-[#E2B742] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
            {talent.twitter_url && (
              <a
                href={talent.twitter_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${talent.name} on Twitter`}
                className="text-[#6B6B6B] hover:text-[#E2B742] transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            )}
            {talent.youtube_url && (
              <a
                href={talent.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${talent.name} on YouTube`}
                className="text-[#6B6B6B] hover:text-[#E2B742] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            )}
            {talent.spotify_url && (
              <a
                href={talent.spotify_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${talent.name} on Spotify`}
                className="text-[#6B6B6B] hover:text-[#E2B742] transition-colors"
              >
                <Music className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
