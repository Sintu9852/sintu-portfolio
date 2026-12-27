"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { BrandLogo } from "./BrandLogo";

const NAV_ITEMS = [
  { label: "HOME", href: "#top", id: "top" },
  { label: "ABOUT ME", href: "#about", id: "about" },
  { label: "SKILLS", href: "#skills", id: "skills" },
  { label: "PROJECTS", href: "#projects", id: "projects" },
  { label: "JOURNEY", href: "#journey", id: "journey" },
  { label: "CERTS", href: "#certifications", id: "certifications" },
  { label: "CONTACT", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-30 border-b border-[#DCD6CA] bg-[#F3EFE6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-4 px-5 sm:px-8 py-3">
        {/* Left: The Signature Fold Logo + SINTU. */}
        <BrandLogo variant="light" />

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3 py-1.5 font-mono-label text-[10.5px] font-medium transition-colors hover:bg-[#8B121C] hover:text-[#FAF8F3] ${
                  isActive ? "text-[#8B121C]" : "text-[#6E6A63]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Download Resume + Open To Roles + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={PORTFOLIO_DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#8B121C] px-3.5 py-1.5 font-mono-label text-[10px] font-medium text-[#FAF8F3] hover:bg-[#6E0D16] transition-colors"
          >
            <span>VIEW RESUME</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#DCD6CA] bg-[#FAF8F3] px-3 py-1.5 font-mono-label text-[9.5px] text-[#6E6A63] hover:border-[#8B121C] hover:text-[#8B121C] transition-colors"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#8B121C]" />
            OPEN TO ROLES
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD6CA] bg-[#FAF8F3] text-[#1A1918] hover:border-[#8B121C] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#DCD6CA] bg-[#FAF8F3] px-5 py-4 space-y-3"
        >
          <div className="grid grid-cols-2 gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-[4px] px-2.5 py-1.5 font-mono-label text-[11px] font-medium border-b border-[#DCD6CA] transition-colors hover:bg-[#8B121C] hover:text-[#FAF8F3] ${
                    isActive ? "text-[#8B121C]" : "text-[#1A1918]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
            <a
              href={PORTFOLIO_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#8B121C] px-4 py-2 font-mono-label text-[10.5px] text-[#FAF8F3]"
            >
              <span>VIEW RESUME</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6CA] bg-[#F3EFE6] px-3 py-1.5 font-mono-label text-[9.5px] text-[#6E6A63] hover:border-[#8B121C] hover:text-[#8B121C] transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#8B121C]" />
              OPEN TO ROLES
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
