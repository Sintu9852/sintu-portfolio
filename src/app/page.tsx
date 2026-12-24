"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ComparisonSlider } from "@/components/ComparisonSlider";
import { BehindTheBuildSection } from "@/components/BehindTheBuildSection";
import { JourneySection } from "@/components/JourneySection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function Home() {
  const [isPortraitPainted, setIsPortraitPainted] = useState(false);

  useEffect(() => {
    const portraitTimer = window.setTimeout(() => {
      setIsPortraitPainted(true);
    }, 650);

    return () => {
      window.clearTimeout(portraitTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F3EFE6] text-[#1A1918]">
      <Navbar />
      <main className="pt-[66px]">
        <HeroSection
          isPortraitPainted={isPortraitPainted}
          onHeroDone={() => setIsPortraitPainted(true)}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ComparisonSlider />
        <BehindTheBuildSection />
        <JourneySection />
        <CertificationsSection />
        <ContactFooter />
      </main>
    </div>
  );
}
