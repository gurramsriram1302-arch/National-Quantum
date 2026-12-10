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
    cardIdle: "border-cyan-500/20 hover:border-cyan-400/50",
    cardActive:
      "border-cyan-400 bg-[#0b1c38]/90 -translate-y-2 shadow-[0_14px_35px_-5px_rgba(56,189,248,0.4),0_0_20px_rgba(56,189,248,0.2)]",
    beam: "via-cyan-400",
    glowBg: "bg-cyan-500/15",
    iconIdle:
      "bg-cyan-950/70 border-cyan-400/50 text-cyan-400 shadow-[0_0_15px_rgba(56,189,248,0.3)]",
    iconActive:
      "bg-cyan-900/80 border-cyan-300 text-cyan-200 scale-110 shadow-[0_0_25px_rgba(56,189,248,0.7)]",
    ring: "border-cyan-400/60",
    dot: "bg-cyan-300",
    titleActive: "text-cyan-300 drop-shadow-[0_0_8px_rgba(56,189,248,0.75)]",
    divider: "border-cyan-500/30",
    tagText: "text-cyan-300",
  },
  blue: {
    cardIdle: "border-blue-500/20 hover:border-blue-400/50",
    cardActive:
      "border-blue-400 bg-[#0d1a3d]/90 -translate-y-2 shadow-[0_14px_35px_-5px_rgba(59,130,246,0.4),0_0_20px_rgba(59,130,246,0.2)]",
    beam: "via-blue-400",
    glowBg: "bg-blue-500/15",
    iconIdle:
      "bg-blue-950/70 border-blue-400/50 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]",
    iconActive:
      "bg-blue-900/80 border-blue-300 text-blue-200 scale-110 shadow-[0_0_25px_rgba(59,130,246,0.7)]",
    ring: "border-blue-400/60",
    dot: "bg-blue-300",
    titleActive: "text-blue-300 drop-shadow-[0_0_8px_rgba(59,130,246,0.75)]",
    divider: "border-blue-500/30",
    tagText: "text-blue-300",
  },
  purple: {
    cardIdle: "border-purple-500/20 hover:border-purple-400/50",
    cardActive:
      "border-purple-400 bg-[#161338]/90 -translate-y-2 shadow-[0_14px_35px_-5px_rgba(139,92,246,0.4),0_0_20px_rgba(139,92,246,0.2)]",
    beam: "via-purple-400",
    glowBg: "bg-purple-500/15",
    iconIdle:
      "bg-purple-950/70 border-purple-400/50 text-purple-400 shadow-[0_0_15px_rgba(139,92,246,0.3)]",
    iconActive:
      "bg-purple-900/80 border-purple-300 text-purple-200 scale-110 shadow-[0_0_25px_rgba(139,92,246,0.7)]",
    ring: "border-purple-400/60",
    dot: "bg-purple-300",
    titleActive: "text-purple-300 drop-shadow-[0_0_8px_rgba(139,92,246,0.75)]",
    divider: "border-purple-500/30",
    tagText: "text-purple-300",
  },
} as const;

