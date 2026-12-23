"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUp, Download, Mail, Phone, Send } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { BrushPaintedText } from "./BrushText";
import { BrandLogo } from "./BrandLogo";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

export function ContactFooter() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormStatus(null);

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      setFormError("Please fill in your name, email, subject, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    const body = `From: ${name} (${email})\n\n${message}`;
    const mailtoUrl = `mailto:${PORTFOLIO_DATA.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setFormStatus(
      `Validated — opening your default email client to send this message to ${PORTFOLIO_DATA.email}.`
    );
  };

  const contactRows = [
    {
      label: "EMAIL",
      value: PORTFOLIO_DATA.email,
      href: `mailto:${PORTFOLIO_DATA.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: "PHONE",
      value: PORTFOLIO_DATA.phone,
      href: `tel:${PORTFOLIO_DATA.phone.replace(/[^+\d]/g, "")}`,
      icon: Phone,
      external: false,
    },
    {
      label: "LINKEDIN",
      value: PORTFOLIO_DATA.linkedinLabel,
      href: PORTFOLIO_DATA.linkedinUrl,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: "GITHUB",
      value: PORTFOLIO_DATA.githubLabel,
      href: PORTFOLIO_DATA.githubUrl,
      icon: GitHubIcon,
      external: true,
    },
  ];

  return (
    <>
      <section id="contact" className="paper-grain py-14 sm:py-20">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <p className="font-hand text-xl text-[#8B121C] -rotate-1 mb-3.5 sm:mb-4">
            04 / your next project
          </p>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Heading, Direct Links & Download Resume */}
            <div className="lg:col-span-4 space-y-5">
              <BrushPaintedText
                as="h2"
                text="LET'S BUILD SOMETHING USEFUL."
                triggerOnView
                duration={0.95}
                className="font-display text-[44px] sm:text-[56px] leading-[0.92] text-[#1A1918]"
              />
              <p className="font-hand text-xl text-[#8B121C] -rotate-1">
                built with purpose — let&apos;s connect
              </p>
              <p className="text-sm text-[#6E6A63] leading-relaxed">
                Open to Software Development, Web Development, and engineering
                internships or full-time opportunities.
              </p>

              <div className="border-t border-[#DCD6CA]">
                {contactRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <a
                      key={row.label}
                      href={row.href}
                      target={row.external ? "_blank" : undefined}
                      rel={row.external ? "noopener noreferrer" : undefined}
                      className="flex items-center justify-between gap-3 border-b border-[#DCD6CA] py-3 group hover:border-[#8B121C] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DCD6CA] bg-[#FAF8F3] text-[#1A1918] group-hover:border-[#8B121C] group-hover:text-[#8B121C] transition-colors">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono-label text-[8.5px] text-[#6E6A63]">
                            {row.label}
                          </span>
                          <span className="block truncate text-xs font-medium text-[#1A1918] group-hover:text-[#8B121C] transition-colors">
                            {row.value}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#6E6A63] group-hover:text-[#8B121C] group-hover:translate-x-0.5 transition-all" />
                    </a>
                  );
                })}
              </div>

              <div>
                <a
                  href={PORTFOLIO_DATA.resumeUrl}
                  download={PORTFOLIO_DATA.resumeFilename}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1A1918] bg-[#FAF8F3] px-4 py-2 font-mono-label text-[10.5px] font-medium text-[#1A1918] hover:bg-[#8B121C] hover:border-[#8B121C] hover:text-[#FAF8F3] transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>DOWNLOAD RESUME (PDF)</span>
                </a>
              </div>
            </div>

            {/* Center Column: Validated Contact Form */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[6px] border border-[#DCD6CA] bg-[#FAF8F3] p-5 sm:p-6 space-y-4 shadow-[0_10px_24px_rgba(26,25,24,0.06)]"
              >
                <div className="flex items-center justify-between border-b border-[#DCD6CA] pb-2.5">
                  <span className="font-mono-label text-[10.5px] font-semibold text-[#1A1918]">
                    DIRECT MESSAGE
                  </span>
                  <span className="font-mono-label text-[9.5px] text-[#8B121C]">
                    EMAIL COMPOSER
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-label text-[9.5px] text-[#6E6A63] mb-1"
                    >
                      NAME
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-[4px] border border-[#DCD6CA] bg-[#F3EFE6] px-3 py-2 text-xs text-[#1A1918] focus:border-[#8B121C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-label text-[9.5px] text-[#6E6A63] mb-1"
                    >
                      EMAIL
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-[4px] border border-[#DCD6CA] bg-[#F3EFE6] px-3 py-2 text-xs text-[#1A1918] focus:border-[#8B121C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono-label text-[9.5px] text-[#6E6A63] mb-1"
                  >
                    SUBJECT
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Role, internship, or collaboration"
                    className="w-full rounded-[4px] border border-[#DCD6CA] bg-[#F3EFE6] px-3 py-2 text-xs text-[#1A1918] focus:border-[#8B121C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-label text-[9.5px] text-[#6E6A63] mb-1"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message..."
                    className="w-full rounded-[4px] border border-[#DCD6CA] bg-[#F3EFE6] px-3 py-2 text-xs text-[#1A1918] focus:border-[#8B121C] focus:outline-none resize-y"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#8B121C]">
                    {formError}
                  </p>
                )}

                {formStatus && (
                  <p role="status" className="text-xs font-medium text-[#1A1918]">
                    {formStatus}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#8B121C] px-5 py-2.5 font-mono-label text-[11px] font-medium text-[#FAF8F3] hover:bg-[#6E0D16] transition-colors cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>SEND MESSAGE</span>
                </button>
              </form>
            </div>

            {/* Right Column: Taped "BUILT LIVE." Card */}
            <div className="lg:col-span-3 flex justify-center lg:justify-end pt-2">
              <div className="relative w-full max-w-[250px] rotate-2">
                <div
                  aria-hidden="true"
                  className="masking-tape absolute -top-2.5 -left-4 z-10 h-5 w-14 -rotate-[36deg] rounded-[2px]"
                />
                <div
                  aria-hidden="true"
                  className="masking-tape absolute -top-2.5 -right-4 z-10 h-5 w-14 rotate-[36deg] rounded-[2px]"
                />
                <div className="rounded-[4px] border border-[#DCD6CA] bg-[#FAF8F3] p-5 shadow-[0_12px_28px_rgba(26,25,24,0.1)]">
                  <span className="font-hand text-lg leading-none text-[#8B121C] -rotate-1 inline-block">
                    status · 2026
                  </span>
                  <p className="mt-1.5 font-hand text-[26px] leading-[1.05] text-[#1A1918] -rotate-1">
                    DESIGNED WITH INTENT.
                    <br />
                    BUILT WITH CODE.
                  </p>
                  <p className="mt-2.5 font-hand text-[18px] text-[#6E6A63] leading-snug">
                    {PORTFOLIO_DATA.location} · B.Tech CSE &apos;27, GEC Kishanganj.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimalist Footer (Deep Burgundy Editorial Band) */}
      <footer className="border-t border-[#6E0D16] bg-[#8B121C] text-[#FAF8F3] pb-16 pt-7">
        <div className="mx-auto flex max-w-[1260px] flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <BrandLogo variant="dark" />
            <span className="h-3.5 w-px bg-[#FAF8F3]/30" aria-hidden="true" />
            <p className="font-mono-label text-[10px] text-[#FAF8F3]/80">
              © 2026 KISHANGANJ
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full p-1.5 text-[#FAF8F3]/80 hover:bg-[#FAF8F3]/15 hover:text-[#FAF8F3] transition-colors"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full p-1.5 text-[#FAF8F3]/80 hover:bg-[#FAF8F3]/15 hover:text-[#FAF8F3] transition-colors"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.email}`}
              aria-label="Email"
              className="rounded-full p-1.5 text-[#FAF8F3]/80 hover:bg-[#FAF8F3]/15 hover:text-[#FAF8F3] transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-label text-[10px] text-[#FAF8F3] hover:bg-[#FAF8F3]/15 transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </footer>
    </>
  );
}
