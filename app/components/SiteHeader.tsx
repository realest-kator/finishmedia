"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import JoinUsModal from "./JoinUsModal";

const NAV_LINKS = [
  { label: "Talents", href: "/roster" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);

  if (pathname?.startsWith("/locker")) return null;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#050505] border-b border-[#1E1E1E] h-[64px]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] h-full flex items-center justify-between gap-4">
          <Link
            href="/"
            className="shrink-0 flex items-center gap-2.5 h-full"
            aria-label="Finish Media home"
          >
            <svg
              width="24"
              height="20"
              viewBox="0 0 24 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <polygon points="2,18 6,18 9,10 5,10" fill="#E2B742" />
              <polygon points="9,18 13,18 17,6 13,6" fill="#E2B742" />
              <polygon points="16,18 20,18 24,2 20,2" fill="#E2B742" />
            </svg>
            <span className="font-display text-xl font-bold uppercase tracking-[0.12em] text-white">
              Finish Media
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.18em] text-white/65">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-2 border-b-2 transition-colors ${
                    active
                      ? "text-[#E2B742] border-[#E2B742]"
                      : "border-transparent hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setJoinOpen(true)}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 border border-[#E2B742]/70 text-[#E2B742] hover:bg-[#E2B742] hover:text-[#050505] font-display text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Join Us
            </button>
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2 bg-[#E2B742] hover:bg-white text-[#050505] font-display text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              Contact Us
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden p-2 -mr-2 text-white hover:text-[#E5B842] cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-[#0a0a0a] border-t border-white/10 px-5 py-5 space-y-3 shadow-lg max-h-[calc(100vh-76px)] overflow-y-auto">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/80 hover:text-[#E5B842]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setJoinOpen(true);
                }}
                className="w-full text-center px-5 py-3 border border-[#E5B842]/70 text-[#E5B842] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                Join Us
              </button>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-5 py-3 bg-[#E5B842] text-[#0a0a0a] text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </header>

      <JoinUsModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </>
  );
}
