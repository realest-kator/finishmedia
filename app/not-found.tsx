import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-[#050505] flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full bg-[#111111] border border-[#1E1E1E] p-10 text-center space-y-5">
        <p className="font-display text-xs uppercase tracking-[0.25em] text-[#E2B742] font-bold">
          404
        </p>
        <h1 className="font-display text-4xl font-black uppercase text-white">
          Page Not Found
        </h1>
        <p className="text-sm font-light text-[#6B6B6B] leading-relaxed">
          The page you are looking for may have moved or does not exist.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3 bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[2px] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/roster"
            className="px-6 py-3 border border-[#1E1E1E] font-display text-xs font-bold uppercase tracking-[2px] text-white hover:border-[#E2B742] hover:text-[#E2B742] transition-colors"
          >
            View Roster
          </Link>
        </div>
      </div>
    </div>
  );
}
