"use client";

import React from "react";

export function QuantumEquationBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-white/95 backdrop-blur-md rounded-xl px-4 py-2.5 flex items-center gap-2 border border-[#dce6f7] shadow-[0_12px_30px_rgba(30,70,140,0.1)] animate-float ${className}`}
    >
      <span className="font-mono text-sm tracking-wider text-[#2563eb] font-bold">
        |ψ⟩ = α|0⟩ + β|1⟩
      </span>
    </div>
  );
}

export function QuantumCircuitBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-white/95 backdrop-blur-md rounded-xl p-3 border border-[#dce6f7] shadow-[0_12px_30px_rgba(30,70,140,0.1)] select-none ${className}`}
      style={{ animation: "float-subtle 7s ease-in-out infinite 1s" }}
    >
      <div className="flex flex-col gap-2 font-mono text-xs">
        {/* Qubit 0 with Hadamard and CNOT Control */}
        <div className="flex items-center gap-1.5 text-[#14264d]">
          <span className="text-[#2563eb] font-bold">|0⟩</span>
          <div className="w-3 h-[1px] bg-[#2563eb]/60" />
          <div className="w-6 h-6 rounded bg-[#eef4ff] border border-[#2563eb]/40 flex items-center justify-center text-[10px] font-bold text-[#0b1f4d]">
            H
          </div>
          <div className="w-4 h-[1px] bg-[#2563eb]/60" />
          <div className="relative flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#2563eb] shadow-[0_0_6px_rgba(37,99,235,0.5)]" />
            <div className="absolute top-2 w-[1px] h-6 bg-[#2563eb]/70" />
          </div>
          <div className="w-4 h-[1px] bg-[#2563eb]/60" />
        </div>

        {/* Qubit 1 with CNOT Target */}
        <div className="flex items-center gap-1.5 text-[#14264d] mt-1">
          <span className="text-[#7c5cff] font-bold">|0⟩</span>
          <div className="w-13 h-[1px] bg-[#7c5cff]/60" />
          <div className="w-5 h-5 rounded-full border border-[#7c5cff] bg-[#f2efff] flex items-center justify-center text-[#7c5cff] font-bold text-xs">
            ⊕
          </div>
          <div className="w-4 h-[1px] bg-[#7c5cff]/60" />
        </div>
      </div>
    </div>
  );
}

export function QuantumProcessorBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-white/95 backdrop-blur-md rounded-2xl p-3 border border-[#dce6f7] flex items-center justify-center shadow-[0_12px_30px_rgba(30,70,140,0.1)] ${className}`}
      style={{ animation: "float-subtle 8s ease-in-out infinite 2s" }}
    >
      <div className="relative w-12 h-12 rounded-xl bg-[#0b1f4d] border border-[#2563eb]/60 flex items-center justify-center shadow-sm">
        {/* Radiating Chip Pins */}
        <div className="absolute -top-1.5 left-2 right-2 flex justify-between">
          <div className="w-1 h-1.5 bg-[#2563eb]/70 rounded-full" />
          <div className="w-1 h-1.5 bg-[#2563eb]/70 rounded-full" />
          <div className="w-1 h-1.5 bg-[#2563eb]/70 rounded-full" />
        </div>
        <div className="absolute -bottom-1.5 left-2 right-2 flex justify-between">
          <div className="w-1 h-1.5 bg-[#2563eb]/70 rounded-full" />
          <div className="w-1 h-1.5 bg-[#2563eb]/70 rounded-full" />
          <div className="w-1 h-1.5 bg-[#2563eb]/70 rounded-full" />
        </div>
        <div className="absolute -left-1.5 top-2 bottom-2 flex flex-col justify-between">
          <div className="w-1.5 h-1 bg-[#7c5cff]/70 rounded-full" />
          <div className="w-1.5 h-1 bg-[#7c5cff]/70 rounded-full" />
          <div className="w-1.5 h-1 bg-[#7c5cff]/70 rounded-full" />
        </div>
        <div className="absolute -right-1.5 top-2 bottom-2 flex flex-col justify-between">
          <div className="w-1.5 h-1 bg-[#7c5cff]/70 rounded-full" />
          <div className="w-1.5 h-1 bg-[#7c5cff]/70 rounded-full" />
          <div className="w-1.5 h-1 bg-[#7c5cff]/70 rounded-full" />
        </div>

        <span className="font-mono font-black text-xl text-white">
          Q
        </span>
      </div>
    </div>
  );
}
