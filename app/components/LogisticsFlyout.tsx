"use client";

import React, { useState } from "react";
import { X, Truck, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";
import { brand } from "@/lib/brand";

interface LogisticsFlyoutProps {
  open: boolean;
  onClose: () => void;
}

export default function LogisticsFlyout({ open, onClose }: LogisticsFlyoutProps) {
  if (!open) return null;

  const whatsapp = brand.logistics?.whatsapp || "";
  const whatsappLink = whatsapp
    ? `https://wa.me/${whatsapp}`
    : "#";

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-[#1a1a1a]/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-[#0D0D0D] border-l border-[#1E1E1E] shadow-2xl overflow-y-auto">
        <div className="sticky top-0 bg-[#050505] border-b border-[#1E1E1E] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Truck className="w-5 h-5 text-[#E2B742]" />
            <span className="font-display text-lg font-black uppercase tracking-wider">
              Finish Logistics
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1 text-[#6B6B6B] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#E2B742]">
              Sub-brand of Finish Media
            </p>
            <h2 className="font-display text-2xl font-black uppercase text-white">
              Freight · Haulage · Supply Chain
            </h2>
            <p className="text-sm font-light text-[#6B6B6B] leading-relaxed">
              Finish Logistics provides dedicated freight, haulage, and supply-chain
              support for the entertainment and events industry, from equipment
              transport to full tour logistics.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[2px] text-white">
              Contact Us
            </h3>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 bg-[#111111] border border-[#1E1E1E] hover:border-[#E2B742] transition-colors group"
            >
              <Phone className="w-5 h-5 text-[#E2B742]" />
              <div>
                <p className="text-xs text-[#6B6B6B]">WhatsApp</p>
                <p className="text-sm font-medium text-white group-hover:text-[#E2B742]">
                  {brand.logistics.whatsappDisplay}
                </p>
              </div>
            </a>
            <a
              href={`mailto:${brand.logistics.email}`}
              className="flex items-center gap-3 p-4 bg-[#111111] border border-[#1E1E1E] hover:border-[#E2B742] transition-colors group"
            >
              <Mail className="w-5 h-5 text-[#E2B742]" />
              <div>
                <p className="text-xs text-[#6B6B6B]">Email</p>
                <p className="text-sm font-medium text-white group-hover:text-[#E2B742]">
                  {brand.logistics.email}
                </p>
              </div>
            </a>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[2px] text-white">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              {brand.logistics?.instagram && (
                <a
                  href={brand.logistics.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border border-[#1E1E1E] hover:border-[#E2B742] hover:text-[#E2B742] text-[#6B6B6B] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {brand.logistics?.facebook && (
                <a
                  href={brand.logistics.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border border-[#1E1E1E] hover:border-[#E2B742] hover:text-[#E2B742] text-[#6B6B6B] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {brand.logistics?.twitter && (
                <a
                  href={brand.logistics.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border border-[#1E1E1E] hover:border-[#E2B742] hover:text-[#E2B742] text-[#6B6B6B] transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
