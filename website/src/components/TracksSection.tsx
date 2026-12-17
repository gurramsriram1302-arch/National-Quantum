"use client";

import React, { useState } from "react";
import {
  Layers,
  ArrowRight,
  X,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { TechnicalTrack } from "@/lib/types";
import {
  AlgorithmLatticeVisual,
  HardwareChipVisual,
  QuantumLayersVisual,
  NeuralNetworkVisual,
  EntangledQubitsVisual,
} from "./InteractiveTrackVisual";
import HeroQuantumWave from "./HeroQuantumWave";

const TRACKS_DATA: TechnicalTrack[] = [
  {
    id: 1,
    title: "Quantum Algorithms & Complexity",
    subtitle: "Theoretical Foundations & Quantum Advantage",
    description:
      "Algorithms, complexity theory, oracle constructions and quantum computational bounds.",
    topics: [
      "Quantum Fourier Transform and Shor-based variations",
      "Grover Search and Quantum Amplitude Amplification",
      "Variational Quantum Eigensolvers (VQE) and QAOA",
      "Quantum Walk models and Hamiltonian Simulation",
      "BQP Complexity classes and Quantum Supremacy limits",
      "Oracle-based lower bounds and query complexity",
    ],
    iconType: "algorithms",
    accentColor: "from-cyan-500/25 to-blue-600/35",
  },
  {
    id: 2,
    title: "Quantum Hardware, QEC & Software",
    subtitle: "Physical Platforms, Fault-Tolerance & Compilers",
    description:
      "Quantum hardware platforms, quantum error correction, compilers and software stacks.",
    topics: [
      "Superconducting transmon qubit architectures",
      "Trapped-ion, neutral atom, and photonic quantum processors",
      "Surface codes, Bacon-Shor codes, and color codes",
      "Fault-tolerant threshold theorems and magic state distillation",
      "Quantum transpilers, pulse-level control, and circuit optimization",
      "Qiskit, Cirq, PennyLane, and open-source quantum toolchains",
    ],
    iconType: "hardware",
    accentColor: "from-purple-500/25 to-indigo-600/35",
  },
  {
    id: 3,
    title: "Quantum Applications",
    subtitle: "Domain-Specific Breakthroughs & Industrial Use-Cases",
    description:
      "Applications in chemistry, optimization, sensing, finance, materials and other domain-specific area.",
    topics: [
      "Molecular dynamics simulation and catalyst discovery",
      "High-temperature superconductor and battery materials discovery",
      "Combinatorial logistics, route optimization, and supply chain",
      "Portfolio optimization, risk modeling, and arbitrage in finance",
      "Quantum gravimetry, magnetometry, and atomic clocks",
      "Energy grid management and aerospace aerodynamics simulation",
    ],
    iconType: "applications",
    accentColor: "from-blue-500/25 to-cyan-600/35",
  },
  {
    id: 4,
    title: "Quantum Machine Learning",
    subtitle: "Hybrid Quantum-Classical AI & Data Models",
    description:
      "Quantum machine learning models, algorithms and hybrid quantum-classical approaches.",
    topics: [
      "Parameterized Quantum Circuits (PQC) and Quantum Neural Networks",
      "Quantum Kernel Methods and Quantum Support Vector Machines",
      "Barren plateaus mitigation and barren landscape diagnostics",
      "Quantum Generative Adversarial Networks (QGANs)",
      "Quantum Reinforcement Learning for dynamic decision making",
      "Hybrid classical-quantum foundation models",
    ],
    iconType: "ml",
    accentColor: "from-indigo-500/25 to-purple-600/35",
  },
  {
    id: 5,
    title: "Quantum Communication & Cryptography",
    subtitle: "Quantum Internet, Entanglement & Post-Quantum Security",
    description:
      "Quantum key distribution, secure communication, quantum networks and post-quantum aspects.",
    topics: [
      "Discrete-variable and continuous-variable Quantum Key Distribution (QKD)",
      "Satellite-to-ground quantum communications and space payloads",
      "Quantum repeaters and quantum memory interfaces",
      "Quantum teleportation protocols and entanglement swapping",
      "NIST Post-Quantum Cryptography (PQC) transition frameworks",
      "Lattice-based, code-based, and isogeny-based quantum resistance",
    ],
    iconType: "communication",
    accentColor: "from-sky-500/25 to-violet-600/35",
  },
];

const TRACK_PALETTES: Record<
  number,
  {
    stageBg: string;
    borderActive: string;
    badgeBg: string;
    badgeText: string;
    titleHover: string;
    btnActive: string;
    ringTint: string;
  }
> = {
  1: {
    stageBg: "bg-[#edf3ff] border-[#dce6f7]",
    borderActive: "border-[#2563eb]",
    badgeBg: "bg-[#edf3ff]",
    badgeText: "text-[#2563eb]",
    titleHover: "text-[#2563eb]",
    btnActive: "bg-[#2563eb] text-white border-[#2563eb]",
    ringTint: "text-[#2563eb]",
  },
  2: {
    stageBg: "bg-[#f2efff] border-[#e2dafc]",
    borderActive: "border-[#7c5cff]",
    badgeBg: "bg-[#f2efff]",
    badgeText: "text-[#7c5cff]",
    titleHover: "text-[#7c5cff]",
    btnActive: "bg-[#7c5cff] text-white border-[#7c5cff]",
    ringTint: "text-[#7c5cff]",
  },
  3: {
    stageBg: "bg-[#e9faff] border-[#cdeef7]",
    borderActive: "border-[#26a9c9]",
    badgeBg: "bg-[#e9faff]",
    badgeText: "text-[#26a9c9]",
    titleHover: "text-[#26a9c9]",
    btnActive: "bg-[#26a9c9] text-white border-[#26a9c9]",
    ringTint: "text-[#26a9c9]",
  },
  4: {
    stageBg: "bg-[#eaf8f3] border-[#ccead9]",
    borderActive: "border-[#27a78a]",
    badgeBg: "bg-[#eaf8f3]",
    badgeText: "text-[#27a78a]",
    titleHover: "text-[#27a78a]",
    btnActive: "bg-[#27a78a] text-white border-[#27a78a]",
    ringTint: "text-[#27a78a]",
  },
  5: {
    stageBg: "bg-[#fff6e8] border-[#f5e1bf]",
    borderActive: "border-[#c68b2e]",
    badgeBg: "bg-[#fff6e8]",
    badgeText: "text-[#c68b2e]",
    titleHover: "text-[#c68b2e]",
    btnActive: "bg-[#c68b2e] text-white border-[#c68b2e]",
    ringTint: "text-[#c68b2e]",
  },
};

export default function TracksSection() {
  const [selectedTrack, setSelectedTrack] = useState<TechnicalTrack | null>(null);
  const [hoveredTrackId, setHoveredTrackId] = useState<number | null>(null);

  return (
    <section id="tracks" className="relative py-24 overflow-hidden bg-white border-t border-[#e5ebf7]">
      {/* Undulating Wavy Quantum Ribbon across the top of Tracks (Kept in place!) */}
      <div className="absolute top-0 left-0 right-0 opacity-60 pointer-events-none">
        <HeroQuantumWave height={150} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (Reference 02 / Technical Tracks Style) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-bold font-display uppercase tracking-[0.16em] text-[#2563eb] mb-3">
              <Layers className="w-3.5 h-3.5 text-[#2563eb]" />
              <span>02 / Technical Tracks</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0b1f4d] tracking-[-0.04em] leading-[1.15]">
              Five focused tracks. <br />
              <span className="text-[#2563eb]">One quantum frontier.</span>
            </h2>
          </div>

          <div className="max-w-md space-y-2">
            <p className="text-sm text-[#687894] leading-relaxed">
              The symposium will feature technical sessions across five thematic tracks, covering foundational advances, enabling technologies and real-world applications.
            </p>
            <p className="inline-block text-[11px] font-mono text-[#2563eb] bg-[#eef4ff] px-3 py-1 rounded-full border border-[#dce6f7]">
              Hover any track card to trigger its interactive quantum simulation
            </p>
          </div>
        </div>

        {/* 5 Track Cards Grid with Custom Interactive Hover Simulations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {TRACKS_DATA.map((track) => {
            const isHovered = hoveredTrackId === track.id;
            const palette = TRACK_PALETTES[track.id] || TRACK_PALETTES[1];

            return (
              <div
                key={track.id}
                onMouseEnter={() => setHoveredTrackId(track.id)}
                onMouseLeave={() => setHoveredTrackId(null)}
                onClick={() => setSelectedTrack(track)}
                className={`bg-gradient-to-br from-white to-[#f8faff] rounded-[14px] p-5 flex flex-col justify-between cursor-pointer border transition-all duration-300 group relative overflow-hidden ${
                  isHovered
                    ? `${palette.borderActive} shadow-[0_18px_55px_rgba(30,70,140,0.09)] -translate-y-1.5`
                    : "border-[#e3eaf6] hover:border-[#c6d6f5]"
                }`}
              >
                {/* Subtle corner concentric watermark matching reference .track-card:after */}
                <div
                  className={`absolute -right-14 top-20 w-32 h-32 rounded-full border border-current opacity-[0.07] pointer-events-none ${palette.ringTint}`}
                  style={{
                    boxShadow: "0 0 0 14px currentColor, 0 0 0 28px currentColor",
                  }}
                />

                <div className="relative z-10">
                  {/* Top track number pill */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display text-xs font-bold text-[#8b9ab3]">
                      0{track.id}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${palette.badgeBg} ${palette.badgeText}`}
                    >
                      Track 0{track.id}
                    </span>
                  </div>

                  {/* Interactive Visual Canvas Container (Kept in place!) */}
                  <div
                    className={`mb-4 flex items-center justify-center p-2 rounded-xl border transition-colors ${palette.stageBg}`}
                  >
                    {track.id === 1 && (
                      <AlgorithmLatticeVisual isHovered={isHovered} />
                    )}
                    {track.id === 2 && (
                      <HardwareChipVisual isHovered={isHovered} />
                    )}
                    {track.id === 3 && (
                      <QuantumLayersVisual isHovered={isHovered} />
                    )}
                    {track.id === 4 && (
                      <NeuralNetworkVisual isHovered={isHovered} />
                    )}
                    {track.id === 5 && (
                      <EntangledQubitsVisual isHovered={isHovered} />
                    )}
                  </div>

                  {/* Title */}
                  <h3
                    className={`font-display text-base font-bold leading-snug mb-2 transition-colors ${
                      isHovered ? palette.titleHover : "text-[#0b1f4d]"
                    }`}
                  >
                    {track.title}
                  </h3>

                  {/* Short description */}
                  <p className="text-xs text-[#687894] leading-relaxed">
                    {track.description}
                  </p>
                </div>

                {/* Bottom Action Arrow Pill */}
                <div className="pt-4 flex items-center justify-between border-t border-[#e8eef9] mt-4 relative z-10">
                  <span className={`text-[11px] font-display font-bold tracking-wide ${palette.badgeText}`}>
                    Explore Topics
                  </span>

                  <div
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                      isHovered
                        ? `${palette.btnActive} -rotate-45 shadow-sm`
                        : "bg-white text-[#687894] border-[#dce6f7]"
                    }`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Track Details Modal */}
      {selectedTrack && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b1f4d]/45 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedTrack(null)}
        >
          <div
            className="bg-white max-w-xl w-full rounded-3xl p-6 sm:p-8 border border-[#dce6f7] shadow-[0_24px_70px_rgba(11,31,77,0.22)] relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedTrack(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-[#687894] hover:text-[#0b1f4d] hover:bg-[#f4f7ff] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-4 mb-5">
              <div className="p-2.5 rounded-2xl bg-[#f4f7ff] border border-[#dce6f7] flex-shrink-0">
                {selectedTrack.id === 1 && <AlgorithmLatticeVisual isHovered={true} />}
                {selectedTrack.id === 2 && <HardwareChipVisual isHovered={true} />}
                {selectedTrack.id === 3 && <QuantumLayersVisual isHovered={true} />}
                {selectedTrack.id === 4 && <NeuralNetworkVisual isHovered={true} />}
                {selectedTrack.id === 5 && <EntangledQubitsVisual isHovered={true} />}
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-[#2563eb] uppercase tracking-widest">
                  Track 0{selectedTrack.id}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b1f4d]">
                  {selectedTrack.title}
                </h3>
                <p className="text-xs text-[#7c5cff] font-semibold mt-0.5">
                  {selectedTrack.subtitle}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#687894] mb-6 leading-relaxed">
              {selectedTrack.description}
            </p>

            {/* In-depth Scope & Topics */}
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0b1f4d] mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#2563eb]" />
              <span>Key Topics &amp; Research Themes</span>
            </h4>

            <div className="space-y-2 mb-6 max-h-60 overflow-y-auto pr-1">
              {selectedTrack.topics.map((t, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#f7f9ff] border border-[#e5ebf7]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#2563eb] mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-[#14264d] font-medium">{t}</span>
                </div>
              ))}
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-[#e5ebf7]">
              <span className="text-[11px] text-[#687894] font-mono">
                Symposium Thematic Track
              </span>
              <a
                href="#registration"
                onClick={() => setSelectedTrack(null)}
                className="btn-royal text-xs font-bold px-5 py-2.5 rounded-lg"
              >
                Register For This Track
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
