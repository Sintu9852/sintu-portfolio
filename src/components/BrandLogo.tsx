import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export function BrandLogo({ variant = "light" }: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <a
      href="#top"
      aria-label="Sintu Kumar — Home"
      className="inline-flex items-center gap-2.5 group shrink-0 focus:outline-none"
    >
      <span
        className={`inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
          isDark ? "rounded-full bg-[#F3EFE6] px-2.5 py-1.5 shadow-sm" : ""
        }`}
      >
        <img
          src="/signature-fold-icon.png"
          alt="The Signature Fold S logo"
          className="h-10 w-auto object-contain"
        />
      </span>
      <span className="flex flex-col items-center leading-none">
        <span
          className={`font-brand-serif text-[20px] sm:text-[22px] font-bold tracking-[0.06em] transition-colors ${
            isDark
              ? "text-[#FAF8F3] group-hover:text-[#FAF8F3]/85"
              : "text-[#7A1019] group-hover:text-[#1A1918]"
          }`}
        >
          SINTU.
        </span>
        <span className="mt-0.5 flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`h-[1px] w-3 ${isDark ? "bg-[#FAF8F3]/65" : "bg-[#7A1019]/75"}`}
          />
          <span
            className={`text-[6.5px] sm:text-[7px] font-semibold tracking-[0.2em] ${
              isDark ? "text-[#FAF8F3]/85" : "text-[#7A1019]"
            }`}
          >
            SOFTWARE DEVELOPER
          </span>
          <span
            aria-hidden="true"
            className={`h-[1px] w-3 ${isDark ? "bg-[#FAF8F3]/65" : "bg-[#7A1019]/75"}`}
          />
        </span>
      </span>
    </a>
  );
}
