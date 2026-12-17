"use client";

import React from "react";
import VignanLogo from "./VignanLogo";
import { Calendar, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <>
      {/* Reference Closing CTA Banner */}
      <section className="closing-cta-banner py-20 relative overflow-hidden">
        <div
          className="hidden sm:block absolute right-[12%] -top-36 w-[420px] h-[420px] rounded-full border border-[#98b3ff]/25 pointer-events-none"
          style={{
            boxShadow:
              "0 0 0 35px rgba(152,179,255,0.035), 0 0 0 75px rgba(152,179,255,0.025)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="font-display text-[10px] font-bold tracking-[0.16em] uppercase text-[#a9c4ff] mb-4">
            THE QUANTUM FRONTIER AWAITS
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-[-0.04em] leading-tight mb-7 max-w-2xl">
            Curiosity is the <br />
            beginning of discovery.
          </h2>
          <a
            href="#registration"
            className="inline-flex items-center gap-3 bg-white text-[#0b1f4d] hover:bg-[#f4f7ff] text-xs sm:text-sm font-bold px-6 py-3.5 rounded-lg shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <span>Register Now</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="relative bg-[#091a40] text-[#a8b8d3] pt-14 pb-10 overflow-hidden text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12">
            {/* Col 1: University & Event Branding */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <VignanLogo showSubtitle={false} variant="dark" />
              <p className="text-[#a8b8d3] text-xs sm:text-sm leading-relaxed max-w-sm mt-1">
                National Symposium on Quantum Computing, Applications and Algorithms (NSQC 2026). A premiere academic and technical gathering hosted by{" "}
                <span className="text-white font-semibold">
                  Vignan&apos;s Foundation for Science, Technology &amp; Research
                </span>.
              </p>

              <div className="flex flex-col gap-2 pt-1 text-[#c3d2ed]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#9cb8ff]" />
                  <span className="font-semibold text-white">28–29 December 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#a994ff]" />
                  <span>Vadlamudi, Guntur – 522 213, Andhra Pradesh, India</span>
                </div>
              </div>
            </div>

            {/* Col 2: Navigation Links */}
            <div className="md:col-span-3">
              <h4 className="font-display text-[11px] uppercase tracking-[0.14em] text-white font-bold mb-4">
                Symposium Links
              </h4>
              <ul className="space-y-2.5 text-[#a8b8d3]">
                <li>
                  <a href="#hero" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About the Symposium
                  </a>
                </li>
                <li>
                  <a href="#tracks" className="hover:text-white transition-colors">
                    Technical Tracks
                  </a>
                </li>
                <li>
                  <a href="#speakers" className="hover:text-white transition-colors">
                    Speakers &amp; Guests
                  </a>
                </li>
                <li>
                  <a href="#schedule" className="hover:text-white transition-colors">
                    Programme Schedule
                  </a>
                </li>
                <li>
                  <a href="#registration" className="hover:text-white transition-colors">
                    Delegate Registration
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact &amp; FAQs
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Technical Tracks */}
            <div className="md:col-span-4">
              <h4 className="font-display text-[11px] uppercase tracking-[0.14em] text-white font-bold mb-4">
                Thematic Tracks
              </h4>
              <ul className="space-y-2 text-[#a8b8d3] text-xs">
                <li>• Quantum Algorithms &amp; Complexity</li>
                <li>• Quantum Hardware, QEC &amp; Software</li>
                <li>• Quantum Applications &amp; Industry</li>
                <li>• Quantum Machine Learning (QML)</li>
                <li>• Quantum Communication &amp; Cryptography</li>
              </ul>

              <div className="mt-6 pt-4 border-t border-white/12">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#c3d2ed] hover:text-white transition-colors px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15"
                >
                  <ShieldCheck className="w-4 h-4 text-[#9cb8ff]" />
                  <span>Organiser Portal Login</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8496b6]">
            <p>
              &copy; 2026 Vignan&apos;s Foundation for Science, Technology &amp; Research. All rights reserved.
            </p>

            <div className="flex items-center gap-4">
              <span className="font-display font-semibold tracking-wider text-[#9cb8ff]">
                28—29 DECEMBER 2026
              </span>
              <a href="#hero" className="text-[#c3d2ed] hover:text-white transition-colors">
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
