"use client";

import Link from "next/link";
import { brand } from "@/lib/brand";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[70vh] bg-[#050505] flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full bg-[#111111] border border-[#1E1E1E] p-10 text-center space-y-5">
        <p className="font-display text-xs uppercase tracking-[0.25em] text-[#E2B742] font-bold">
          Something went wrong
        </p>
        <h1 className="font-display text-3xl font-black uppercase text-white">
          We hit an unexpected snag
        </h1>
        <p className="text-sm font-light text-[#6B6B6B] leading-relaxed">
          Please try again, or reach out to{" "}
          <a
            href={`mailto:${brand.email}`}
            className="text-[#E2B742] underline underline-offset-4"
          >
            {brand.email}
          </a>{" "}
          if the issue persists.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={reset}
            className="px-6 py-3 bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[2px] transition-colors cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-6 py-3 border border-[#1E1E1E] font-display text-xs font-bold uppercase tracking-[2px] text-white hover:border-[#E2B742] hover:text-[#E2B742] transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
