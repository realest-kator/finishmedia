"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, Instagram, Youtube, Twitter } from "lucide-react";
import { brand } from "@/lib/brand";

export default function SiteFooter() {
  const pathname = usePathname();

  if (pathname?.startsWith("/locker")) return null;

  return (
    <footer className="bg-[#050505] border-t border-[#1E1E1E] text-white w-full">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-14">
        {/* Top Band: Contacts | Centered Brand | Socials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left: Contacts */}
          <div className="space-y-3 text-xs">
            <a
              href={`mailto:${brand.email}`}
              className="flex items-center gap-2.5 text-[#6B6B6B] hover:text-white transition-colors break-all"
            >
              <Mail className="w-3.5 h-3.5 text-[#E2B742] shrink-0" />
              <span>{brand.email}</span>
            </a>
            {brand.phone && (
              <a
                href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2.5 text-[#6B6B6B] hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#E2B742] shrink-0" />
                <span>{brand.phone}</span>
              </a>
            )}
          </div>

          {/* Center: Logo */}
          <div className="flex md:justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="Finish Media home"
            >
              <svg
                viewBox="0 0 80 80"
                width="26"
                height="26"
                aria-hidden="true"
              >
                <rect x="16" y="48" width="10" height="26" fill="#E2B742" />
                <rect x="34" y="36" width="10" height="38" fill="#E2B742" />
                <rect x="52" y="24" width="10" height="50" fill="#E2B742" />
              </svg>
              <span className="font-display text-2xl font-black uppercase tracking-[0.08em] text-white">
                {brand.name}
                <span className="text-[#E2B742]">.</span>
              </span>
            </Link>
          </div>

          {/* Right: Socials */}
          <div className="flex md:justify-end items-center gap-2.5">
            {brand.social.instagram && (
              <a
                href={brand.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center border border-[#1E1E1E] text-[#6B6B6B] hover:border-[#E2B742] hover:text-[#E2B742] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
            {brand.social.twitter && (
              <a
                href={brand.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="w-9 h-9 flex items-center justify-center border border-[#1E1E1E] text-[#6B6B6B] hover:border-[#E2B742] hover:text-[#E2B742] transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            )}
            {brand.social.youtube && (
              <a
                href={brand.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 flex items-center justify-center border border-[#1E1E1E] text-[#6B6B6B] hover:border-[#E2B742] hover:text-[#E2B742] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-[#1E1E1E]" />

        {/* Bottom Band */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6B6B]">
          <p>
            Copyright &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 font-display uppercase tracking-[0.15em] text-[11px] font-bold">
            <Link href="/roster" className="hover:text-[#E2B742] transition-colors">
              Talents
            </Link>
            <Link href="/events" className="hover:text-[#E2B742] transition-colors">
              Events
            </Link>
            <Link href="/partner" className="hover:text-[#E2B742] transition-colors">
              Partner
            </Link>
            <Link href="/faq" className="hover:text-[#E2B742] transition-colors">
              FAQ
            </Link>
            <Link href="/contact" className="hover:text-[#E2B742] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