export default function AboutSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="about" className="relative py-24 overflow-hidden border-t border-slate-800/40">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header Badge */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-4 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
            <Atom className="w-4 h-4 text-cyan-400" />
            <span>About The Symposium</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About the{" "}
            <span className="font-serif italic bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Symposium
            </span>
          </h2>
        </div>

        {/* Content Grid: Left 3D Bloch Sphere, Right Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Interactive Bloch Sphere */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative">
              <BlochSphere3D size={420} showLabels={true} variant="bloch" />

              {/* Formula Callout Tag */}
              <div className="absolute top-12 right-0 glass-panel px-3.5 py-1.5 rounded-lg border border-cyan-500/30 shadow-[0_0_15px_rgba(56,189,248,0.25)]">
                <span className="font-mono text-xs text-cyan-300 font-bold">
                  α|0⟩ + β|1⟩
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-2 text-center">
              State vector superposition in Hilbert space
            </p>
          </div>

          {/* Right Column: Narrative & Highlights */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              The{" "}
              <strong className="text-white font-semibold">
                National Symposium on Quantum Computing, Applications and Algorithms
              </strong>{" "}
              brings together researchers, academicians, industry experts and students to
              discuss recent advances, challenges and future directions in quantum computing
              and its emerging applications.
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Hosted by <strong className="text-slate-200">Vignan&apos;s Foundation for Science, Technology &amp; Research</strong>, this flagship symposium serves as a national nexus for quantum science. Participants will gain deep insights into quantum circuit complexity, error correction architectures, hybrid classical-quantum machine learning models, and secure post-quantum communication protocols.
            </p>

            {/* 3 Dynamic Interactive Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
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
                    className={`glass-panel rounded-2xl p-4 flex flex-col items-center justify-between text-center border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                      isActive ? styles.cardActive : styles.cardIdle
                    }`}
                  >
                    {/* Animated laser sweep & ambient glow on hover */}
                    <div
                      className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <div
                        className={`absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent ${styles.beam} to-transparent animate-pulse`}
                      />
                      <div
                        className={`absolute -bottom-6 left-1/2 -translate-x-1/2 w-28 h-28 ${styles.glowBg} rounded-full blur-2xl`}
                      />
                    </div>

                    <div className="flex flex-col items-center gap-3 relative z-10 w-full">
                      {/* Animated Circular Icon + Orbiting Quantum Ring */}
                      <div className="relative w-14 h-14 flex items-center justify-center">
                        {/* Outer spinning quantum orbit on hover */}
                        <div
                          className={`absolute inset-0 rounded-full border border-dashed ${styles.ring} transition-all duration-500 ${
                            isActive
                              ? "opacity-100 scale-115 animate-[spin_6s_linear_infinite]"
                              : "opacity-0 scale-90"
                          }`}
                        >
                          <span
                            className={`absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${styles.dot} shadow-[0_0_8px_currentColor]`}
                          />
                        </div>

                        <div
                          className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 relative ${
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

                          {/* Sparking quantum dots on hover */}
                          {isActive && (
                            <>
                              <span
                                className={`absolute -top-1 right-1 w-1.5 h-1.5 rounded-full ${styles.dot} animate-ping`}
                              />
                              <span
                                className={`absolute -bottom-1 left-1 w-1 h-1 rounded-full ${styles.dot} animate-ping`}
                              />
                            </>
                          )}
                        </div>
                      </div>

                      <div>
                        <h4
                          className={`text-sm font-bold tracking-wide transition-colors flex items-center justify-center gap-1 ${
                            isActive ? styles.titleActive : "text-white"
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
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    {/* Dynamic Expandable Footer Badge */}
                    <div
                      className={`w-full overflow-hidden transition-all duration-300 relative z-10 ${
                        isActive
                          ? `max-h-10 opacity-100 mt-3 pt-2 border-t ${styles.divider}`
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className={`flex items-center justify-between text-[10px] font-mono ${styles.tagText}`}>
                        <span className="flex items-center gap-1 truncate">
                          <Sparkles className="w-2.5 h-2.5 flex-shrink-0" />
                          <span>{card.tag}</span>
                        </span>
                        <span className="text-slate-300 font-semibold flex-shrink-0">
                          {card.ctaLabel} →
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Strategic Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-cyan-500/35 hover:bg-slate-900/70 transition-all duration-300">
                <Target className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <span className="text-xs text-slate-300">
                  <strong className="text-white">National Quantum Mission Alignment:</strong> Accelerating sovereign capabilities in quantum hardware and software.
                </span>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-purple-500/35 hover:bg-slate-900/70 transition-all duration-300">
                <Lightbulb className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                <span className="text-xs text-slate-300">
                  <strong className="text-white">Interdisciplinary Cross-Pollination:</strong> Uniting physics, computer science, mathematics, and engineering.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
