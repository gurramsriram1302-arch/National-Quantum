"use client";

import React from "react";
import QuantumHeroGlobe from "./QuantumHeroGlobe";
import HeroQuantumWave from "./HeroQuantumWave";
import {
  QuantumEquationBadge,
  QuantumCircuitBadge,
  QuantumProcessorBadge,
} from "./QuantumFloatingBadges";
import HeroFeatureCards from "./HeroFeatureCards";
import { Calendar, MapPin, ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-116px)] pt-12 pb-12 flex flex-col justify-between overflow-hidden bg-white"
    >
      {/* Subtle light sapphire-violet ambient glow */}
      <div className="absolute top-12 right-1/4 w-[520px] h-[520px] bg-[#eaf1ff] rounded-full blur-[130px] pointer-events-none opacity-80" />
      <div className="absolute top-1/3 right-10 w-[440px] h-[440px] bg-[#f2efff] rounded-full blur-[140px] pointer-events-none opacity-75" />

      {/* Main Top Area: Left Text & Right Quantum Rotating Globe */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Title & CTAs */}
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            {/* Reference Eyebrow */}
            <div className="inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[0.16em] text-[#2563eb] uppercase font-display">
              <span className="w-6 h-[1px] bg-[#2563eb]" />
              <span>Vignan&apos;s Foundation Presents</span>
            </div>

            <p className="text-[11px] font-bold tracking-[0.18em] text-[#7585a2] uppercase -mb-2">
              National Symposium on
            </p>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-6xl xl:text-[64px] font-bold tracking-[-0.04em] text-[#0b1f4d] leading-[1.1]">
              Quantum <br />
              <span className="text-[#2563eb]">Computing,</span> <br />
              <span className="quantum-gradient-text-light">
                Applications &amp; Algorithms
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#697995] max-w-lg leading-relaxed">
              Exploring the ideas, research and possibilities shaping the next era of computation —{" "}
              <span className="text-[#14264d] font-medium">where computation meets possibility.</span>
            </p>

            {/* Event Metadata Row (Reference Style) */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-[9px] bg-[#eef4ff] text-[#2563eb] flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-xs font-bold text-[#0b1f4d]">
                    28–29 December 2026
                  </strong>
                  <small className="block text-[11px] text-[#8491a7]">
                    Two days of talks and sessions
                  </small>
                </div>
              </div>

              <div className="hidden sm:block w-[1px] h-8 bg-[#dce6f7]" />

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-[9px] bg-[#f2efff] text-[#7c5cff] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-xs font-bold text-[#0b1f4d]">
                    Vignan&apos;s Foundation
                  </strong>
                  <small className="block text-[11px] text-[#8491a7]">
                    For Science, Technology &amp; Research
                  </small>
                </div>
              </div>
            </div>

            {/* Call To Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#registration"
                className="btn-royal text-xs sm:text-sm font-bold px-6 py-3.5 rounded-lg flex items-center gap-2 group"
              >
                <span>Register Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="#about"
                className="btn-secondary-light text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-lg flex items-center gap-2"
              >
                <Play className="w-3.5 h-3.5 text-[#2563eb] fill-[#2563eb]/20" />
                <span>Know More</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#8a98af] pt-1">
              <span className="text-[#7c5cff] text-sm">✳</span>
              <span>Ideas beyond the classical frontier.</span>
            </div>
          </div>

          {/* Right Column: Quantum Globe & Counter-Rotating Rings (Kept in exact place!) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative">
              {/* Coordinate accents matching reference */}
              <div className="hidden sm:block absolute top-6 right-4 text-xs font-display font-semibold text-[#9daee2] pointer-events-none select-none z-10">
                Q<span className="text-[9px] text-[#aeb9d1] ml-1">01</span>
              </div>
              <div className="hidden sm:block absolute bottom-14 left-2 text-xs font-display font-semibold text-[#9daee2] pointer-events-none select-none z-10">
                Ψ<span className="text-[9px] text-[#aeb9d1] ml-1">∞</span>
              </div>

              {/* Rotating Globe with Counter-Rotating Rings */}
              <QuantumHeroGlobe size={500} />

              {/* Floating Equation Tag (Top Right) */}
              <div className="absolute top-2 -right-4 z-20">
                <QuantumEquationBadge />
              </div>

              {/* Floating Quantum Circuit Tag (Middle Left) */}
              <div className="absolute top-1/2 -left-10 -translate-y-1/2 z-20 hidden sm:block">
                <QuantumCircuitBadge />
              </div>

              {/* Floating Quantum Chip Tag (Middle Right) */}
              <div className="absolute top-1/2 -right-6 -translate-y-1/2 z-20">
                <QuantumProcessorBadge />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Undulating Waving Quantum Ribbon directly under globe & buttons */}
      <div className="relative w-full -my-6 z-10">
        <HeroQuantumWave height={200} />
      </div>

      {/* Bottom Feature Bar (4 Dynamic Cards) */}
      <HeroFeatureCards />
    </section>
  );
}
