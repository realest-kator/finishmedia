"use client";

import React, { useState } from "react";
import Image from "next/image";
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
            className="shrink-0 flex items-center h-full"
            aria-label="Finish Media home"
          >
            <Image
              src="/images/finishmedia/logo-header.png"
              alt="Finish Media"
              width={160}
              height={35}
              priority
              className="h-[35px] w-auto object-contain"
            />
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
              className="md:hidden p-2 -mr-2 text-white hover:text-[#E2B742] cursor-pointer"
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
                className="block py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/80 hover:text-[#E2B742]"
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
                className="w-full text-center px-5 py-3 border border-[#E2B742]/70 text-[#E2B742] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                Join Us
              </button>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-5 py-3 bg-[#E2B742] text-[#050505] text-xs font-semibold uppercase tracking-[0.16em]"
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
