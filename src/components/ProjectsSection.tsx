"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { PORTFOLIO_DATA, ProjectItem } from "@/data/portfolio";
import { BrushPaintedText, BrushSectionSweep } from "./BrushText";

function ProjectPreviewGraphic({ type }: { type: ProjectItem["previewType"] }) {
  if (type === "bahibond") {
    return (
      <div className="h-full w-full bg-[#EFECE3] p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#DCD6CA] pb-2">
          <span className="font-mono-label text-[9px] font-semibold text-[#8B121C]">
            BAHIBOND · SMART KHATA
          </span>
          <span className="rounded-full bg-[#8B121C]/10 px-2 py-0.5 font-mono-label text-[8px] text-[#8B121C]">
            LEDGER + API
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 my-2">
          <div className="rounded border border-[#DCD6CA] bg-[#FAF8F3] p-2">
            <div className="font-mono-label text-[8px] text-[#6E6A63]">CREDIT / DEBIT</div>
            <div className="mt-1 h-2 w-12 rounded bg-[#1A1918]/80" />
            <div className="mt-1.5 h-1.5 w-16 rounded bg-[#DCD6CA]" />
          </div>
          <div className="rounded border border-[#DCD6CA] bg-[#FAF8F3] p-2">
            <div className="font-mono-label text-[8px] text-[#6E6A63]">REVERSAL SAFE</div>
            <div className="mt-1 h-2 w-10 rounded bg-[#8B121C]" />
            <div className="mt-1.5 h-1.5 w-14 rounded bg-[#DCD6CA]" />
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between rounded border border-[#DCD6CA] bg-[#FAF8F3] px-2 py-1">
            <span className="font-mono-label text-[7.5px] text-[#6E6A63]">RECEIPTS</span>
            <span className="h-1.5 w-8 rounded bg-[#8B121C]" />
          </div>
          <div className="flex items-center justify-between rounded border border-[#DCD6CA] bg-[#FAF8F3] px-2 py-1">
            <span className="font-mono-label text-[7.5px] text-[#6E6A63]">POSTGRES + PRISMA</span>
            <span className="h-1.5 w-10 rounded bg-[#6E6A63]/60" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "dhanraksha") {
    return (
      <img
        src="/dhanraksha-live.png"
        alt="DhanRaksha live website screenshot"
        className="h-full w-full object-cover object-top"
      />
    );
  }

  if (type === "cnlab") {
    return (
      <div className="h-full w-full bg-[#EFECE3] p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#DCD6CA] pb-2">
          <span className="font-mono-label text-[9px] font-semibold text-[#1A1918]">
            CN LAB · TCP/IP SOCKETS
          </span>
          <span className="rounded-full bg-[#1A1918]/10 px-2 py-0.5 font-mono-label text-[8px] text-[#1A1918]">
            C + PCAP
          </span>
        </div>
        <div className="my-2 rounded border border-[#DCD6CA] bg-[#1A1918] p-2.5 text-[#FAF8F3] font-mono text-[8.5px] space-y-1">
          <div>$ ./server &amp;&amp; ./client</div>
          <div className="text-[#FAF8F3]/70">TCP handshake captured → cn_lab_2.pcap</div>
        </div>
        <div className="flex items-center justify-between font-mono-label text-[8px] text-[#6E6A63]">
          <span>client.c · server.c</span>
          <span>WIRESHARK</span>
        </div>
      </div>
    );
  }

  if (type === "nitlab") {
    return (
      <div className="h-full w-full bg-[#EFECE3] p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#DCD6CA] pb-2">
          <span className="font-mono-label text-[9px] font-semibold text-[#8B121C]">
            NIT PATNA · ICO LAB
          </span>
          <span className="font-mono-label text-[8px] text-[#6E6A63]">HTML / CSS / JS</span>
        </div>
        <div className="my-2 rounded border border-[#DCD6CA] bg-[#FAF8F3] p-2.5 space-y-1.5">
          <div className="font-mono-label text-[8px] text-[#1A1918]">INTELLIGENT CHARGING OPTIMIZATION</div>
          <div className="h-1.5 w-3/4 rounded bg-[#DCD6CA]" />
          <div className="h-1.5 w-1/2 rounded bg-[#8B121C]/60" />
        </div>
        <div className="flex gap-1.5 font-mono-label text-[7.5px] text-[#6E6A63]">
          <span>HOME</span> · <span>PUBLICATIONS</span> · <span>GALLERY</span>
        </div>
      </div>
    );
  }

  if (type === "weather") {
    return (
      <div className="h-full w-full bg-[#EFECE3] p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#DCD6CA] pb-2">
          <span className="font-mono-label text-[9px] font-semibold text-[#1A1918]">
            WEATHER DASHBOARD
          </span>
          <span className="font-mono-label text-[8px] text-[#8B121C]">OPENWEATHER API</span>
        </div>
        <div className="my-2 grid grid-cols-2 gap-2">
          <div className="rounded border border-[#DCD6CA] bg-[#FAF8F3] p-2">
            <div className="font-mono-label text-[7.5px] text-[#6E6A63]">LIVE METRICS</div>
            <div className="mt-1 font-display text-xl text-[#1A1918]">28°C</div>
          </div>
          <div className="rounded border border-[#DCD6CA] bg-[#FAF8F3] p-2">
            <div className="font-mono-label text-[7.5px] text-[#6E6A63]">FORECAST</div>
            <div className="mt-1 font-display text-xl text-[#8B121C]">5-DAY</div>
          </div>
        </div>
        <div className="font-mono-label text-[8px] text-[#6E6A63]">
          REACT.JS · AXIOS · DYNAMIC THEMES
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#EFECE3] p-3 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-[#DCD6CA] pb-2">
        <span className="font-mono-label text-[9px] font-semibold text-[#1A1918]">
          BRAHM X · AI CORE
        </span>
        <span className="rounded-full border border-[#8B121C]/40 px-2 py-0.5 font-mono-label text-[8px] text-[#8B121C]">
          PROTOTYPE
        </span>
      </div>
      <div className="my-2 space-y-2">
        <div className="rounded border border-dashed border-[#6E6A63]/50 bg-[#FAF8F3] p-2">
          <div className="font-mono-label text-[8px] text-[#6E6A63]">AI ORCHESTRATOR</div>
          <div className="mt-1.5 h-1.5 w-4/5 rounded bg-[#1A1918]/60" />
          <div className="mt-1 h-1.5 w-2/3 rounded bg-[#DCD6CA]" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#6E6A63]" />
          <span className="font-mono-label text-[8px] text-[#6E6A63]">
            INTENT ROUTER PROTOTYPE
          </span>
        </div>
      </div>
      <div className="h-4 rounded border border-[#DCD6CA] bg-[#FAF8F3]" />
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative">
      <BrushSectionSweep className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          {/* Eyebrow + Painted Heading */}
          <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="font-hand text-xl text-[#FAF8F3]/90 -rotate-1 mb-3.5 sm:mb-4">
                01 / selected projects
              </p>
              <BrushPaintedText
                as="h2"
                text="WORK THAT RUNS"
                brushColor="#FAF8F3"
                triggerOnView
                duration={0.95}
                className="font-display text-[48px] sm:text-[68px] md:text-[84px] leading-[0.92] text-[#FAF8F3]"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-hand text-xl text-[#FAF8F3]/95 -rotate-1">
                Practical software, built with purpose
              </span>
              <svg viewBox="0 0 28 20" fill="none" aria-hidden="true" className="w-5 h-4 text-[#FAF8F3]/80">
                <path
                  d="M2 4C11 5 18 9 23 16M23 16L17 15M23 16L24 10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* 3-Column Featured Project Card Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PORTFOLIO_DATA.projects
              .filter((p) => p.featured)
              .map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.1, duration: 0.45 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-[6px] border border-[#FAF8F3]/20 bg-[#FAF8F3] p-4 text-[#1A1918] shadow-[0_12px_30px_rgba(26,25,24,0.18)] transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail Preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#DCD6CA]">
                    <ProjectPreviewGraphic type={project.previewType} />
                    {project.statusBadge && (
                      <span className="absolute top-2 right-2 rounded-full bg-[#1A1918] px-2.5 py-0.5 font-mono-label text-[8px] text-[#FAF8F3]">
                        {project.statusBadge}
                      </span>
                    )}
                  </div>

                  {/* Meta Row */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="font-mono-label text-[10px] text-[#8B121C] font-semibold">
                      {project.index}
                    </span>
                    <span className="font-mono-label text-[9.5px] text-[#6E6A63] text-right">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Handwritten-style Annotation */}
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-3xl leading-none text-[#1A1918] group-hover:text-[#8B121C] transition-colors">
                      {project.title}
                    </h3>
                    <span
                      className={`font-hand text-[17px] leading-none text-[#8B121C] ${
                        idx === 1 ? "rotate-1" : "-rotate-1"
                      }`}
                    >
                      {project.annotation}
                    </span>
                  </div>

                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#6E6A63]">
                    {project.summary}
                  </p>

                  {/* Key Engineering Highlights */}
                  <ul className="mt-3 space-y-1 text-[11.5px] text-[#1A1918]/85 list-disc pl-4">
                    {project.highlights.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Row: Case Study + Live Demo (when available) + Circular Arrow */}
                <div className="mt-5 pt-3 border-t border-[#DCD6CA] flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-label text-[9.5px] text-[#8B121C] font-medium">
                      VIEW CASE STUDY
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-full bg-[#8B121C] px-3 py-1 font-mono-label text-[9.5px] font-medium text-[#FAF8F3] hover:bg-[#6E0D16] transition-colors"
                      >
                        <span>LIVE DEMO</span>
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCD6CA] bg-[#F3EFE6] text-[#1A1918] transition-colors group-hover:border-[#8B121C] group-hover:bg-[#8B121C] group-hover:text-[#FAF8F3]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Additional Verified Projects Row */}
          <div className="mt-8 pt-6 border-t border-[#FAF8F3]/20">
            <p className="font-hand text-xl text-[#FAF8F3]/90 mb-4">
              more shipped work &amp; prototypes
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {PORTFOLIO_DATA.projects
                .filter((p) => !p.featured)
                .map((project) => (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="group cursor-pointer rounded-[6px] border border-[#FAF8F3]/20 bg-[#FAF8F3] p-4 text-[#1A1918] transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-label text-[10px] text-[#8B121C] font-semibold">
                          {project.index} · {project.year}
                        </span>
                        <span className="rounded-full border border-[#DCD6CA] bg-[#F3EFE6] px-2 py-0.5 font-mono-label text-[8px] text-[#1A1918]">
                          {project.statusBadge}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl leading-none text-[#1A1918] group-hover:text-[#8B121C] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6E6A63]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-2.5 border-t border-[#DCD6CA] flex items-center justify-between">
                      <span className="font-mono-label text-[9px] text-[#8B121C]">
                        VIEW CASE STUDY
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#1A1918] group-hover:text-[#8B121C]" />
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </div>
      </BrushSectionSweep>

      {/* Engineering Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1918]/75 backdrop-blur-xs p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[6px] border border-[#DCD6CA] bg-[#FAF8F3] p-6 sm:p-7 text-[#1A1918] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#DCD6CA] pb-4">
                <div>
                  <span className="font-mono-label text-[10px] text-[#8B121C]">
                    CASE STUDY {selectedProject.index} · {selectedProject.category} · {selectedProject.year}
                  </span>
                  <h3
                    id="modal-project-title"
                    className="mt-1 font-display text-4xl sm:text-5xl leading-none text-[#1A1918]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCD6CA] text-[#1A1918] hover:border-[#8B121C] hover:text-[#8B121C] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5 text-xs sm:text-[13.5px] leading-relaxed">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded border border-[#DCD6CA] bg-[#F3EFE6] p-3.5">
                    <p className="font-mono-label text-[9.5px] text-[#8B121C] mb-1">
                      01. PROBLEM BEING SOLVED
                    </p>
                    <p className="text-[#1A1918]/90">{selectedProject.caseStudy.problem}</p>
                  </div>
                  <div className="rounded border border-[#DCD6CA] bg-[#F3EFE6] p-3.5">
                    <p className="font-mono-label text-[9.5px] text-[#8B121C] mb-1">
                      02. WHY IT WAS BUILT
                    </p>
                    <p className="text-[#1A1918]/90">{selectedProject.caseStudy.whyBuilt}</p>
                  </div>
                </div>

                <div>
                  <p className="font-mono-label text-[10px] text-[#6E6A63] mb-1.5">
                    03. MAIN FEATURES
                  </p>
                  <ul className="space-y-1 text-[#1A1918]/90 list-disc pl-4">
                    {selectedProject.caseStudy.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-b border-[#DCD6CA] py-4">
                  <div>
                    <p className="font-mono-label text-[9.5px] text-[#8B121C] mb-1">
                      FRONTEND ARCHITECTURE
                    </p>
                    <p className="text-xs text-[#6E6A63]">{selectedProject.caseStudy.frontendArch}</p>
                  </div>
                  <div>
                    <p className="font-mono-label text-[9.5px] text-[#8B121C] mb-1">
                      BACKEND ARCHITECTURE
                    </p>
                    <p className="text-xs text-[#6E6A63]">{selectedProject.caseStudy.backendArch}</p>
                  </div>
                  <div>
                    <p className="font-mono-label text-[9.5px] text-[#8B121C] mb-1">
                      DATABASE DESIGN
                    </p>
                    <p className="text-xs text-[#6E6A63]">{selectedProject.caseStudy.databaseDesign}</p>
                  </div>
                </div>

                <div>
                  <p className="font-mono-label text-[10px] text-[#6E6A63] mb-1.5">
                    ENGINEERING DECISIONS &amp; CHALLENGES
                  </p>
                  <ul className="space-y-1 text-[#1A1918]/90 list-disc pl-4">
                    {selectedProject.caseStudy.engineeringDecisions.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                    <li>
                      <strong>Challenge:</strong> {selectedProject.caseStudy.challenges}
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div>
                    <span className="font-mono-label text-[9.5px] text-[#6E6A63]">
                      STATUS:{" "}
                    </span>
                    <span className="font-mono-label text-[9.5px] font-semibold text-[#8B121C]">
                      {selectedProject.caseStudy.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#DCD6CA] bg-[#F3EFE6] px-2.5 py-1 font-mono-label text-[10px] text-[#1A1918]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                <div className="mt-6 pt-4 border-t border-[#DCD6CA] flex flex-wrap justify-end gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#1A1918] bg-[#F3EFE6] px-4 py-2 font-mono-label text-[11px] text-[#1A1918] hover:border-[#8B121C] hover:bg-[#8B121C] hover:text-[#FAF8F3] transition-colors"
                    >
                      <span>LIVE DEMO</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#8B121C] px-4 py-2 font-mono-label text-[11px] text-[#FAF8F3] hover:bg-[#6E0D16] transition-colors"
                    >
                      <span>VIEW GITHUB REPOSITORY</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
