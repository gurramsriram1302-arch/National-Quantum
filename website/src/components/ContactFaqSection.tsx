"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Headphones,
  Mail,
  Phone,
  MapPin,
  Users,
  HelpCircle,
  ChevronDown,
} from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "Who can register for the symposium?",
    a: "The symposium is open to undergraduate and postgraduate students, research scholars, faculty members, academicians, scientists, industry professionals, and all individuals enthusiastic about quantum computing, algorithms, hardware, and emerging applications."
  },
  {
    q: "Is there a registration fee?",
    a: "Yes. Registration fee details for each participant category are being finalised by the university and will be announced shortly. No online payment is collected on this form at this stage; payment details will be shared on this website and with registered participants."
  },
  {
    q: "How will I receive my registration confirmation?",
    a: "Upon submitting the registration form, you immediately receive a verified Delegate Registration ID (e.g. NSQC-2026-XXXX) and a digital pass card that you can download or print. If automated email service is enabled, a confirmation email will also be dispatched."
  },
  {
    q: "Will certificates be provided to attendees?",
    a: "Yes. All registered attendees who participate in the technical sessions across both symposium days (28–29 December 2026) will be awarded an official Certificate of Participation issued by Vignan's Foundation for Science, Technology & Research."
  },
  {
    q: "Is accommodation provided for participants?",
    a: "No. Accommodation is NOT provided by the symposium or Vignan's Foundation for Science, Technology & Research. Outstation participants are requested to make their own stay and travel arrangements in Guntur or Vijayawada."
  },
  {
    q: "Where is the venue and how do I reach it?",
    a: "The symposium takes place at Vignan's Foundation for Science, Technology & Research campus in Vadlamudi, Guntur district, Andhra Pradesh (PIN: 522 213). The campus is well-connected by road and rail from Guntur Junction (15 km) and Vijayawada Railway Station / Airport (35 km)."
  }
];

const COORDINATORS = [
  { name: "G.Sri Ram", phone: "8688150840" },
  { name: "Divyanshu Raj", phone: "8809264126" },
  { name: "T.Srivalli", phone: "8309783707" },
  { name: "Nirmala", phone: "9603584365" },
  { name: "Sk.Reshma", phone: "9885366384" },
];

