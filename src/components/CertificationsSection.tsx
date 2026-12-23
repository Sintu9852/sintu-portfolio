"use client";

import React from "react";
import { Award, ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { BrushPaintedText } from "./BrushText";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="paper-grain border-b border-[#DCD6CA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="font-hand text-xl text-[#8B121C] -rotate-1 mb-3.5 sm:mb-4">
              03 / credentials &amp; achievements
            </p>
            <BrushPaintedText
              as="h2"
              text="CERTIFICATIONS & RECOGNITION"
              triggerOnView
              duration={0.95}
              className="font-display text-[42px] sm:text-[58px] md:text-[70px] leading-[0.92] text-[#1A1918]"
            />
          </div>
          <span className="font-mono-label text-[10px] text-[#6E6A63]">
            INTERNSHIPS · SIMULATIONS · TRAINING
          </span>
        </div>

        {/* Verified Certifications Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.certifications.map((cert) => (
            <div
              key={cert.id}
              className="rounded-[6px] border border-[#DCD6CA] bg-[#FAF8F3] p-5 flex flex-col justify-between transition-colors hover:border-[#8B121C]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#DCD6CA] pb-2 mb-3">
                  <span className="font-mono-label text-[9px] font-semibold text-[#8B121C]">
                    {cert.category}
                  </span>
                  <span className="font-mono-label text-[9.5px] text-[#6E6A63]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-sm sm:text-[15px] font-semibold text-[#1A1918] leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono-label text-[10px] text-[#6E6A63]">
                  {cert.issuer}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#6E6A63]">
                  {cert.description}
                </p>
              </div>

              {(cert.credentialId || cert.verifyUrl) && (
                <div className="mt-4 pt-2.5 border-t border-[#DCD6CA] flex items-center justify-between gap-2">
                  <span className="font-mono-label text-[9px] text-[#1A1918] truncate">
                    {cert.credentialId ?? "VERIFIED"}
                  </span>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-label text-[9.5px] font-medium text-[#8B121C] hover:underline shrink-0"
                    >
                      <span>VERIFY</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Verified Achievements Strip */}
        <div className="mt-8 rounded-[6px] border border-[#DCD6CA] bg-[#FAF8F3] p-5 sm:p-6">
          <div className="flex items-center gap-2 border-b border-[#DCD6CA] pb-2.5 mb-3.5">
            <Award className="h-4 w-4 text-[#8B121C]" />
            <span className="font-mono-label text-[10.5px] font-semibold text-[#1A1918]">
              VERIFIED ACHIEVEMENTS
            </span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-[13px] text-[#6E6A63] list-disc pl-4">
            {PORTFOLIO_DATA.achievements.map((ach) => (
              <li key={ach}>{ach}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
