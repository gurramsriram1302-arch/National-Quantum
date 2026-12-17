"use client";

import React, { useState, useEffect } from "react";
import VignanLogo from "./VignanLogo";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Tracks", href: "#tracks" },
  { name: "Speakers", href: "#speakers" },
  { name: "Schedule", href: "#schedule" },
  { name: "Registration", href: "#registration" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/92 backdrop-blur-md border-b border-[#dce6f7] py-3 shadow-[0_8px_28px_rgba(30,70,140,0.06)]"
          : "bg-white/90 backdrop-blur-md py-3.5 border-b border-[#dce6f7]/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo & University Identity */}
        <a href="#hero" className="transition-opacity hover:opacity-90">
          <VignanLogo variant="light" />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                  isActive
                    ? "text-[#2563eb] bg-[#eef4ff]"
                    : "text-[#52627e] hover:text-[#2563eb] hover:bg-[#f7f9ff]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#registration"
            className="btn-royal text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-1.5"
          >
            <span>Register</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-[#0b1f4d] hover:bg-[#f4f7ff] transition-colors border border-[#e2eaf7] bg-white"
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#dce6f7] px-6 py-5 mt-2 flex flex-col gap-1 shadow-[0_18px_30px_rgba(20,50,100,0.08)]">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors border-b border-[#eef2f8] last:border-b-0 ${
                  isActive
                    ? "text-[#2563eb] bg-[#eef4ff]"
                    : "text-[#14264d] hover:text-[#2563eb] hover:bg-[#f7f9ff]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <div className="pt-3 flex items-center">
            <a
              href="#registration"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-royal text-xs font-bold px-4 py-3 rounded-lg flex items-center justify-center gap-1.5"
            >
              <span>Register Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
