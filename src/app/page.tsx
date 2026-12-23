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

const TOTAL_STEPS = 41;

export default function Home() {
  const [paintStep, setPaintStep] = useState(0);
  const [isPortraitPainted, setIsPortraitPainted] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    setPaintStep(0);
    setIsPortraitPainted(false);
    setIsLive(false);

    const stepInterval = window.setInterval(() => {
      setPaintStep((prev) => {
        if (prev >= TOTAL_STEPS) {
          window.clearInterval(stepInterval);
          return TOTAL_STEPS;
        }
        return prev + 1;
      });
    }, 52);

    const portraitTimer = window.setTimeout(() => {
      setIsPortraitPainted(true);
    }, 650);

    const liveTimer = window.setTimeout(() => {
      setPaintStep(TOTAL_STEPS);
      setIsLive(true);
    }, 2250);

    return () => {
      window.clearInterval(stepInterval);
      window.clearTimeout(portraitTimer);
      window.clearTimeout(liveTimer);
    };
  }, [cycleKey]);

  return (
    <div key={cycleKey} className="min-h-screen bg-[#F3EFE6] text-[#1A1918]">
      <Navbar />
      <main>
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
