"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PaintbrushSprite } from "./BrushText";

interface PaintingStatusPillProps {
  step: number;
  totalSteps: number;
  isLive: boolean;
  onReplay?: () => void;
}

export function PaintingStatusPill({
  step,
  totalSteps,
  isLive,
  onReplay,
}: PaintingStatusPillProps) {
  return (
    <motion.div
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.15, duration: 0.45 }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40"
    >
      <div className="flex items-center gap-2.5 rounded-full border border-[#DCD6CA] bg-[#FAF8F3]/95 backdrop-blur-sm px-3.5 py-1.5 shadow-[0_6px_24px_rgba(26,25,24,0.12)]">
        {/* Animated brush indicator */}
        <motion.div
          className="flex items-center"
          animate={
            isLive
              ? { rotate: 0 }
              : { rotate: [-12, 14, -10, 12] }
          }
          transition={
            isLive
              ? { duration: 0.2 }
              : { repeat: Infinity, duration: 0.55, ease: "easeInOut" }
          }
        >
          <PaintbrushSprite className="w-3.5 h-3.5" color="#8B121C" />
        </motion.div>

        <span className="font-mono-label text-[10px] sm:text-[11px] text-[#6E6A63] whitespace-nowrap">
          {isLive
            ? `canvas ready · ${totalSteps}/${totalSteps}`
            : `8 brushes painting · ${step}/${totalSteps}`}
        </span>

        <span className="h-3 w-px bg-[#DCD6CA]" aria-hidden="true" />

        <AnimatePresence mode="wait">
          {isLive ? (
            <motion.button
              key="live"
              type="button"
              onClick={onReplay}
              title="Replay painting sequence"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1918] px-2.5 py-0.5 font-mono-label text-[10px] font-medium text-[#FAF8F3] hover:bg-[#8B121C] transition-colors cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              LIVE
            </motion.button>
          ) : (
            <motion.span
              key="painting"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#8B121C] px-2.5 py-0.5 font-mono-label text-[10px] font-medium text-[#FAF8F3]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FAF8F3] animate-pulse" />
              PAINTING
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
