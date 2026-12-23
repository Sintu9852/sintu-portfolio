"use client";

import React from "react";
import { BrushPaintedText } from "./BrushText";

const PROCESS_STEPS = [
  {
    index: "01",
    title: "PROBLEM IDENTIFICATION",
    example: "BahiBond",
    detail:
      "Mapped real shopkeeper udhaar workflows where paper notebooks cause disputed balances and lost receipts.",
  },
  {
    index: "02",
    title: "ARCHITECTURE",
    example: "BahiBond & BRAHM X",
    detail:
      "Structured domain-separated Express APIs (PostgreSQL + Prisma) and modular FastAPI intent-routing cores.",
  },
  {
    index: "03",
    title: "IMPLEMENTATION",
    example: "DhanRaksha & BahiBond",
    detail:
      "Built Zod-validated multi-role web routes, immutable REVERSAL ledger entries, and idempotent billing handlers.",
  },
  {
    index: "04",
    title: "TESTING & VERIFICATION",
    example: "Backend & UI Suites",
    detail:
      "Verified API behavior with Node test runners, TypeScript typechecks, and FastAPI Pytest suites.",
  },
];

export function BehindTheBuildSection() {
  return (
    <section className="paper-grain border-b border-[#DCD6CA] py-14 sm:py-18">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="font-hand text-xl text-[#8B121C] -rotate-1 mb-3.5 sm:mb-4">
              how i approach engineering
            </p>
            <BrushPaintedText
              as="h2"
              text="BEHIND THE BUILD"
              triggerOnView
              duration={0.9}
              className="font-display text-[44px] sm:text-[60px] md:text-[72px] leading-[0.92] text-[#1A1918]"
            />
          </div>
          <span className="font-mono-label text-[10px] text-[#6E6A63]">
            PROBLEM → ARCHITECTURE → CODE → TESTS
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.index}
              className="rounded-[6px] border border-[#DCD6CA] bg-[#FAF8F3] p-5 flex flex-col justify-between transition-colors hover:border-[#8B121C]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#DCD6CA] pb-2 mb-3">
                  <span className="font-mono-label text-[10px] font-semibold text-[#8B121C]">
                    {step.index}
                  </span>
                  <span className="font-hand text-base text-[#6E6A63]">
                    {step.example}
                  </span>
                </div>
                <h3 className="font-mono-label text-[11px] font-semibold text-[#1A1918] mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#6E6A63]">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
