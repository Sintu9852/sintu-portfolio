"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function PaintbrushSprite({
  className = "w-4 h-4",
  color = "#8B121C",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18.37 2.63a2.12 2.12 0 0 1 3 3L12.5 14.5l-4-4 8.87-7.87Z"
        fill={color}
        stroke="#1A1918"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 10.5c-2.2 0-3.5 1.5-3.9 3.2-.3 1.3-.9 2.3-2.1 2.8 1.6 1.2 4.2 1.5 6 .3 1.6-1.1 2-3.2 1.5-4.8l-1.5-1.5Z"
        fill="#FAF8F3"
        stroke="#1A1918"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BrushPaintedTextProps {
  text: string;
  className?: string;
  charClassName?: string;
  brushColor?: string;
  delay?: number;
  duration?: number;
  onComplete?: () => void;
  triggerOnView?: boolean;
  as?: "h1" | "h2" | "h3" | "span";
}

/**
 * Progressively reveals display text letter-by-letter while animated
 * micro-paintbrushes sweep across the leading edge of the reveal.
 */
export function BrushPaintedText({
  text,
  className = "",
  charClassName = "",
  brushColor = "#8B121C",
  delay = 0,
  duration = 1.15,
  onComplete,
  triggerOnView = false,
  as: Tag = "h2",
}: BrushPaintedTextProps) {
  const prefersReduced = useReducedMotion();
  const [started, setStarted] = useState(!triggerOnView);
  const [finished, setFinished] = useState(Boolean(prefersReduced));
  const [revealedCount, setRevealedCount] = useState(
    prefersReduced ? text.length : 0
  );

  useEffect(() => {
    if (prefersReduced) {
      const doneTimer = window.setTimeout(() => {
        onComplete?.();
      }, 0);
      return () => window.clearTimeout(doneTimer);
    }
    if (!started) return;

    let rafId = 0;
    const totalChars = text.length;
    const startTimeout = window.setTimeout(() => {
      const startTime = performance.now();
      const totalMs = Math.max(duration * 1000, 350);

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / totalMs, 1);
        const eased = 1 - Math.pow(1 - progress, 2.1);
        const nextCount = Math.round(eased * totalChars);
        setRevealedCount(nextCount);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setFinished(true);
          onComplete?.();
        }
      };

      rafId = requestAnimationFrame(tick);
    }, delay * 1000);

    return () => {
      window.clearTimeout(startTimeout);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [started, text, delay, duration, prefersReduced, onComplete]);

  const effectiveRevealed = prefersReduced ? text.length : revealedCount;
  const effectiveFinished = prefersReduced ? true : finished;
  const progressRatio = text.length > 0 ? effectiveRevealed / text.length : 1;

  return (
    <Tag className={`relative inline-block ${className}`}>
      {triggerOnView && !started && (
        <motion.span
          className="absolute inset-0 pointer-events-none"
          onViewportEnter={() => setStarted(true)}
          viewport={{ once: true, amount: 0.25 }}
        />
      )}
      <span className="relative inline-block">
        {(() => {
          let globalIdx = 0;
          const tokens = text.split(" ");
          return tokens.map((word, wordIdx) => {
            const wordChars = word.split("");
            const wordNode = (
              <span
                key={`w-${wordIdx}`}
                className="inline-block whitespace-nowrap"
              >
                {wordChars.map((char) => {
                  const idx = globalIdx++;
                  const isVisible = idx < effectiveRevealed;
                  return (
                    <span
                      key={`${char}-${idx}`}
                      className={`inline-block ${charClassName}`}
                      style={{
                        opacity: isVisible ? 1 : 0.06,
                        transform: isVisible ? "translateY(0)" : "translateY(3px)",
                        transition: "opacity 90ms ease-out, transform 120ms ease-out",
                      }}
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
            );

            if (wordIdx < tokens.length - 1) {
              globalIdx++;
              return (
                <React.Fragment key={`wg-${wordIdx}`}>
                  {wordNode}
                  {" "}
                </React.Fragment>
              );
            }
            return wordNode;
          });
        })()}

        {/* Animated micro-paintbrushes at the leading painting edge */}
        {!effectiveFinished && started && !prefersReduced && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 z-20 flex items-center gap-0.5"
            style={{
              left: `${Math.min(progressRatio * 100, 96)}%`,
            }}
            animate={{
              y: [-6, 5, -4, 3],
              rotate: [-16, 12, -10, 8],
            }}
            transition={{
              repeat: Infinity,
              duration: 0.45,
              ease: "easeInOut",
            }}
          >
            <PaintbrushSprite className="w-5 h-5 md:w-6 md:h-6 drop-shadow-sm" color={brushColor} />
            <PaintbrushSprite className="w-3.5 h-3.5 -ml-2 mt-3 opacity-85" color={brushColor} />
          </motion.span>
        )}
      </span>
    </Tag>
  );
}

/**
 * Wide burgundy brush-stroke sweep that paints the background of
 * 01 / SELECTED PROJECTS when scrolled into view.
 */
export function BrushSectionSweep({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-[#8B121C] origin-left"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Subtle organic brush bristle edge */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 w-10 bg-gradient-to-r from-[#8B121C] via-[#8B121C]/70 to-transparent"
        initial={prefersReduced ? { left: "100%", opacity: 0 } : { left: "-2%", opacity: 1 }}
        whileInView={{ left: "100%", opacity: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
