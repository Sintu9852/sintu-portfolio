"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { BrushPaintedText } from "./BrushText";

export function JourneySection() {
  const [openId, setOpenId] = useState<string | null>(PORTFOLIO_DATA.journey[0].id);

  const toggleRow = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="journey"
      className="paper-grain border-b border-[#DCD6CA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-8 sm:mb-10">
          <p className="font-hand text-xl text-[#8B121C] -rotate-1 mb-3.5 sm:mb-4">
            02 / journey
          </p>
          <BrushPaintedText
            as="h2"
            text="BUILT, SHIPPED, REPEATED"
            triggerOnView
            duration={0.95}
            className="font-display text-[46px] sm:text-[66px] md:text-[80px] leading-[0.92] text-[#1A1918]"
          />
        </div>

        {/* Hairline-divided Expandable Timeline */}
        <div className="border-t border-[#DCD6CA]">
          {PORTFOLIO_DATA.journey.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-[#DCD6CA]">
                <button
                  type="button"
                  onClick={() => toggleRow(item.id)}
                  aria-expanded={isOpen}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group cursor-pointer focus:outline-none"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 flex-1 items-baseline">
                    <div className="sm:col-span-3 flex items-center gap-2.5">
                      <span className="font-mono-label text-[10px] text-[#8B121C] font-semibold">
                        {item.index}
                      </span>
                      <span className="font-mono-label text-[10.5px] text-[#6E6A63] group-hover:text-[#8B121C] transition-colors">
                        {item.label}
                      </span>
                    </div>
                    <div className="sm:col-span-5">
                      <span className="text-base sm:text-lg font-semibold text-[#1A1918] group-hover:text-[#8B121C] transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <span className="sm:col-span-4 font-mono-label text-[10px] sm:text-[11px] text-[#6E6A63] sm:text-right">
                      {item.organization}
                    </span>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCD6CA] bg-[#FAF8F3] text-[#1A1918] group-hover:border-[#8B121C] group-hover:text-[#8B121C] transition-colors">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 sm:pl-[25%] pr-4 space-y-3">
                        <p className="font-mono-label text-[10px] text-[#8B121C]">
                          {item.location}
                        </p>
                        <ul className="space-y-1.5 text-sm text-[#6E6A63] list-disc pl-4">
                          {item.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#DCD6CA] bg-[#FAF8F3] px-2.5 py-0.5 font-mono-label text-[10px] text-[#1A1918]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
