import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/app/components/PageHero";
import SectionHeader from "@/app/components/SectionHeader";
import BlogCard from "@/app/components/BlogCard";
import { getBlogPosts } from "@/lib/finishMediaData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog",
  description:
    "Insights from Finish Media on the Afro-soul movement, choosing the right ambassador for your brand, and behind the scenes of our flagship events.",
};

const PER_PAGE = 9;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page || "1", 10) || 1);

  const { posts, total } = await getBlogPosts(page, PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        title="Stories from inside the industry"
        subtitle="Music, brands and the work behind the stage, written by the team doing it."
        image={posts[0]?.cover_image || "/images/finishmedia/gallery-hero.png"}
      />

      <section className="bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 space-y-10">
          <SectionHeader
            eyebrow="Latest Articles"
            title="Read, learn, then work with us"
            description="Practical insight for artists, brands and event producers."
          />

          {posts.length === 0 ? (
            <p className="text-sm text-[#6B6B6B] py-16 text-center">
              No articles published yet. Please check back soon.
            </p>
          ) : (
            <>
              {page === 1 && featured && (
                <BlogCard post={featured} featured />
              )}

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {(page === 1 ? rest : posts).map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              {Array.from({ length: totalPages }).map((_, i) => {
                const n = i + 1;
                const active = n === page;
                return (
                  <Link
                    key={n}
                    href={n === 1 ? "/blog" : `/blog?page=${n}`}
                    className={`w-10 h-10 flex items-center justify-center font-display text-sm font-bold border transition-colors ${
                      active
                        ? "bg-[#E2B742] border-[#E2B742] text-[#050505]"
                        : "bg-[#111111] border-[#1E1E1E] text-[#6B6B6B] hover:border-[#E2B742] hover:text-[#E2B742]"
                    }`}
                  >
                    {n}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#0D0D0D] border-t border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 text-center space-y-6">
          <SectionHeader
            eyebrow="Work With Us"
            title="Put this into practice"
            description="Our partnerships team turns insight into campaigns that perform."
            align="center"
          />
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/partner"
              className="inline-flex items-center gap-2 px-9 py-[15px] bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
            >
              Partner With Us
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-9 py-[15px] border border-[#1E1E1E] text-[#6B6B6B] hover:border-white hover:text-white font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

