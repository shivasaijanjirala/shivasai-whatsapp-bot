"use client";

import IntroSequence from "@/components/IntroSequence";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import LabSection from "@/components/LabSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="bg-[#1B2631] text-[#F0F4F8] min-h-screen overflow-x-hidden">
      <IntroSequence />
      <ScrollProgress />
      <Navbar />

      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <LabSection />
        <ContactSection />
      </div>
    </main>
  );
}