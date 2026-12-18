"use client";

import React from "react";
import Image from "next/image";
import {
  Sparkles,
  CheckCircle2,
  Building2,
} from "lucide-react";
import MiniQuantumSphere from "./MiniQuantumSphere";
import PsiProcessorChip from "./PsiProcessorChip";

interface ConfirmedSpeaker {
  id: string;
  name: string;
  designation: string;
  affiliation?: string;
  specialization?: string;
  roleLabel: string;
  imageSrc: string;
  accent: "cyan" | "purple";
}

const CONFIRMED_SPEAKERS: ConfirmedSpeaker[] = [
  {
    id: "kapil-kumar-soni",
    name: "Dr. Kapil Kumar Soni",
    designation: "Assistant Professor, Dept. of IT",
    affiliation: "NIT, Raipur",
    roleLabel: "Resource Person",
    imageSrc: "/images/speakers/dr-kapil-kumar-soni.jpg",
    accent: "cyan",
  },
  {
    id: "kumar-gautam",
    name: "Dr. Kumar Gautam",
    designation: "Founder CEO, QRACE and Egreen Quanta",
    affiliation: "RMoC (AIM–NITI Aayog)",
    roleLabel: "Resource Person",
    imageSrc: "/images/speakers/dr-kumar-gautam.png",
    accent: "purple",
  },
  {
    id: "ravi-a",
    name: "Dr. Ravi A",
    designation: "HoD - ECE, School of Engineering & Technology",
    affiliation: "MANUU, Darbhanga",
    roleLabel: "Resource Person",
    imageSrc: "/images/speakers/dr-ravi-a.jpg",
    accent: "cyan",
  },
  {
    id: "gv-eswara-rao",
    name: "Dr. G.V. Eswara Rao",
    designation: "Assistant Professor",
    specialization: "Quantum Machine Learning, Medical Imaging, Computer Vision & AI",
    roleLabel: "Resource Person",
    imageSrc: "/images/speakers/dr-gv-eswara-rao.jpg",
    accent: "purple",
  },
];

interface LeadershipMember {
  name: string;
  designation: string;
  imageSrc: string;
}

interface LeadershipGroup {
  id: string;
  title: string;
  members: LeadershipMember[];
  columns: 2 | 3;
}

const LEADERSHIP_GROUPS: LeadershipGroup[] = [
  {
    id: "chief-patrons",
    title: "Chief Patrons",
    columns: 3,
    members: [
      {
        name: "Dr. Lavu Rathaiah",
        designation: "Chairman of Vignan Groups",
        imageSrc: "/images/leadership/lavu-rathaiah.png",
      },
      {
        name: "Sri. Lavu Srikrishna Devarayulu",
        designation: "Vice-Chairman, VFSTR",
        imageSrc: "/images/leadership/lavu-srikrishna-devarayulu.png",
      },
      {
        name: "Dr. Meghana",
        designation: "CEO, VFSTR",
        imageSrc: "/images/leadership/meghana.png",
      },
    ],
  },
  {
    id: "patrons",
    title: "Patrons",
    columns: 3,
    members: [
      {
        name: "Prof. P. Subba Rao",
        designation: "Chancellor, VFSTR",
        imageSrc: "/images/leadership/subba-rao.png",
      },
      {
        name: "Prof. K.V. Krishna Kishore",
        designation: "Vice Chancellor, VFSTR",
        imageSrc: "/images/leadership/krishna-kishore.png",
      },
      {
        name: "Prof. P.M.V Rao",
        designation: "Registrar, VFSTR",
        imageSrc: "/images/leadership/pmv-rao.png",
      },
    ],
  },
  {
    id: "programme-chair",
    title: "Programme Chair",
    columns: 2,
    members: [
      {
        name: "Dr. S.V. Phani Kumar",
        designation: "Professor & HoD, CSE",
        imageSrc: "/images/leadership/phani-kumar.png",
      },
      {
        name: "Dr. S. Deva Kumar",
        designation: "Associate Professor & Deputy HoD, CSE",
        imageSrc: "/images/leadership/deva-kumar.png",
      },
    ],
  },
];

interface Convener {
  id: string;
  role: string;
  name: string;
  designation: string;
  imageSrc: string;
}

