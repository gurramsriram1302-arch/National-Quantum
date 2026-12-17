import React from "react";
import QuantumParticleCanvas from "@/components/QuantumParticleCanvas";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TracksSection from "@/components/TracksSection";
import SpeakersSection from "@/components/SpeakersSection";
import ScheduleSection from "@/components/ScheduleSection";
import RegistrationSection from "@/components/RegistrationSection";
import ContactFaqSection from "@/components/ContactFaqSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-white text-[#14264d] flex flex-col selection:bg-[#2563eb]/15 selection:text-[#0b1f4d]">
      {/* Interactive 3D Quantum Wave & Particle Mesh */}
      <QuantumParticleCanvas />

      {/* Top Announcement Bar & Sticky Navigation Header */}
      <AnnouncementBanner />
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-grow z-10">
        <HeroSection />
        <AboutSection />
        <TracksSection />
        <SpeakersSection />
        <ScheduleSection />
        <RegistrationSection />
        <ContactFaqSection />
      </main>

      {/* Closing CTA & Footer */}
      <Footer />
    </div>
  );
}
