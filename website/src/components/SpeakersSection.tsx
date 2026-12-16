"use client";

import React from "react";
import Image from "next/image";
import {
  Users,
  Sparkles,
  CheckCircle2,
  Clock,
  Building2,
  Phone,
  Mail,
} from "lucide-react";
import MiniQuantumSphere from "./MiniQuantumSphere";
import PsiProcessorChip from "./PsiProcessorChip";

interface ConfirmedSpeaker {
  id: string;
  name: string;
  designation: string;
  affiliation: string;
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
  phone: string;
  email: string;
  imageSrc: string;
}

const CONVENERS: Convener[] = [
  {
    id: "veeranjaneyulu",
    role: "Convener",
    name: "Dr J. Veeranjaneyulu",
    designation: "Associate Professor",
    phone: "9492246551",
    email: "jangam.vfstr@gmail.com",
    imageSrc: "/images/leadership/j-veeranjaneyulu.png",
  },
  {
    id: "rajesh",
    role: "Co-Convener",
    name: "Dr T.R.RAJESH",
    designation: "Associate Professor",
    phone: "9676560542",
    email: "trr_cse@vignan.ac.in",
    imageSrc: "/images/leadership/tr-rajesh.png",
  },
  {
    id: "bhaskaru-obulapu",
    role: "Co-Convener",
    name: "Dr BHASKARU OBULAPU",
    designation: "Associate Professor",
    phone: "+91 63015 77419",
    email: "drob_it@vignan.ac.in",
    imageSrc: "/images/leadership/bhaskaru-obulapu.png",
  },
  {
    id: "md-oqail-ahmad",
    role: "Co-Convener",
    name: "Dr MD OQAIL AHMAD",
    designation: "Assistant Professor",
    phone: "1111111111",
    email: "drmoa@vignan.ac.in",
    imageSrc: "/images/leadership/md-oqail-ahmad.png",
  },
  {
    id: "prashant-upadhyay",
    role: "Co-Convener",
    name: "Dr Prashant Upadhyay",
    designation: "Associate Professor",
    phone: "9805406546",
    email: "drpu_cse@vignan.ac.in",
    imageSrc: "/images/leadership/prashant-upadhyay.png",
  },
];

