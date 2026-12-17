"use client";

import React, { useState } from "react";
import BlochSphere3D from "./BlochSphere3D";
import {
  Atom,
  Users,
  FlaskConical,
  Share2,
  Target,
  Lightbulb,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

interface PillarCard {
  id: number;
  title: string;
  description: string;
  tag: string;
  ctaLabel: string;
  href: string;
  accent: "cyan" | "blue" | "purple";
}

const PILLAR_CARDS: PillarCard[] = [
  {
    id: 0,
    title: "Exchange Ideas",
    description: "Connect across domains with pioneering quantum thinkers",
    tag: "Keynotes & Dialogues",
    ctaLabel: "Speakers",
    href: "#speakers",
    accent: "cyan",
  },
  {
    id: 1,
    title: "Showcase Research",
    description: "Present rigorous technical findings and new algorithm designs",
    tag: "5 Technical Tracks",
    ctaLabel: "Explore",
    href: "#tracks",
    accent: "blue",
  },
  {
    id: 2,
    title: "Foster Collaborations",
    description: "Bridge institutional and industry efforts for national quantum initiatives",
    tag: "Academia × Industry",
    ctaLabel: "Register",
    href: "#registration",
    accent: "purple",
  },
];

const ACCENT_STYLES = {
  cyan: {
    cardIdle: "border-[#e5ebf7] hover:border-[#b5cdfa]",
    cardActive:
      "border-[#2563eb] -translate-y-1.5 shadow-[0_18px_55px_rgba(30,70,140,0.1)]",
    beam: "via-[#2563eb]",
    glowBg: "bg-[#2563eb]/10",
    iconIdle:
      "bg-[#edf3ff] border-[#dce6f7] text-[#2563eb]",
    iconActive:
      "bg-[#2563eb] border-[#2563eb] text-white scale-110 shadow-[0_8px_20px_rgba(37,99,235,0.28)]",
    ring: "border-[#2563eb]/45",
    dot: "bg-[#2563eb]",
    titleActive: "text-[#2563eb]",
    divider: "border-[#e5ebf7]",
    tagText: "text-[#2563eb]",
  },
  blue: {
    cardIdle: "border-[#e5ebf7] hover:border-[#c8b9ff]",
    cardActive:
      "border-[#7c5cff] -translate-y-1.5 shadow-[0_18px_55px_rgba(30,70,140,0.1)]",
    beam: "via-[#7c5cff]",
    glowBg: "bg-[#7c5cff]/10",
    iconIdle:
      "bg-[#f2efff] border-[#e2dafc] text-[#7c5cff]",
    iconActive:
      "bg-[#7c5cff] border-[#7c5cff] text-white scale-110 shadow-[0_8px_20px_rgba(124,92,255,0.28)]",
    ring: "border-[#7c5cff]/45",
    dot: "bg-[#7c5cff]",
    titleActive: "text-[#7c5cff]",
    divider: "border-[#e5ebf7]",
    tagText: "text-[#7c5cff]",
  },
  purple: {
    cardIdle: "border-[#e5ebf7] hover:border-[#a8dfec]",
    cardActive:
      "border-[#26a9c9] -translate-y-1.5 shadow-[0_18px_55px_rgba(30,70,140,0.1)]",
    beam: "via-[#26a9c9]",
    glowBg: "bg-[#26a9c9]/10",
    iconIdle:
      "bg-[#eafaff] border-[#cdeef6] text-[#26a9c9]",
    iconActive:
      "bg-[#26a9c9] border-[#26a9c9] text-white scale-110 shadow-[0_8px_20px_rgba(38,169,201,0.28)]",
    ring: "border-[#26a9c9]/45",
    dot: "bg-[#26a9c9]",
    titleActive: "text-[#26a9c9]",
    divider: "border-[#e5ebf7]",
    tagText: "text-[#26a9c9]",
  },
} as const;

export default function AboutSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="about" className="relative py-24 overflow-hidden bg-[#f7f9ff] border-t border-[#e5ebf7]">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#eaf1ff] rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (Reference 01 / Editorial Style) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-bold font-display uppercase tracking-[0.16em] text-[#2563eb] mb-3">
              <Atom className="w-3.5 h-3.5 text-[#2563eb]" />
              <span>01 / About the Symposium</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0b1f4d] tracking-[-0.04em] leading-[1.15]">
              Bridging theory with <br />
              <span className="text-[#2563eb]">real-world impact.</span>
            </h2>
          </div>

          <p className="text-sm text-[#687894] max-w-md leading-relaxed">
            A meeting point for curious minds, emerging research and the ideas that move quantum computing forward.
          </p>
        </div>

        {/* Content Grid: Left 3D Bloch Sphere, Right Navy Feature + Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Interactive Bloch Sphere (Kept in exact place!) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative">
              <BlochSphere3D size={420} showLabels={true} variant="bloch" />

              {/* Formula Callout Tag */}
              <div className="absolute top-12 right-0 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-[#dce6f7] shadow-[0_8px_24px_rgba(30,70,140,0.08)]">
                <span className="font-mono text-xs text-[#2563eb] font-bold">
                  α|0⟩ + β|1⟩
                </span>
              </div>
            </div>
            <p className="text-xs text-[#687894] font-mono mt-2 text-center">
              State vector superposition in Hilbert space
            </p>
          </div>

          {/* Right Column: Deep Navy Feature Card + Interactive Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Reference-style Deep Navy Feature Card */}
            <article className="navy-feature-card rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-[0_18px_45px_rgba(11,31,77,0.16)]">
              <div className="absolute -right-24 -bottom-28 w-72 h-72 rounded-full border border-[#80a4ff]/20 shadow-[0_0_0_24px_rgba(128,164,255,0.04),0_0_0_48px_rgba(128,164,255,0.025)] pointer-events-none" />

              <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.16em] text-[#a9c3ff] mb-4 relative z-10">
                <span>THE BIG PICTURE</span>
                <span className="text-lg text-[#9f8aff]">✳</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-snug mb-3 relative z-10">
                A new way to think about{" "}
                <span className="text-[#8fa9ff]">what&apos;s possible.</span>
              </h3>

              <p className="text-sm text-[#c3d0eb] leading-relaxed mb-3 relative z-10">
                The{" "}
                <strong className="text-white font-semibold">
                  National Symposium on Quantum Computing, Applications and Algorithms
                </strong>{" "}
                brings together researchers, academicians, industry experts and students to discuss recent advances, challenges and future directions in quantum computing and its emerging applications.
              </p>

              <p className="text-xs sm:text-sm text-[#a9bce2] leading-relaxed relative z-10">
                Hosted by <strong className="text-white">Vignan&apos;s Foundation for Science, Technology &amp; Research</strong>, participants will gain deep insights into quantum circuit complexity, error correction architectures, hybrid classical-quantum machine learning models, and secure post-quantum communication protocols.
              </p>

              <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-[10px] font-bold tracking-[0.12em] text-[#a9c3ff] relative z-10">
                <span>28–29 DECEMBER 2026</span>
                <span>VIGNAN&apos;S</span>
              </div>
            </article>

            {/* 3 Dynamic Interactive Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PILLAR_CARDS.map((card) => {
                const isActive = hoveredCard === card.id;
                const styles = ACCENT_STYLES[card.accent];

                return (
                  <a
                    key={card.id}
                    href={card.href}
                    onMouseEnter={() => setHoveredCard(card.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    onFocus={() => setHoveredCard(card.id)}
                    onBlur={() => setHoveredCard(null)}
                    className={`bg-white rounded-2xl p-4.5 flex flex-col items-center justify-between text-center border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                      isActive ? styles.cardActive : styles.cardIdle
                    }`}
                  >
                    <div
                      className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <div
                        className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent ${styles.beam} to-transparent`}
                      />
                    </div>

                    <div className="flex flex-col items-center gap-3 relative z-10 w-full">
                      <div className="relative w-13 h-13 flex items-center justify-center">
                        <div
                          className={`absolute inset-0 rounded-full border border-dashed ${styles.ring} transition-all duration-500 ${
                            isActive
                              ? "opacity-100 scale-115 animate-[spin_6s_linear_infinite]"
                              : "opacity-0 scale-90"
                          }`}
                        >
                          <span
                            className={`absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${styles.dot}`}
                          />
                        </div>

                        <div
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all duration-300 relative ${
                            isActive ? styles.iconActive : styles.iconIdle
                          }`}
                        >
                          {card.id === 0 && (
                            <Users
                              className={`w-5 h-5 transition-transform duration-300 ${
                                isActive ? "scale-110" : ""
                              }`}
                            />
                          )}
                          {card.id === 1 && (
                            <FlaskConical
                              className={`w-5 h-5 transition-transform duration-300 ${
                                isActive ? "-rotate-12 scale-110" : ""
                              }`}
                            />
                          )}
                          {card.id === 2 && (
                            <Share2
                              className={`w-5 h-5 transition-transform duration-500 ${
                                isActive ? "rotate-45 scale-110" : ""
                              }`}
                            />
                          )}
                        </div>
                      </div>

                      <div>
                        <h4
                          className={`font-display text-sm font-bold tracking-tight transition-colors flex items-center justify-center gap-1 ${
                            isActive ? styles.titleActive : "text-[#0b1f4d]"
                          }`}
                        >
                          <span>{card.title}</span>
                          <ArrowUpRight
                            className={`w-3.5 h-3.5 transition-all duration-300 ${
                              isActive
                                ? "opacity-100 translate-x-0.5 -translate-y-0.5"
                                : "opacity-0 -translate-x-1 w-0 overflow-hidden"
                            }`}
                          />
                        </h4>
                        <p className="text-xs text-[#687894] mt-1 leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`w-full overflow-hidden transition-all duration-300 relative z-10 ${
                        isActive
                          ? `max-h-10 opacity-100 mt-3 pt-2 border-t ${styles.divider}`
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className={`flex items-center justify-between text-[10px] font-mono font-semibold ${styles.tagText}`}>
                        <span className="flex items-center gap-1 truncate">
                          <Sparkles className="w-2.5 h-2.5 flex-shrink-0" />
                          <span>{card.tag}</span>
                        </span>
                        <span className="text-[#0b1f4d] flex-shrink-0">
                          {card.ctaLabel} →
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Strategic Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-[#e5ebf7] hover:border-[#b5cdfa] transition-all duration-300">
                <Target className="w-4 h-4 text-[#2563eb] mt-0.5 flex-shrink-0" />
                <span className="text-xs text-[#687894] leading-relaxed">
                  <strong className="text-[#0b1f4d]">National Quantum Mission Alignment:</strong> Accelerating sovereign capabilities in quantum hardware and software.
                </span>
              </div>
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-[#e5ebf7] hover:border-[#c8b9ff] transition-all duration-300">
                <Lightbulb className="w-4 h-4 text-[#7c5cff] mt-0.5 flex-shrink-0" />
                <span className="text-xs text-[#687894] leading-relaxed">
                  <strong className="text-[#0b1f4d]">Interdisciplinary Cross-Pollination:</strong> Uniting physics, computer science, mathematics, and engineering.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