const CONVENERS: Convener[] = [
  {
    id: "veeranjaneyulu",
    role: "Convener",
    name: "Dr J. Veeranjaneyulu",
    designation: "Associate Professor",
    imageSrc: "/images/leadership/j-veeranjaneyulu.png",
  },
  {
    id: "rajesh",
    role: "Convener",
    name: "Dr T.R.RAJESH",
    designation: "Associate Professor",
    imageSrc: "/images/leadership/tr-rajesh.png",
  },
  {
    id: "bhaskaru-obulapu",
    role: "Co-Convener",
    name: "Dr BHASKARU OBULAPU",
    designation: "Associate Professor",
    imageSrc: "/images/leadership/bhaskaru-obulapu.png",
  },
  {
    id: "md-oqail-ahmad",
    role: "Co-Convener",
    name: "Dr MD OQAIL AHMAD",
    designation: "Assistant Professor",
    imageSrc: "/images/leadership/md-oqail-ahmad.png",
  },
  {
    id: "prashant-upadhyay",
    role: "Co-Convener",
    name: "Dr Prashant Upadhyay",
    designation: "Associate Professor",
    imageSrc: "/images/leadership/prashant-upadhyay.png",
  },
];

export default function SpeakersSection() {
  return (
    <section id="speakers" className="relative py-24 overflow-hidden bg-[#f7f9ff] border-t border-[#e5ebf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title Area with Top-Left Sphere & Top-Right |Ψ⟩ Chip (Kept in exact place!) */}
        <div className="relative flex items-center justify-between mb-14">
          {/* Top-Left: Rotating Quantum Sphere */}
          <div className="hidden lg:block absolute -left-6 -top-10 opacity-90 hover:opacity-100 transition-opacity">
            <MiniQuantumSphere size={140} />
          </div>

          {/* Central Section Header */}
          <div className="flex flex-col items-center text-center mx-auto max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#eef4ff] border border-[#dce6f7] text-[#2563eb] text-[10px] font-bold font-display uppercase tracking-[0.16em] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38b99c] shadow-[0_0_0_3px_rgba(56,185,156,0.16)]" />
              <span>03 / Speakers &amp; Guests</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0b1f4d] tracking-[-0.04em]">
              Voices shaping{" "}
              <span className="text-[#2563eb]">
                the conversation.
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#687894] leading-relaxed">
              Eminent experts and thought leaders from academia, research and industry will share insights into the advances and future of quantum computing.
            </p>
          </div>

          {/* Top-Right: Isometric Glowing |Ψ⟩ Chip */}
          <div className="hidden lg:block absolute -right-6 -top-12 opacity-90 hover:opacity-100 transition-opacity">
            <PsiProcessorChip size={150} />
          </div>
        </div>

        {/* Confirmed Resource Persons & Speakers Showcase */}
        <div className="mb-14">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-7">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf8f3] border border-[#cbead9] text-[#27a78a] text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#27a78a]" />
              <span>Confirmed Resource Persons</span>
            </span>
            <span className="text-xs font-mono text-[#687894]">
              • More speakers yet to be announced
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
            {CONFIRMED_SPEAKERS.map((speaker) => {
              const isBlue = speaker.accent === "cyan";
              return (
                <div
                  key={speaker.id}
                  className={`bg-white rounded-2xl p-6 flex flex-col items-center text-center border transition-all duration-300 group hover:-translate-y-1.5 hover:shadow-[0_18px_55px_rgba(30,70,140,0.09)] relative overflow-hidden ${
                    isBlue
                      ? "border-[#e5ebf7] hover:border-[#b5cdfa]"
                      : "border-[#e5ebf7] hover:border-[#cfc2ff]"
                  }`}
                >
                  {/* Top subtle color wash matching reference .speaker-art */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-28 pointer-events-none ${
                      isBlue
                        ? "bg-gradient-to-b from-[#edf3ff] to-transparent"
                        : "bg-gradient-to-b from-[#f2efff] to-transparent"
                    }`}
                  />

                  {/* Role Badge */}
                  <span
                    className={`relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider mb-5 border ${
                      isBlue
                        ? "bg-white border-[#dce6f7] text-[#2563eb]"
                        : "bg-white border-[#e2dafc] text-[#7c5cff]"
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{speaker.roleLabel}</span>
                  </span>

                  {/* Circular Portrait with Orbiting Quantum Ring */}
                  <div className="relative z-10 w-32 h-32 mb-5 flex items-center justify-center">
                    <div
                      className={`absolute -inset-2 rounded-full border border-dashed transition-all duration-500 ${
                        isBlue
                          ? "border-[#2563eb]/30 group-hover:border-[#2563eb]/70"
                          : "border-[#7c5cff]/30 group-hover:border-[#7c5cff]/70"
                      } group-hover:animate-[spin_10s_linear_infinite]`}
                    />
                    <div
                      className={`relative w-32 h-32 rounded-full overflow-hidden border-2 bg-white shadow-sm ${
                        isBlue
                          ? "border-[#2563eb]/50"
                          : "border-[#7c5cff]/50"
                      }`}
                    >
                      <Image
                        src={speaker.imageSrc}
                        alt={speaker.name}
                        width={256}
                        height={256}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Speaker Name & Affiliation / Specialization */}
                  <h3 className="font-display text-base font-bold text-[#0b1f4d] tracking-tight group-hover:text-[#2563eb] transition-colors relative z-10">
                    {speaker.name}
                  </h3>
                  <p className="text-xs text-[#687894] mt-1.5 leading-snug relative z-10">
                    {speaker.designation}
                  </p>
                  {speaker.affiliation && (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#f4f7ff] border border-[#e5ebf7] text-xs font-semibold text-[#14264d] relative z-10">
                      <Building2
                        className={`w-3.5 h-3.5 flex-shrink-0 ${
                          isBlue ? "text-[#2563eb]" : "text-[#7c5cff]"
                        }`}
                      />
                      <span>{speaker.affiliation}</span>
                    </div>
                  )}
                  {speaker.specialization && (
                    <div className="mt-3 px-3 py-2 rounded-xl bg-[#f4f7ff] border border-[#e5ebf7] text-[11px] text-[#687894] leading-relaxed relative z-10">
                      <span className="font-mono uppercase text-[9px] font-bold tracking-wider text-[#7c5cff] block mb-0.5">
                        Specialization
                      </span>
                      <span className="text-[#14264d]">{speaker.specialization}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Symposium leadership */}
        <div className="space-y-7 mb-10">
          {LEADERSHIP_GROUPS.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="bg-white rounded-3xl p-5 sm:p-8 border border-[#e5ebf7] shadow-[0_10px_30px_rgba(30,70,140,0.04)]"
            >
              <div className="flex flex-col items-center mb-6">
                <h3
                  id={`${group.id}-heading`}
                  className="font-display text-xl sm:text-2xl font-bold text-[#0b1f4d] text-center"
                >
                  {group.title}
                </h3>
                <span className="mt-2.5 h-1 w-12 rounded-full bg-[#2563eb]" />
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  group.columns === 3
                    ? "lg:grid-cols-3"
                    : "lg:grid-cols-2 max-w-4xl mx-auto"
                } gap-4 sm:gap-5`}
              >
                {group.members.map((member) => (
                  <article
                    key={member.name}
                    className="symposium-card-hover rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center border border-[#e5ebf7] bg-[#f9fbff] group"
                  >
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#dce6f7] shadow-sm bg-white">
                      <Image
                        src={member.imageSrc}
                        alt={member.name}
                        width={256}
                        height={256}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h4 className="font-display mt-4 text-base sm:text-lg font-bold text-[#0b1f4d] tracking-tight">
                      {member.name}
                    </h4>
                    <p className="mt-1 text-sm text-[#687894] leading-relaxed">
                      {member.designation}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section
          aria-labelledby="conveners-heading"
          className="bg-white rounded-3xl p-5 sm:p-8 border border-[#e5ebf7] shadow-[0_10px_30px_rgba(30,70,140,0.04)]"
        >
          <div className="flex flex-col items-center mb-6">
            <h3
              id="conveners-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#0b1f4d] text-center"
            >
              Convener &amp; Co-Conveners
            </h3>
            <span className="mt-2.5 h-1 w-12 rounded-full bg-[#2563eb]" />
          </div>

          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto w-full gap-4 sm:gap-5">
              {CONVENERS.filter((convener) => convener.role === "Convener").map((convener) => (
                <article
                  key={convener.id}
                  className="symposium-card-hover rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center border border-[#e5ebf7] bg-[#f9fbff] group"
                >
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#dce6f7] shadow-sm bg-white">
                    <Image
                      src={convener.imageSrc}
                      alt={convener.name}
                      width={256}
                      height={256}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-xs font-mono font-bold uppercase tracking-wider text-[#2563eb]">
                    {convener.role}
                  </p>
                  <h4 className="font-display mt-1 text-base sm:text-lg font-bold text-[#0b1f4d] tracking-tight">
                    {convener.name}
                  </h4>
                  <p className="mt-1 text-sm text-[#687894]">
                    {convener.designation}
                  </p>
                </article>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {CONVENERS.filter((convener) => convener.role === "Co-Convener").map((convener) => (
                <article
                  key={convener.id}
                  className="symposium-card-hover rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center border border-[#e5ebf7] bg-[#f9fbff] group"
                >
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#dce6f7] shadow-sm bg-white">
                    <Image
                      src={convener.imageSrc}
                      alt={convener.name}
                      width={256}
                      height={256}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-xs font-mono font-bold uppercase tracking-wider text-[#2563eb]">
                    {convener.role}
                  </p>
                  <h4 className="font-display mt-1 text-base sm:text-lg font-bold text-[#0b1f4d] tracking-tight">
                    {convener.name}
                  </h4>
                  <p className="mt-1 text-sm text-[#687894]">
                    {convener.designation}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