export default function SpeakersSection() {
  return (
    <section id="speakers" className="relative py-24 overflow-hidden border-t border-slate-800/40">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/5 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/6 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title Area with Top-Left Sphere & Top-Right |Ψ⟩ Chip from Slide 3 */}
        <div className="relative flex items-center justify-between mb-16">
          {/* Top-Left: Rotating Quantum Sphere */}
          <div className="hidden lg:block absolute -left-6 -top-10 opacity-85 hover:opacity-100 transition-opacity">
            <MiniQuantumSphere size={140} />
          </div>

          {/* Central Section Header */}
          <div className="flex flex-col items-center text-center mx-auto max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-4 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Speakers &amp; Guests</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Speakers &amp;{" "}
              <span className="font-serif italic bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Guests
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
              Eminent experts and thought leaders from academia, research and industry will share insights into the advances and future of quantum computing.
            </p>
          </div>

          {/* Top-Right: Isometric Glowing |Ψ⟩ Chip */}
          <div className="hidden lg:block absolute -right-6 -top-12 opacity-85 hover:opacity-100 transition-opacity">
            <PsiProcessorChip size={150} />
          </div>
        </div>

        {/* Confirmed Resource Persons & Speakers Showcase */}
        <div className="mb-14">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-7">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-400/35 text-emerald-300 text-xs font-mono uppercase tracking-wider shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Confirmed Resource Persons</span>
            </span>
            <span className="text-xs font-mono text-slate-400">
              • More speakers yet to be announced
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {CONFIRMED_SPEAKERS.map((speaker) => {
              const isCyan = speaker.accent === "cyan";
              return (
                <div
                  key={speaker.id}
                  className={`glass-panel rounded-3xl p-6 flex flex-col items-center text-center border transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden ${
                    isCyan
                      ? "border-cyan-500/35 hover:border-cyan-400 hover:shadow-[0_14px_35px_-5px_rgba(56,189,248,0.35)]"
                      : "border-purple-500/35 hover:border-purple-400 hover:shadow-[0_14px_35px_-5px_rgba(139,92,246,0.35)]"
                  }`}
                >
                  {/* Top animated accent beam on hover */}
                  <div
                    className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent ${
                      isCyan ? "via-cyan-400" : "via-purple-400"
                    } to-transparent opacity-40 group-hover:opacity-100 transition-opacity`}
                  />

                  {/* Role Badge */}
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider mb-5 border ${
                      isCyan
                        ? "bg-cyan-950/60 border-cyan-400/40 text-cyan-300"
                        : "bg-purple-950/60 border-purple-400/40 text-purple-300"
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{speaker.roleLabel}</span>
                  </span>

                  {/* Circular Portrait with Orbiting Quantum Ring */}
                  <div className="relative w-32 h-32 mb-5 flex items-center justify-center">
                    <div
                      className={`absolute -inset-2 rounded-full border border-dashed transition-all duration-500 ${
                        isCyan
                          ? "border-cyan-400/40 group-hover:border-cyan-300"
                          : "border-purple-400/40 group-hover:border-purple-300"
                      } group-hover:animate-[spin_10s_linear_infinite]`}
                    />
                    <div
                      className={`relative w-32 h-32 rounded-full overflow-hidden border-2 bg-slate-900 shadow-lg ${
                        isCyan
                          ? "border-cyan-400/70 shadow-[0_0_25px_rgba(56,189,248,0.25)]"
                          : "border-purple-400/70 shadow-[0_0_25px_rgba(139,92,246,0.25)]"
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

                  {/* Speaker Name & Affiliation */}
                  <h3 className="text-lg font-extrabold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                    {speaker.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-snug">
                    {speaker.designation}
                  </p>
                  <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/70 border border-slate-700/70 text-xs font-semibold text-slate-200">
                    <Building2
                      className={`w-3.5 h-3.5 flex-shrink-0 ${
                        isCyan ? "text-cyan-400" : "text-purple-400"
                      }`}
                    />
                    <span>{speaker.affiliation}</span>
                  </div>
                </div>
              );
            })}

            {/* Card 3: More Speakers Yet To Be Announced */}
            <div className="glass-panel rounded-3xl p-6 flex flex-col items-center justify-center text-center border border-dashed border-slate-700/80 hover:border-cyan-500/45 transition-all duration-300 relative overflow-hidden">
              <div className="w-20 h-20 rounded-full bg-slate-900/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 shadow-[0_0_20px_rgba(56,189,248,0.15)]">
                <Users className="w-9 h-9" />
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-400/30 text-cyan-300 text-[10px] font-mono uppercase tracking-wider mb-3">
                <Clock className="w-3 h-3" />
                <span>Upcoming Lineup</span>
              </span>

              <h3 className="text-base font-bold text-white mb-2">
                More Speakers &amp; Guests
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[230px]">
                Additional keynote, plenary, and invited resource persons are{" "}
                <strong className="text-cyan-300 font-medium">yet to be announced</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Symposium leadership */}
        <div className="space-y-7 mb-14">
          {LEADERSHIP_GROUPS.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="glass-panel rounded-3xl p-5 sm:p-8 border border-cyan-500/15"
            >
              <div className="flex flex-col items-center mb-6">
                <h3
                  id={`${group.id}-heading`}
                  className="text-xl sm:text-2xl font-bold text-cyan-200 text-center"
                >
                  {group.title}
                </h3>
                <span className="mt-2.5 h-1 w-12 rounded-full bg-cyan-400/80" />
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
                    className="glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center border border-slate-700/70 bg-slate-900/35 group"
                  >
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-cyan-300/50 shadow-[0_0_20px_rgba(56,189,248,0.12)] bg-slate-900">
                      <Image
                        src={member.imageSrc}
                        alt={member.name}
                        width={256}
                        height={256}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h4 className="mt-4 text-base sm:text-lg font-bold text-white tracking-tight">
                      {member.name}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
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
          className="glass-panel rounded-3xl p-5 sm:p-8 border border-cyan-500/15"
        >
          <div className="flex flex-col items-center mb-6">
            <h3
              id="conveners-heading"
              className="text-xl sm:text-2xl font-bold text-cyan-200 text-center"
            >
              Convener &amp; Co-Conveners
            </h3>
            <span className="mt-2.5 h-1 w-12 rounded-full bg-cyan-400/80" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {CONVENERS.map((convener) => (
              <article
                key={convener.id}
                className="glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center border border-slate-700/70 bg-slate-900/35 group"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-cyan-300/50 shadow-[0_0_20px_rgba(56,189,248,0.12)] bg-slate-900">
                  <Image
                    src={convener.imageSrc}
                    alt={convener.name}
                    width={256}
                    height={256}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-sm font-bold text-cyan-300">
                  {convener.role}
                </p>
                <h4 className="mt-1 text-base sm:text-lg font-bold text-white tracking-tight">
                  {convener.name}
                </h4>
                <p className="mt-1.5 text-sm text-slate-300">
                  {convener.designation}
                </p>
                <div className="mt-4 flex flex-col items-center gap-2 text-sm text-slate-300">
                  <a
                    href={`tel:${convener.phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                    <span>Phone: {convener.phone}</span>
                  </a>
                  <a
                    href={`mailto:${convener.email}`}
                    className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 flex-shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>Email: {convener.email}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
