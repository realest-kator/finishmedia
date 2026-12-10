import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/types";

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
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

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <article
      className={`group bg-[#111111] border border-[#1E1E1E] hover:border-[#E2B742]/60 transition-colors ${
        featured ? "lg:grid lg:grid-cols-2" : "flex flex-col h-full"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#050505] ${
          featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[320px]" : "aspect-[16/9]"
        }`}
      >
        {post.cover_image && (
          <img
            src={post.cover_image}
            alt={post.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
          />
        )}
        <span className="absolute top-4 left-4 px-3 py-1 bg-[#E2B742] text-[#050505] font-display text-[10px] font-bold uppercase tracking-[0.18em]">
          {post.category}
        </span>
      </div>

      <div className={`p-6 flex flex-col ${featured ? "justify-center" : "flex-1"}`}>
        <div className="flex items-center gap-3 text-xs text-[#6B6B6B] mb-3">
          {post.published_at && <span>{formatDate(post.published_at)}</span>}
          <span className="text-[#E2B742]">/</span>
          <span>{post.author}</span>
        </div>
        <h3
          className={`font-display font-black uppercase tracking-wide text-white group-hover:text-[#E2B742] transition-colors ${
            featured ? "text-3xl sm:text-4xl" : "text-2xl"
          }`}
        >
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        {post.excerpt && (
          <p className="text-sm font-light text-[#6B6B6B] leading-relaxed mt-3">
            {post.excerpt}
          </p>
        )}
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 mt-5 font-display text-xs font-bold uppercase tracking-[2px] text-[#E2B742] hover:gap-3 transition-all"
        >
          Read Article
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
