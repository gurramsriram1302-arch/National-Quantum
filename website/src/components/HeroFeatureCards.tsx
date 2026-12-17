"use client";

import React, { useState } from "react";
import { Cpu, Layers, Atom, Share2, Sparkles, ArrowUpRight } from "lucide-react";

export default function HeroFeatureCards() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20 relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* ====================================================================
            CARD 1: Quantum Algorithms
        ==================================================================== */}
        <a
          href="#tracks"
          onMouseEnter={() => setHoveredIdx(0)}
          onMouseLeave={() => setHoveredIdx(null)}
          className={`bg-white/95 rounded-2xl p-4.5 flex flex-col justify-between border transition-all duration-300 group cursor-pointer relative overflow-hidden ${
            hoveredIdx === 0
              ? "border-[#2563eb] -translate-y-1.5 shadow-[0_18px_45px_rgba(37,99,235,0.14)]"
              : "border-[#e0e9f8] shadow-[0_10px_28px_rgba(40,78,140,0.06)] hover:border-[#b8cefa]"
          }`}
        >
          {hoveredIdx === 0 && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#2563eb] to-transparent" />
            </div>
          )}

          <div className="flex items-start gap-3.5 relative z-10">
            <div
              className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 transition-all duration-300 relative ${
                hoveredIdx === 0
                  ? "bg-[#2563eb] border-[#2563eb] text-white scale-105 shadow-[0_8px_18px_rgba(37,99,235,0.28)]"
                  : "bg-[#edf3ff] border-[#dce6f7] text-[#2563eb]"
              }`}
            >
              <Cpu className={`w-5 h-5 transition-transform duration-300 ${hoveredIdx === 0 ? "rotate-90 scale-110" : ""}`} />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h4
                  className={`font-display text-sm font-bold tracking-tight transition-colors ${
                    hoveredIdx === 0 ? "text-[#2563eb]" : "text-[#0b1f4d]"
                  }`}
                >
                  Quantum Algorithms
                </h4>
                <ArrowUpRight
                  className={`w-3.5 h-3.5 text-[#2563eb] transition-all ${
                    hoveredIdx === 0 ? "opacity-100 translate-x-0.5 -translate-y-0.5" : "opacity-0"
                  }`}
                />
              </div>

              <p className="text-xs text-[#687894] leading-snug mt-0.5">
                Foundations, complexity and new algorithmic paradigms
              </p>
            </div>
          </div>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              hoveredIdx === 0 ? "max-h-8 opacity-100 mt-3 pt-2 border-t border-[#e5ebf7]" : "max-h-0 opacity-0"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-[#2563eb] font-semibold">
              <span className="flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-[#2563eb]" />
                O(√N) Quadratic Speedup
              </span>
              <span className="text-[#0b1f4d]">Track 01 →</span>
            </div>
          </div>
        </a>

        {/* ====================================================================
            CARD 2: Quantum Hardware
        ==================================================================== */}
        <a
          href="#tracks"
          onMouseEnter={() => setHoveredIdx(1)}
          onMouseLeave={() => setHoveredIdx(null)}
          className={`bg-white/95 rounded-2xl p-4.5 flex flex-col justify-between border transition-all duration-300 group cursor-pointer relative overflow-hidden ${
            hoveredIdx === 1
              ? "border-[#7c5cff] -translate-y-1.5 shadow-[0_18px_45px_rgba(124,92,255,0.14)]"
              : "border-[#e0e9f8] shadow-[0_10px_28px_rgba(40,78,140,0.06)] hover:border-[#cfc2ff]"
          }`}
        >
          {hoveredIdx === 1 && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#7c5cff] to-transparent" />
            </div>
          )}

          <div className="flex items-start gap-3.5 relative z-10">
            <div
              className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 transition-all duration-300 relative ${
                hoveredIdx === 1
                  ? "bg-[#7c5cff] border-[#7c5cff] text-white scale-105 shadow-[0_8px_18px_rgba(124,92,255,0.28)]"
                  : "bg-[#f2efff] border-[#e2dafc] text-[#7c5cff]"
              }`}
            >
              <Layers
                className={`w-5 h-5 transition-transform duration-300 ${
                  hoveredIdx === 1 ? "-translate-y-0.5 scale-110" : ""
                }`}
              />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h4
                  className={`font-display text-sm font-bold tracking-tight transition-colors ${
                    hoveredIdx === 1 ? "text-[#7c5cff]" : "text-[#0b1f4d]"
                  }`}
                >
                  Quantum Hardware
                </h4>
                <ArrowUpRight
                  className={`w-3.5 h-3.5 text-[#7c5cff] transition-all ${
                    hoveredIdx === 1 ? "opacity-100 translate-x-0.5 -translate-y-0.5" : "opacity-0"
                  }`}
                />
              </div>

              <p className="text-xs text-[#687894] leading-snug mt-0.5">
                QEC, architectures and quantum software
              </p>
            </div>
          </div>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              hoveredIdx === 1 ? "max-h-8 opacity-100 mt-3 pt-2 border-t border-[#e5ebf7]" : "max-h-0 opacity-0"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-[#7c5cff] font-semibold">
              <span className="flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-[#7c5cff]" />
                15 mK Cryo-Stack &amp; QEC
              </span>
              <span className="text-[#0b1f4d]">Track 02 →</span>
            </div>
          </div>
        </a>

        {/* ====================================================================
            CARD 3: Applications
        ==================================================================== */}
        <a
          href="#tracks"
          onMouseEnter={() => setHoveredIdx(2)}
          onMouseLeave={() => setHoveredIdx(null)}
          className={`bg-white/95 rounded-2xl p-4.5 flex flex-col justify-between border transition-all duration-300 group cursor-pointer relative overflow-hidden ${
            hoveredIdx === 2
              ? "border-[#26a9c9] -translate-y-1.5 shadow-[0_18px_45px_rgba(38,169,201,0.14)]"
              : "border-[#e0e9f8] shadow-[0_10px_28px_rgba(40,78,140,0.06)] hover:border-[#b7e4f0]"
          }`}
        >
          {hoveredIdx === 2 && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#26a9c9] to-transparent" />
            </div>
          )}

          <div className="flex items-start gap-3.5 relative z-10">
            <div
              className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 transition-all duration-300 relative ${
                hoveredIdx === 2
                  ? "bg-[#26a9c9] border-[#26a9c9] text-white scale-105 shadow-[0_8px_18px_rgba(38,169,201,0.28)]"
                  : "bg-[#eafaff] border-[#cceef7] text-[#26a9c9]"
              }`}
            >
              <Atom
                className={`w-5 h-5 transition-transform duration-700 ${
                  hoveredIdx === 2 ? "rotate-180 scale-110" : ""
                }`}
              />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h4
                  className={`font-display text-sm font-bold tracking-tight transition-colors ${
                    hoveredIdx === 2 ? "text-[#26a9c9]" : "text-[#0b1f4d]"
                  }`}
                >
                  Applications
                </h4>
                <ArrowUpRight
                  className={`w-3.5 h-3.5 text-[#26a9c9] transition-all ${
                    hoveredIdx === 2 ? "opacity-100 translate-x-0.5 -translate-y-0.5" : "opacity-0"
                  }`}
                />
              </div>

              <p className="text-xs text-[#687894] leading-snug mt-0.5">
                From communication to computation and beyond
              </p>
            </div>
          </div>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              hoveredIdx === 2 ? "max-h-8 opacity-100 mt-3 pt-2 border-t border-[#e5ebf7]" : "max-h-0 opacity-0"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-[#26a9c9] font-semibold">
              <span className="flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-[#26a9c9]" />
                VQE • Drug Design • Finance
              </span>
              <span className="text-[#0b1f4d]">Track 03 →</span>
            </div>
          </div>
        </a>

        {/* ====================================================================
            CARD 4: Quantum Frontiers
        ==================================================================== */}
        <a
          href="#tracks"
          onMouseEnter={() => setHoveredIdx(3)}
          onMouseLeave={() => setHoveredIdx(null)}
          className={`bg-white/95 rounded-2xl p-4.5 flex flex-col justify-between border transition-all duration-300 group cursor-pointer relative overflow-hidden ${
            hoveredIdx === 3
              ? "border-[#27a78a] -translate-y-1.5 shadow-[0_18px_45px_rgba(39,167,138,0.14)]"
              : "border-[#e0e9f8] shadow-[0_10px_28px_rgba(40,78,140,0.06)] hover:border-[#b7e3d6]"
          }`}
        >
          {hoveredIdx === 3 && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#27a78a] to-transparent" />
            </div>
          )}

          <div className="flex items-start gap-3.5 relative z-10">
            <div
              className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 transition-all duration-300 relative ${
                hoveredIdx === 3
                  ? "bg-[#27a78a] border-[#27a78a] text-white scale-105 shadow-[0_8px_18px_rgba(39,167,138,0.28)]"
                  : "bg-[#eaf8f3] border-[#cbead9] text-[#27a78a]"
              }`}
            >
              <Share2
                className={`w-5 h-5 transition-transform duration-300 ${
                  hoveredIdx === 3 ? "scale-110 rotate-12" : ""
                }`}
              />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h4
                  className={`font-display text-sm font-bold tracking-tight transition-colors ${
                    hoveredIdx === 3 ? "text-[#27a78a]" : "text-[#0b1f4d]"
                  }`}
                >
                  Quantum Frontiers
                </h4>
                <ArrowUpRight
                  className={`w-3.5 h-3.5 text-[#27a78a] transition-all ${
                    hoveredIdx === 3 ? "opacity-100 translate-x-0.5 -translate-y-0.5" : "opacity-0"
                  }`}
                />
              </div>

              <p className="text-xs text-[#687894] leading-snug mt-0.5">
                ML, cryptography, sensing and real-world impact
              </p>
            </div>
          </div>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              hoveredIdx === 3 ? "max-h-8 opacity-100 mt-3 pt-2 border-t border-[#e5ebf7]" : "max-h-0 opacity-0"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-[#27a78a] font-semibold">
              <span className="flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-[#27a78a]" />
                QML • QKD • Quantum Net
              </span>
              <span className="text-[#0b1f4d]">Track 04 &amp; 05 →</span>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
