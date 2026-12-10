import React from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  variant?: "dark" | "light";
  className?: string;
}

export default function SectionHeader({
  title,
  description,
  align = "left",
  variant = "dark",
  className = "",
}: SectionHeaderProps) {
  const alignCls = align === "center" ? "text-center mx-auto" : "";
  const isLight = variant === "light";

  return (
    <div
      className={`border-b pb-6 ${
        isLight ? "border-[#E2DFD7]" : "border-[#1E1E1E]"
      } ${align === "center" ? "max-w-2xl" : ""} ${alignCls} ${className}`}
    >
      <h2
        className={`font-display text-4xl sm:text-5xl lg:text-[4rem] font-bold uppercase tracking-[-0.5px] leading-none ${
          isLight ? "text-[#0A0A0A]" : "text-white"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-sm sm:text-base font-light leading-relaxed mt-3 max-w-2xl ${
            isLight ? "text-[#555552]" : "text-[#6B6B6B]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