export default function ContactFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden bg-white border-t border-[#e5ebf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header (Reference 06 / Information Style) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-bold font-display uppercase tracking-[0.16em] text-[#2563eb] mb-3">
              <MessageSquare className="w-3.5 h-3.5 text-[#2563eb]" />
              <span>06 / Information &amp; Contact</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0b1f4d] tracking-[-0.04em] leading-[1.15]">
              Everything you need <br />
              <span className="text-[#2563eb]">to know.</span>
            </h2>
          </div>

          <p className="text-sm text-[#687894] max-w-md leading-relaxed">
            Get in touch with the organising team or find quick answers to common questions about the symposium.
          </p>
        </div>

        {/* Two Columns: Left Contact Us (Reference .contact-card), Right FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Us Card */}
          <div className="lg:col-span-5 bg-[#f1f5ff] rounded-2xl p-6 sm:p-8 border border-[#e1e9f8] relative overflow-hidden flex flex-col justify-between h-full">
            {/* Decorative V orbit watermark matching reference .contact-orbit */}
            <div className="hidden sm:grid place-items-center absolute -right-10 -top-10 w-40 h-40 rounded-full border border-[#cbd8f4] pointer-events-none opacity-65">
              <span className="font-display text-4xl font-semibold text-[#a3b9f2]">V</span>
            </div>

            <div className="relative z-10">
              {/* Card Title */}
              <div className="flex items-center gap-3 pb-5 mb-5 border-b border-[#dce6f7]">
                <div className="p-2.5 rounded-xl bg-white border border-[#dce6f7] text-[#2563eb]">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0b1f4d] tracking-tight">
                    Contact Us
                  </h3>
                  <p className="text-xs text-[#687894] font-mono">
                    Official Symposium Helpdesk
                  </p>
                </div>
              </div>

              {/* Contact Details List */}
              <div className="space-y-3">
                {/* Email */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-[#e2eaf8]">
                  <Mail className="w-5 h-5 text-[#2563eb] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8491a7] block">
                      Email Query Desk
                    </span>
                    <a
                      href="mailto:quantum2026@vignan.ac.in"
                      className="text-sm font-bold text-[#0b1f4d] hover:text-[#2563eb] transition-colors"
                    >
                      quantum2026@vignan.ac.in
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-[#e2eaf8]">
                  <Phone className="w-5 h-5 text-[#7c5cff] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8491a7] block">
                      Telephone Helpline
                    </span>
                    <div className="flex flex-col text-sm font-bold">
                      <a
                        href="tel:+918341985453"
                        className="text-[#0b1f4d] hover:text-[#2563eb] transition-colors"
                      >
                        +91 83419 85453
                      </a>
                      <a
                        href="tel:+919676560542"
                        className="text-[#0b1f4d] hover:text-[#2563eb] transition-colors"
                      >
                        +91 96765 60542
                      </a>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-[#e2eaf8]">
                  <MapPin className="w-5 h-5 text-[#2563eb] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8491a7] block">
                      Institution Campus &amp; Venue
                    </span>
                    <p className="text-xs sm:text-sm text-[#0b1f4d] leading-relaxed font-semibold">
                      Vignan&apos;s Foundation for Science, Technology &amp; Research
                    </p>
                    <p className="text-xs text-[#687894] mt-0.5">
                      Vadlamudi, Guntur – 522 213, Andhra Pradesh, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Coordinators */}
            <div className="relative z-10 mt-5 p-4 rounded-xl bg-white border border-[#dce6f7]">
              <div className="flex items-center gap-2 mb-3 text-[#2563eb]">
                <Users className="w-4 h-4" />
                <h4 className="font-display text-xs font-bold uppercase tracking-wider">
                  Coordinators
                </h4>
              </div>
              <ul className="space-y-2">
                {COORDINATORS.map((coordinator) => (
                  <li
                    key={coordinator.phone}
                    className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                  >
                    <span className="text-[#14264d] font-medium">{coordinator.name}</span>
                    <a
                      href={`tel:${coordinator.phone}`}
                      className="font-mono font-semibold text-[#2563eb] hover:text-[#1d4ed8] transition-colors whitespace-nowrap"
                    >
                      {coordinator.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Organising Committee Card */}
            <div className="relative z-10 mt-4 p-4 rounded-xl bg-[#eaf1ff] border border-[#dce6f7]">
              <div className="flex items-center gap-2 mb-1.5 text-[#0b1f4d]">
                <Users className="w-4 h-4 text-[#7c5cff]" />
                <h4 className="font-display text-xs font-bold uppercase tracking-wider">
                  Organising Committee
                </h4>
              </div>
              <p className="text-xs text-[#52627e] leading-relaxed">
                For registration, participation, and other symposium-related queries, please contact the organising team at the above official email.
              </p>
            </div>
          </div>

          {/* Right Column: Frequently Asked Questions Accordion */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#e5ebf7] shadow-[0_10px_30px_rgba(30,70,140,0.04)]">
            {/* Header */}
            <div className="flex items-center gap-3 pb-5 mb-5 border-b border-[#e5ebf5]">
              <div className="p-2.5 rounded-xl bg-[#f2efff] border border-[#e2dafc] text-[#7c5cff]">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#0b1f4d] tracking-tight">
                  Frequently Asked Questions
                </h3>
                <p className="text-xs text-[#687894] font-mono">
                  Everything you need to know about NSQC 2026
                </p>
              </div>
            </div>

            {/* Accordion List */}
            <div className="divide-y divide-[#e5ebf5] border-t border-b border-[#e5ebf5]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="transition-colors"
                  >
                    <button
                      onClick={() => toggleAccordion(idx)}
                      className="w-full text-left py-4 px-1 flex items-center justify-between gap-4 cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <span className={`font-display text-sm font-semibold tracking-tight transition-colors ${isOpen ? "text-[#2563eb]" : "text-[#0b1f4d] group-hover:text-[#2563eb]"}`}>
                        {item.q}
                      </span>
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 bg-[#eef4ff] text-[#2563eb]"
                            : "bg-[#f4f7ff] text-[#2563eb]"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-1 pb-4 text-xs sm:text-sm text-[#687894] leading-relaxed animate-in fade-in duration-200">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
