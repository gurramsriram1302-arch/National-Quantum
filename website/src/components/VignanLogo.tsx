import React from "react";

interface VignanLogoProps {
  className?: string;
  showSubtitle?: boolean;
  variant?: "light" | "dark";
}

export default function VignanLogo({
  className = "",
  showSubtitle = true,
  variant = "light",
}: VignanLogoProps) {
  const isDark = variant === "dark";

  return (
    <div className={`flex items-center gap-3.5 select-none ${className}`}>
      {/* Official Vignan University Logo */}
      <div
        className={`relative rounded-xl px-2.5 py-1 flex items-center justify-center transition-transform duration-200 hover:scale-[1.02] ${
          isDark
            ? "bg-white/95 border border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.12)]"
            : "bg-white border border-[#dce6f7] shadow-[0_4px_14px_rgba(30,70,140,0.06)]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/vignan-logo.png"
          alt="Vignan's Foundation for Science, Technology & Research Logo"
          className="h-8 sm:h-9 w-auto object-contain"
        />
      </div>

      {/* Divider and Symposium Title */}
      {showSubtitle && (
        <div
          className={`hidden lg:flex items-center gap-3 pl-3 border-l ${
            isDark ? "border-white/20" : "border-[#dce6f7]"
          }`}
        >
          <div className="flex flex-col">
            <span
              className={`text-[10px] font-bold tracking-[0.14em] uppercase font-display ${
                isDark ? "text-[#9cb8ff]" : "text-[#2563eb]"
              }`}
            >
              National Symposium on
            </span>
            <span
              className={`text-xs font-bold tracking-tight font-display ${
                isDark ? "text-white" : "text-[#0b1f4d]"
              }`}
            >
              Quantum Computing, Applications and Algorithms
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
