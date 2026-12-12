import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Instagram,
  Twitter,
  Youtube,
  Music,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { getTalentBySlug, getTalents } from "@/lib/finishMediaData";
import { getSpotifyEmbedUrl, getEmbedPlatformLabel, sanitiseRichHtml } from "@/lib/mediaEmbed";
import TalentCard from "@/app/components/TalentCard";
import {
  AnimatedCoverImage,
  AnimatedSector,
  AnimatedName,
  AnimatedTagline,
  AnimatedBio,
  AnimatedSocialRow,
  AnimatedEmbedPlayer,
  AnimatedBookingCta,
  AnimatedRelatedGrid,
  AnimatedRelatedCard,
} from "@/app/components/TalentProfileAnimated";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const talent = await getTalentBySlug(slug);
  if (!talent) return { title: "Talent Not Found" };
  return {
    title: talent.name,
    description: talent.profile_subtitle || talent.card_tagline || "",
    openGraph: {
      images: talent.cover_image ? [{ url: talent.cover_image }] : [],
    },
  };
}

export default async function TalentProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [talent, allTalents] = await Promise.all([
    getTalentBySlug(slug),
    getTalents(),
  ]);

  if (!talent) notFound();

  const related = allTalents.filter((t) => t.id !== talent.id).slice(0, 3);
  const spotifyEmbed = !talent.audio_embed_url
    ? getSpotifyEmbedUrl(talent.spotify_url)
    : null;
  const bookingHref =
    talent.booking_cta_type === "custom" && talent.custom_booking_link
      ? talent.booking_cta_type === "custom"
        ? talent.custom_booking_link
        : "/contact"
      : talent.booking_email
      ? `mailto:${talent.booking_email}`
      : "/contact";
  const isExternalBooking =
    bookingHref.startsWith("http") || bookingHref.startsWith("mailto:");

  return (
    <>
      <div className="bg-[#0D0D0D] border-b border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-4">
          <Link
            href="/roster"
            className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[2px] text-[#6B6B6B] hover:text-[#E2B742] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Roster
          </Link>
        </div>
      </div>

      <section className="bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-14 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Cover image */}
            <AnimatedCoverImage>
              {talent.cover_image && (
                <img
                  src={talent.cover_image}
                  alt={talent.name}
                  className="w-full h-full object-cover"
                />
              )}
            </AnimatedCoverImage>

            {/* Profile info */}
            <div className="space-y-6 lg:space-y-8 flex flex-col justify-center">
              <div className="space-y-3">
                {talent.sector && (
                  <AnimatedSector>
                    <p className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#E2B742]">
                      {talent.sector}
                    </p>
                  </AnimatedSector>
                )}
                <AnimatedName>
                  <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-black uppercase tracking-[-0.5px] text-white leading-[0.95]">
                    {talent.name}
                  </h1>
                </AnimatedName>
                {talent.card_tagline && (
                  <AnimatedTagline>
                    <p className="font-display text-lg font-semibold uppercase tracking-wider text-[#E2B742]">
                      {talent.card_tagline}
                    </p>
                  </AnimatedTagline>
                )}
                {talent.profile_subtitle && (
                  <AnimatedBio>
                    <p className="text-base font-light text-[#9B9B9B] leading-relaxed whitespace-pre-line pt-2">
                      {talent.profile_subtitle}
                    </p>
                  </AnimatedBio>
                )}
                {talent.body_html && (
                  <AnimatedBio>
                    <div
                      className="prose prose-invert max-w-none text-[#9B9B9B] pt-2 [&_p]:leading-relaxed [&_p]:mb-3 [&_h2]:text-white [&_h2]:font-display [&_h2]:uppercase [&_h3]:text-white [&_a]:text-[#E2B742] [&_a:hover]:underline [&_ul]:list-disc [&_ul]:pl-5"
                      dangerouslySetInnerHTML={{ __html: sanitiseRichHtml(talent.body_html) }}
                    />
                  </AnimatedBio>
                )}
              </div>

              <AnimatedSocialRow>
                <div className="flex items-center gap-3">
                  {talent.instagram_url && (
                    <a
                      href={talent.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center border border-[#1E1E1E] hover:border-[#E2B742] hover:text-[#E2B742] text-[#6B6B6B] transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                  )}
                  {talent.twitter_url && (
                    <a
                      href={talent.twitter_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center border border-[#1E1E1E] hover:border-[#E2B742] hover:text-[#E2B742] text-[#6B6B6B] transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  )}
                  {talent.youtube_url && (
                    <a
                      href={talent.youtube_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center border border-[#1E1E1E] hover:border-[#E2B742] hover:text-[#E2B742] text-[#6B6B6B] transition-colors"
                      aria-label="YouTube"
                    >
                      <Youtube className="w-4 h-4" />
                    </a>
                  )}
                  {talent.spotify_url && (
                    <a
                      href={talent.spotify_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center border border-[#1E1E1E] hover:border-[#E2B742] hover:text-[#E2B742] text-[#6B6B6B] transition-colors"
                      aria-label="Spotify"
                    >
                      <Music className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </AnimatedSocialRow>

              {(talent.audio_embed_url || spotifyEmbed) && (
                <AnimatedEmbedPlayer>
                  {talent.audio_embed_url ? (
                    <div className="border border-[#1E1E1E] bg-[#0D0D0D] p-4">
                      <p className="font-display text-[11px] font-bold uppercase tracking-[2px] text-[#E2B742] mb-2">
                        {getEmbedPlatformLabel(talent.audio_embed_url)}
                      </p>
                      <div
                        dangerouslySetInnerHTML={{ __html: talent.audio_embed_url }}
                      />
                    </div>
                  ) : spotifyEmbed ? (
                    <div className="border border-[#1E1E1E] bg-[#0D0D0D] p-4">
                      <p className="font-display text-[11px] font-bold uppercase tracking-[2px] text-[#E2B742] mb-2">
                        {getEmbedPlatformLabel(talent.spotify_url)}
                      </p>
                      <iframe
                        src={spotifyEmbed}
                        width="100%"
                        height="152"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        className="border-0"
                        title={`${talent.name} on Spotify`}
                      />
                    </div>
                  ) : null}
                </AnimatedEmbedPlayer>
              )}

              <AnimatedBookingCta>
                <div className="pt-2">
                  {isExternalBooking ? (
                    <a
                      href={bookingHref}
                      target={bookingHref.startsWith("http") ? "_blank" : undefined}
                      rel={
                        bookingHref.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-2 px-9 py-[15px] bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
                    >
                      Book {talent.name.split(" ")[0]}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      href={bookingHref}
                      className="inline-flex items-center gap-2 px-9 py-[15px] bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
                    >
                      Book {talent.name.split(" ")[0]}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </AnimatedBookingCta>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[#0D0D0D] border-t border-[#1E1E1E]">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 space-y-8">
            <h2 className="font-display text-3xl sm:text-4xl font-black uppercase text-white">
              More From The Roster
            </h2>
            <AnimatedRelatedGrid>
              {related.map((t) => (
                <AnimatedRelatedCard key={t.id}>
                  <TalentCard talent={t} compact />
                </AnimatedRelatedCard>
              ))}
            </AnimatedRelatedGrid>
          </div>
        </section>
      )}
    </>
  );
}
