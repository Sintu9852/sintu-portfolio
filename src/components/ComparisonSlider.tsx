"use client";

import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { BrushPaintedText } from "./BrushText";

export function ComparisonSlider() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, Math.round(pct))));
  };

  return (
    <section className="paper-grain border-b border-[#DCD6CA] py-14 sm:py-20">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="font-hand text-xl text-[#8B121C] -rotate-1 mb-3.5 sm:mb-4">
              under the hood
            </p>
            <BrushPaintedText
              as="h2"
              text="FROM CONCEPT TO IMPLEMENTATION"
              triggerOnView
              duration={0.95}
              className="font-display text-[40px] sm:text-[58px] md:text-[72px] leading-[0.92] text-[#1A1918]"
            />
            <p className="mt-2.5 max-w-xl text-xs sm:text-sm text-[#6E6A63]">
              Comparing the early BahiBond khata wireframe concept against the
              implemented digital ledger interface—customer receivables,
              billing receipts, and authenticated API workflows.
            </p>
          </div>
          <p className="font-hand text-xl text-[#6E6A63] rotate-1 shrink-0">
            drag slider to compare
          </p>
        </div>

        {/* Interactive Split-Screen Container */}
        <div
          ref={containerRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          role="slider"
          tabIndex={0}
          aria-label="Compare wireframe sketch to live BahiBond UI"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={position}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 4));
            if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 4));
          }}
          className="relative h-[360px] sm:h-[430px] w-full select-none overflow-hidden rounded-[6px] border border-[#DCD6CA] bg-[#FAF8F3] shadow-[0_10px_28px_rgba(26,25,24,0.08)] touch-pan-y cursor-ew-resize"
        >
          {/* RIGHT / UNDERNEATH LAYER: LIVE BAHIBOND CONSOLE UI */}
          <div className="absolute inset-0 bg-[#FAF8F3] p-5 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-[#DCD6CA] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full bg-[#8B121C]" />
                <span className="font-mono-label text-[11px] font-semibold text-[#1A1918]">
                  BAHIBOND · PRODUCT INTERFACE PREVIEW
                </span>
              </div>
              <span className="rounded-full bg-[#8B121C] px-2.5 py-0.5 font-mono-label text-[9px] text-[#FAF8F3]">
                IN DEVELOPMENT
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-4">
              <div className="rounded border border-[#DCD6CA] bg-[#F3EFE6] p-4">
                <span className="font-mono-label text-[10px] text-[#6E6A63]">
                  CUSTOMER KHATA
                </span>
                <p className="mt-2 font-display text-3xl text-[#1A1918]">
                  DIGITAL LEDGER
                </p>
                <p className="mt-1 text-xs text-[#6E6A63]">
                  Real-time udhaar entries, customer profiles &amp; balances.
                </p>
              </div>
              <div className="rounded border border-[#DCD6CA] bg-[#F3EFE6] p-4">
                <span className="font-mono-label text-[10px] text-[#6E6A63]">
                  BILLING &amp; RECEIPTS
                </span>
                <p className="mt-2 font-display text-3xl text-[#8B121C]">
                  INSTANT LOGS
                </p>
                <p className="mt-1 text-xs text-[#6E6A63]">
                  Structured transaction history &amp; digital receipts.
                </p>
              </div>
              <div className="rounded border border-[#DCD6CA] bg-[#F3EFE6] p-4">
                <span className="font-mono-label text-[10px] text-[#6E6A63]">
                  API SECURITY
                </span>
                <p className="mt-2 font-display text-3xl text-[#1A1918]">
                  JWT + ZOD
                </p>
                <p className="mt-1 text-xs text-[#6E6A63]">
                  Authenticated REST routes with schema validation.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#DCD6CA] pt-3 font-mono-label text-[10px] text-[#6E6A63]">
              <span>STACK: REACT NATIVE · EXPRESS.JS · POSTGRESQL</span>
              <span className="text-[#8B121C]">IN DEVELOPMENT</span>
            </div>
          </div>

          {/* LEFT / TOP CLIPPED LAYER: WIREFRAME SKETCH */}
          <div
            className="absolute inset-0 bg-[#EFECE3] p-5 sm:p-8 flex flex-col justify-between"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <div className="flex items-center justify-between border-b border-dashed border-[#6E6A63]/50 pb-3">
              <span className="font-mono-label text-[11px] text-[#6E6A63]">
                [ WIREFRAME SKETCH · NOTEBOOK DRAFT ]
              </span>
              <span className="rounded-full border border-dashed border-[#6E6A63] px-2.5 py-0.5 font-mono-label text-[9px] text-[#6E6A63]">
                SKETCH
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-4">
              {["01. KHATA LIST", "02. BILLING", "03. AUTH FLOW"].map((box) => (
                <div
                  key={box}
                  className="rounded border-2 border-dashed border-[#6E6A63]/55 bg-[#F3EFE6]/80 p-4"
                >
                  <span className="font-mono-label text-[10px] text-[#6E6A63]">
                    {box}
                  </span>
                  <div className="mt-3 h-3 w-3/4 border border-dashed border-[#6E6A63]/50" />
                  <div className="mt-2 h-2 w-full border border-dashed border-[#6E6A63]/40" />
                  <div className="mt-1.5 h-2 w-2/3 border border-dashed border-[#6E6A63]/40" />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-dashed border-[#6E6A63]/50 pt-3 font-mono-label text-[10px] text-[#6E6A63]">
              <span>DRAFT: SHOPKEEPER ↔ CUSTOMER FLOW</span>
              <span>STEP 01</span>
            </div>
          </div>

          {/* Vertical Divider + Drag Handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-[#8B121C]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FAF8F3] bg-[#8B121C] text-[#FAF8F3] shadow-lg">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
