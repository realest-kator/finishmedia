import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getPromotionBySlug } from "@/lib/finishMediaData";
import { getSpotifyEmbedUrl, sanitiseRichHtml } from "@/lib/mediaEmbed";

export const dynamic = "force-dynamic";

const TYPE_LABELS: Record<string, string> = {
  album_release: "Album Release",
  single: "New Single",
  event_tour: "Event / Tour",
  merchandise: "Merchandise",
  other: "Promotion",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const promo = await getPromotionBySlug(slug);
  if (!promo) return { title: "Promotion Not Found" };
  return {
    title: promo.title,
    description: promo.excerpt || "",
    openGraph: {
      images: promo.cover_image ? [{ url: promo.cover_image }] : [],
    },
  };
}

export default async function PromotionSinglePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const promo = await getPromotionBySlug(slug);
  if (!promo) notFound();
  const spotifyEmbed = !promo.audio_embed_url
    ? getSpotifyEmbedUrl(promo.spotify_url)
    : null;

  return (
    <>
      <div className="bg-[#0D0D0D] border-b border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-4">
          <Link
            href="/promotions"
            className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[2px] text-[#6B6B6B] hover:text-[#E2B742] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Promotions
          </Link>
        </div>
      </div>

      {promo.cover_image && (
        <div className="relative w-full h-[320px] sm:h-[460px] bg-[#050505] border-b border-[#1E1E1E] overflow-hidden">
          <img
            src={promo.cover_image}
            alt={promo.title}
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="max-w-[960px] mx-auto px-6 lg:px-[60px] pb-8 space-y-3">
              <span className="inline-block px-3 py-1 bg-[#E2B742] text-[#050505] font-display text-[11px] font-extrabold uppercase tracking-[0.2em]">
                {TYPE_LABELS[promo.promotion_type] || "Promotion"}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.5px] text-white leading-[0.98]">
                {promo.title}
              </h1>
            </div>
          </div>
        </div>
      )}

      <section className="bg-[#050505]">
        <div className="max-w-[760px] mx-auto px-6 lg:px-[60px] py-14 sm:py-20 space-y-6">
          {!promo.cover_image && (
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 bg-[#E2B742] text-[#050505] font-display text-[11px] font-extrabold uppercase tracking-[0.2em]">
                {TYPE_LABELS[promo.promotion_type] || "Promotion"}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-black uppercase text-white leading-[0.98]">
                {promo.title}
              </h1>
            </div>
          )}
          {promo.excerpt && (
            <p className="text-base sm:text-lg font-light text-[#9B9B9B] leading-relaxed whitespace-pre-line">{promo.excerpt}</p>
          )}
          {promo.body_html && (
            <div
              className="prose prose-invert max-w-none text-[#9B9B9B] [&_p]:leading-relaxed [&_p]:mb-4 [&_h2]:text-white [&_h2]:font-display [&_h2]:uppercase [&_h3]:text-white [&_a]:text-[#E2B742] [&_a:hover]:underline [&_ul]:list-disc [&_ul]:pl-5"
              dangerouslySetInnerHTML={{ __html: sanitiseRichHtml(promo.body_html) }}
            />
          )}
          {promo.audio_embed_url ? (
            <div className="border border-[#1E1E1E] bg-[#0D0D0D] p-4">
              <div dangerouslySetInnerHTML={{ __html: promo.audio_embed_url }} />
            </div>
          ) : spotifyEmbed ? (
            <div className="border border-[#1E1E1E] bg-[#0D0D0D] p-4">
              <iframe
                src={spotifyEmbed}
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="border-0"
                title={promo.title}
              />
            </div>
          ) : null}
          {promo.external_url && (
            <a
              href={promo.external_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[3px] transition-colors"
            >
              {promo.button_text || "Visit Link"}
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </section>
    </>
  );
}
