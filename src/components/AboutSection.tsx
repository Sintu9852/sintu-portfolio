"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { BrushPaintedText } from "./BrushText";

export function AboutSection() {
  return (
    <section
      id="about"
      className="paper-grain border-b border-[#DCD6CA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-3.5 sm:mb-4">
            <p className="font-hand text-xl text-[#8B121C] -rotate-1">
              {PORTFOLIO_DATA.about.eyebrow}
            </p>
            <span className="font-hand text-lg text-[#6E6A63] rotate-1">
              — a little about my work
            </span>
          </div>
          <div className="relative inline-block">
            <BrushPaintedText
              as="h2"
              text={PORTFOLIO_DATA.about.heading}
              triggerOnView
              duration={0.9}
              className="font-display text-[44px] sm:text-[62px] md:text-[74px] leading-[0.92] text-[#1A1918]"
            />
            {/* Hand-drawn burgundy editorial underline */}
            <svg
              viewBox="0 0 260 14"
              fill="none"
              aria-hidden="true"
              className="mt-1 h-3 w-44 sm:w-56 text-[#8B121C]"
            >
              <path
                d="M2 9.5C58 4.2 174 2.5 258 8.2"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Concise Engineering Intro */}
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-[15.5px] leading-relaxed text-[#1A1918]/90">
            {PORTFOLIO_DATA.about.paragraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Right: Thin-line Editorial Facts */}
          <div className="lg:col-span-5 border-t border-[#DCD6CA]">
            {PORTFOLIO_DATA.about.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between gap-4 border-b border-[#DCD6CA] py-4"
              >
                <span className="font-mono-label text-[10px] text-[#6E6A63]">
                  {fact.label}
                </span>
                <span className="text-sm font-semibold text-[#1A1918] text-right">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
