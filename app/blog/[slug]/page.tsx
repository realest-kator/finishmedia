import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/finishMediaData";
import type { BlogBlock } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt || "",
    openGraph: {
      images: post.cover_image ? [{ url: post.cover_image }] : [],
    },
  };
}

function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function renderBlock(block: BlogBlock, index: number) {
  if (block.type === "heading") {
    return (
      <h2
        key={index}
        className="font-display text-3xl sm:text-4xl font-black uppercase text-white mt-10 mb-3 leading-[1.1]"
      >
        {block.text}
      </h2>
    );
  }

  if (block.type === "quote") {
    return (
      <blockquote
        key={index}
        className="my-8 pl-6 border-l-2 border-[#E2B742] font-display text-2xl sm:text-3xl text-white italic leading-snug"
      >
        {block.text}
      </blockquote>
    );
  }

  if (block.type === "image" && block.url) {
    return (
      <figure key={index} className="my-8 border border-[#1E1E1E]">
        <img
          src={block.url}
          alt=""
          className="w-full object-cover"
          loading="lazy"
        />
      </figure>
    );
  }

  return (
    <p key={index} className="text-base font-light text-[#9B9B9B] leading-relaxed">
      {block.text}
    </p>
  );
}

export default async function BlogSinglePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const { posts } = await getBlogPosts(1, 4);
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <div className="bg-[#0D0D0D] border-b border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[2px] text-[#6B6B6B] hover:text-[#E2B742] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Blog
          </Link>
        </div>
      </div>

      {post.cover_image && (
        <div className="relative w-full h-[280px] sm:h-[420px] bg-[#050505] border-b border-[#1E1E1E] overflow-hidden">
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent" />
        </div>
      )}

      <article className="bg-[#050505]">
        <div className="max-w-[760px] mx-auto px-6 lg:px-[60px] py-14 sm:py-20">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 bg-[#E2B742] text-[#050505] font-display text-[10px] font-bold uppercase tracking-[0.18em]">
              {post.category}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-white leading-[0.98]">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-lg font-light text-[#9B9B9B] leading-relaxed">{post.excerpt}</p>
            )}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#6B6B6B] pt-3 border-t border-[#1E1E1E]">
              {post.published_at && (
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#E2B742]" />
                  {formatDate(post.published_at)}
                </span>
              )}
              <span className="inline-flex items-center gap-2">
                <User className="w-4 h-4 text-[#E2B742]" />
                {post.author}
              </span>
            </div>
          </div>

          <div className="mt-10 space-y-5">
            {typeof post.content === "string" ? (
              <div
                className="prose prose-invert max-w-none text-[#9B9B9B] [&_h2]:text-white [&_h3]:text-white [&_a]:text-[#E2B742] [&_img]:max-w-full"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            ) : (
              post.content.map(renderBlock)
            )}
          </div>

          <div className="mt-14 pt-8 border-t border-[#1E1E1E] flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[2px] text-[#6B6B6B] hover:text-[#E2B742] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All articles
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[3px] transition-colors"
            >
              Work With Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-[#0D0D0D] border-t border-[#1E1E1E]">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-20 space-y-8">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#E2B742]">
              Keep Reading
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group bg-[#111111] border border-[#1E1E1E] hover:border-[#E2B742]/60 transition-colors"
                >
                  <div className="aspect-[16/9] relative overflow-hidden bg-[#050505]">
                    {item.cover_image && (
                      <img
                        src={item.cover_image}
                        alt={item.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    <p className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#E2B742] mb-2">
                      {item.category}
                    </p>
                    <h3 className="font-display text-xl font-bold uppercase text-white group-hover:text-[#E2B742] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

