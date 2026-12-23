"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { BrushPaintedText, PaintbrushSprite } from "./BrushText";

function PolaroidPortrait({ isPainted }: { isPainted: boolean }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, rotate: -2.4 } : { opacity: 0, y: 18, rotate: -4 }}
      animate={{ opacity: 1, y: 0, rotate: -2.4 }}
      transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-[235px] sm:w-[265px] md:w-[285px] select-none"
    >
      {/* Top-left & top-right diagonal masking tapes (subtle natural angle variation) */}
      <div
        aria-hidden="true"
        className="masking-tape absolute -top-2.5 -left-5 z-20 h-6 w-16 -rotate-[39deg] rounded-[2px]"
      />
      <div
        aria-hidden="true"
        className="masking-tape absolute -top-2 -right-4 z-20 h-6 w-[62px] rotate-[34deg] rounded-[2px]"
      />

      {/* Handwritten margin annotation + hand-drawn arrow pointing to portrait */}
      <div
        aria-hidden="true"
        className="hidden sm:flex items-center gap-1 absolute -top-8 -right-14 z-20 -rotate-3 text-[#8B121C]"
      >
        <svg viewBox="0 0 38 24" fill="none" className="w-7 h-5 -scale-x-100 rotate-12">
          <path
            d="M3 19C12 10 22 6 34 8M34 8L28 3M34 8L29 13"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-hand text-[19px] leading-none">
          made with curiosity
        </span>
      </div>

      {/* Polaroid card frame */}
      <div className="relative rounded-[3px] border border-[#DCD6CA] bg-[#FAF8F3] p-3 pb-7 shadow-[0_18px_36px_rgba(26,25,24,0.16),0_2px_6px_rgba(26,25,24,0.08)]">
        <div className="relative aspect-[4/4.4] w-full overflow-hidden border border-[#DCD6CA] bg-[#EDE8DC]">
          {/* Base Layer: Pencil Sketch of Sintu Kumar */}
          <img
            src="/sintu-portrait-sketch.png"
            alt="Sintu Kumar pencil sketch"
            className="h-full w-full object-cover object-top"
          />

          {/* Top Layer: Full Color Photo Reveal */}
          <motion.div
            className="absolute inset-0"
            initial={
              prefersReduced
                ? { clipPath: "inset(0 0% 0 0)" }
                : { clipPath: "inset(0 100% 0 0)" }
            }
            animate={
              isPainted || prefersReduced
                ? { clipPath: "inset(0 0% 0 0)" }
                : { clipPath: "inset(0 100% 0 0)" }
            }
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/sintu-portrait.jpg"
              alt="Sintu Kumar"
              className="h-full w-full object-cover object-top"
            />
          </motion.div>

          {/* Moving brush on portrait sweep */}
          {!isPainted && !prefersReduced && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 z-20"
              initial={{ left: "0%", opacity: 0 }}
              animate={{ left: ["0%", "95%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.05, delay: 0.45, ease: "easeInOut" }}
            >
              <PaintbrushSprite className="w-6 h-6" color="#8B121C" />
            </motion.div>
          )}
        </div>

        {/* Polaroid Caption */}
        <div className="mt-2.5 flex items-center justify-between px-0.5">
          <span className="font-mono-label text-[10px] text-[#6E6A63]">
            SINTU KUMAR
          </span>
          <span className="font-mono-label text-[10px] text-[#8B121C]">
            GEC KISHANGANJ
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function HeroSection({
  isPortraitPainted,
  onHeroDone,
}: {
  isPortraitPainted: boolean;
  onHeroDone: () => void;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="paper-grain relative border-b border-[#DCD6CA] pt-7 pb-14 sm:pt-10 sm:pb-16"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Oversized Painted PORTFOLIO Headline */}
        <div className="mb-12 sm:mb-16 md:mb-20 pt-2 flex justify-center text-center overflow-visible">
          <BrushPaintedText
            as="h1"
            text="PORTFOLIO"
            delay={0.15}
            duration={1.0}
            charClassName="mx-[0.03em] sm:mx-[0.055em] md:mx-[0.065em]"
            className="font-display text-[64px] leading-[0.86] sm:text-[118px] md:text-[154px] lg:text-[180px] scale-y-[1.35] origin-top text-[#8B121C] select-none"
          />
        </div>

        {/* 3-Column Editorial Hero Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Introduction, Headline, Description, CTAs */}
          <div className="lg:col-span-5 space-y-3.5">
            <p className="font-mono-label text-[11px] font-medium text-[#8B121C]">
              {PORTFOLIO_DATA.roleEyebrow}
            </p>

            <div>
              <p className="text-sm font-medium text-[#6E6A63] mb-1">
                {PORTFOLIO_DATA.greeting}
              </p>
              <BrushPaintedText
                as="h2"
                text={PORTFOLIO_DATA.heroName}
                delay={0.8}
                duration={0.65}
                onComplete={onHeroDone}
                className="font-display text-[50px] sm:text-[66px] leading-[0.9] text-[#1A1918]"
              />
            </div>

            <p className="text-base sm:text-lg font-semibold text-[#1A1918] leading-snug">
              {PORTFOLIO_DATA.headline}
            </p>

            <p className="font-hand text-xl text-[#8B121C] -rotate-1 leading-snug">
              {PORTFOLIO_DATA.personalStatement}
            </p>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.45 }}
              className="max-w-md text-sm leading-relaxed text-[#6E6A63]"
            >
              {PORTFOLIO_DATA.description}
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.45 }}
              className="pt-2 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#8B121C] pl-5 pr-2 py-2 font-mono-label text-[11px] font-medium text-[#FAF8F3] hover:bg-[#6E0D16] transition-colors"
              >
                <span>EXPLORE MY WORK</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF8F3] text-[#8B121C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-[#DCD6CA] bg-[#FAF8F3] px-4 py-2.5 font-mono-label text-[11px] text-[#1A1918] hover:border-[#8B121C] hover:text-[#8B121C] transition-colors"
              >
                GET IN TOUCH
              </a>
            </motion.div>
          </div>

          {/* Center: Polaroid Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <PolaroidPortrait isPainted={isPortraitPainted} />
          </div>

          {/* Right Column: 3 Compact Circular Stat Badges */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col items-center justify-center gap-4 sm:gap-5">
            {PORTFOLIO_DATA.stats.map((stat, idx) => (
              <motion.div
                key={`${stat.value}-${stat.label}`}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.86 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + idx * 0.12, duration: 0.4 }}
                className="relative flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full border border-[#DCD6CA] bg-[#FAF8F3] text-center shadow-sm"
              >
                {/* Imperfect pencil-style ring around the middle stat */}
                {idx === 1 && (
                  <svg
                    viewBox="0 0 100 100"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 h-[calc(100%+12px)] w-[calc(100%+12px)] text-[#8B121C]/55"
                  >
                    <path
                      d="M52 4C77 3 96 22 95 49C94 77 76 96 49 95C21 94 4 74 5 48C6 21 26 5 54 6"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
                <span className="font-display text-xl sm:text-2xl leading-none text-[#8B121C]">
                  {stat.value}
                </span>
                <span className="mt-1 font-mono-label text-[8px] sm:text-[9px] text-[#6E6A63]">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
