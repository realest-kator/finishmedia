import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import PageHero from "@/app/components/PageHero";
import { getPromotions } from "@/lib/finishMediaData";
import { StaggerContainer, ScaleReveal } from "@/app/components/motion";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Promotions",
  description:
    "Latest releases, album drops, tours and campaigns from the Finish Media roster.",
};

const TYPE_LABELS: Record<string, string> = {
  album_release: "Album Release",
  single: "New Single",
  event_tour: "Event / Tour",
  merchandise: "Merchandise",
  other: "Promotion",
};

export default async function PromotionsPage() {
  const promotions = await getPromotions();

  return (
    <>
      <PageHero
        eyebrow="Latest"
        title="Promotions &amp; Releases"
        subtitle="New music, album drops, tours and campaigns from the Finish Media roster."
      />

      <section className="bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24">
          {promotions.length === 0 ? (
            <div className="py-24 text-center border border-[#1E1E1E]">
              <p className="font-display text-xs font-bold uppercase tracking-[3px] text-[#6B6B6B]">
                No active promotions at the moment. Check back soon.
              </p>
            </div>
          ) : (
            <StaggerContainer
              stagger={0.08}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {promotions.map((promo) => (
                <ScaleReveal key={promo.id}>
                  <article className="group bg-[#111111] border border-[#1E1E1E] hover:border-[#E2B742]/70 transition-colors flex flex-col h-full overflow-hidden">
                    <Link
                      href={`/promotions/${promo.slug}`}
                      className="relative block aspect-square bg-[#050505] overflow-hidden"
                    >
                      {promo.cover_image ? (
                        <img
                          src={promo.cover_image}
                          alt={promo.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#1a1a1a]" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent pointer-events-none" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#E2B742] text-[#050505] font-display text-[10px] font-extrabold uppercase tracking-[0.2em]">
                        {TYPE_LABELS[promo.promotion_type] || "Promotion"}
                      </span>
                    </Link>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <Link href={`/promotions/${promo.slug}`} className="block">
                          <h2 className="font-display text-xl font-black uppercase tracking-tight text-white group-hover:text-[#E2B742] transition-colors leading-[1.1]">
                            {promo.title}
                          </h2>
                        </Link>
                        {promo.excerpt && (
                          <p className="text-sm font-light text-[#6B6B6B] leading-relaxed line-clamp-2">
                            {promo.excerpt}
                          </p>
                        )}
                      </div>

                      <div className="pt-4 border-t border-[#1E1E1E] flex items-center justify-between">
                        {promo.external_url ? (
                          <a
                            href={promo.external_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[2px] text-[#E2B742] hover:gap-2.5 transition-all"
                          >
                            {promo.button_text || "Listen Now"}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <Link
                            href={`/promotions/${promo.slug}`}
                            className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[2px] text-[#E2B742] hover:gap-2.5 transition-all"
                          >
                            View More
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </ScaleReveal>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>
    </>
  );
}
